// 85 Dialab: Sistem ağacı. Sen, Dialab (Şef, projeler, odalar), Claude projelerin, kişiler ve yollar (köprü, telsiz, MCP…) tek ağaçta;
// sağdaki renkli çizgiler kimin kime hangi yoldan yazdığını gösterir (telsiz defteri ve köprü gelen kutusu). Bir satıra, çizgiye ya da
// aşağıdaki mesaj yoluna tıkla: ilgili çizgiler parlar, ayrıntısı yanda açılır.
// Aynı veri dört görünümle okunur (Satırlar, Ağaç, Harita, Düğümler): yalnız yerleşim değişir, ek istek ya da çağrı yoktur; seçim tarayıcıda hatırlanır.
// Yalnız bakmak içindir: GET /api/sistem okur, hiçbir şey yazmaz, başlatmaz, onaylamaz ve model çağırmaz. Yalnız ad, sayı ve durum gelir;
// mesaj metni, konu ve görev başlığı yoktur. Panel açıkken ve sekme görünürken 5 sn'de bir yenilenir. Katı CSP: satır içi stil yok,
// bütün metin textContent ile yazılır, SVG öğeleri createElementNS ile kurulur, görünüm sınıflarla verilir.
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const ui = {
    button: document.querySelector("#sistemButton"),
    panel: document.querySelector("#sistemPanel"),
    backdrop: document.querySelector("#sistemBackdrop"),
    close: document.querySelector("#closeSistem"),
    summary: document.querySelector("#sistemOzet"),
    warnings: document.querySelector("#sistemUyarilar"),
    countDialab: document.querySelector("#sistemSayacDialab"),
    countClaude: document.querySelector("#sistemSayacClaude"),
    countRoads: document.querySelector("#sistemSayacYol"),
    countStops: document.querySelector("#sistemSayacDurak"),
    stopsBox: document.querySelector("#sistemSayacDurakKutu"),
    telsizBtn: document.querySelector("#sistemTelsizBtn"),
    bridgeBtn: document.querySelector("#sistemKopruBtn"),
    roomsBtn: document.querySelector("#sistemOdaBtn"),
    viewBtns: {
      satir: document.querySelector("#sistemGorunumSatir"),
      agac: document.querySelector("#sistemGorunumAgac"),
      harita: document.querySelector("#sistemGorunumHarita"),
      dugum: document.querySelector("#sistemGorunumDugum"),
    },
    countSimilar: document.querySelector("#sistemSayacBenzer"),
    similarBox: document.querySelector("#sistemSayacBenzerKutu"),
    canvas: document.querySelector("#sistemCanvas"),
    side: document.querySelector("#sistemSide"),
    paths: document.querySelector("#sistemYollar"),
    relayHead: document.querySelector("#sistemAktarmaBaslik"),
    relays: document.querySelector("#sistemAktarma"),
  };

  const POLL_MS = 5000;
  const VIEWS = ["satir", "agac", "harita", "dugum"];
  const PREF_KEY = "dialab.sistem.ayar";
  const ROW_H = 30;
  const PAD_TOP = 14;
  const X0 = 18;
  const INDENT = 22;
  const TREE_W = 600; // satırların bittiği, çizgilerin bağlandığı sütun
  const GUTTER_PAD = 20;
  const TRACK_GAP = 12;
  const ENGINE = { gpt: "GPT", claude: "Claude", gemini: "Gemini", yerel: "Yerel", gemini_api: "Gemini API", groq: "Groq", deepseek: "DeepSeek" };
  const CHANNEL = { telsiz: "Telsiz", kopru: "Köprü" };
  const STATE = { bosta: "Boşta", bilgi: "Bilgi geldi", ilgileniyor: "İlgileniyor", bekliyor: "Bekliyor", yanit: "Yanıt verdi", tikandi: "Tıkandı" };
  const RANK = { tikandi: 5, bekliyor: 4, ilgileniyor: 3, yanit: 2, bilgi: 1, bosta: 0 };
  // 85 House dalı: her parçanın durumu (kodla yazılır, model yok). Kat satırında yalnız sayılar görünür.
  const HOUSE_DURUM = {
    planlandi: { t: "Planlandı", c: "sessiz", k: "{0} planlandı" },
    yapiliyor: { t: "Yapılıyor", c: "kopru", k: "{0} yapılıyor" },
    bitti: { t: "Bitti", c: "acik", k: "{0} bitti" },
    bekliyor: { t: "Seni bekliyor", c: "dikkat", k: "{0} seni bekliyor" },
  };
  const HOUSE_SIRA = ["bekliyor", "yapiliyor", "bitti", "planlandi"];
  const KIND_NOTE = { gorev: "görev", "oda aç": "oda aç", "proje aç": "proje aç", ayar: "ayar", "sohbet isteği": "sohbet isteği" };

  const sm = {
    open: false,
    timer: 0,
    busy: false,
    data: null,
    sig: "",
    sel: null, // { tur: "satir" | "akis" | "yol", ... }
    pref: { telsiz: true, kopru: true, odalar: true, gorunum: "satir" },
    drawnView: "",
    model: null, // son çizimin satırları ve çizgileri (seçimde yeniden hesaplanmaz)
  };
  try {
    const saved = JSON.parse(window.localStorage.getItem(PREF_KEY) || "{}");
    for (const key of ["telsiz", "kopru", "odalar"]) if (saved[key] === false) sm.pref[key] = false;
    if (VIEWS.includes(saved.gorunum)) sm.pref.gorunum = saved.gorunum;
  } catch {
    // saklama kapalıysa varsayılanlar kalır
  }

  function svg(name, attrs = {}, parent = null) {
    const item = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) item.setAttribute(key, String(value));
    if (parent) parent.append(item);
    return item;
  }

  function node(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;
    return item;
  }

  // Kullanıcının koyduğu adlar (proje, oda, kişi, çağrı adı) dil çevirisine girmez: "Ana oda" ya da "X oda" kalıbı adı bozmasın.
  function user(tag, className, text) {
    const item = node(tag, className, text);
    item.setAttribute("data-dil", "yok");
    return item;
  }

  // Düz metin parçaları (çevrilir) ve ad parçaları ({ t, yok: true }) bir öğeye ayrı düğümler olarak girer.
  function fill(el, parts) {
    for (const part of parts) {
      if (typeof part === "string") el.append(document.createTextNode(part));
      else el.append(user("span", "", part.t));
    }
    return el;
  }

  // SVG yazıları ölçülerek dizilir; çeviri sonradan gelirse genişlik tutmaz. Bu yüzden sabit metinler çizimden ÖNCE çevrilir.
  const tr = (text) => (window.DIL && typeof window.DIL.cevir === "function" ? window.DIL.cevir(text) : text);

  const cut = (text, size) => (String(text).length > size ? `${String(text).slice(0, size - 1)}…` : String(text));
  const engineName = (motor) => ENGINE[motor] || motor || "";

  // Süre: "45 sn", "3 dk 5 sn", "12 dk", "2 sa 10 dk" (kalıplar sözlükte).
  function span(total) {
    const sec = Math.max(0, Math.round(Number(total) || 0));
    if (sec < 60) return `${sec} sn`;
    const min = Math.floor(sec / 60);
    if (min < 10 && sec % 60) return `${min} dk ${sec % 60} sn`;
    if (min < 60) return `${min} dk`;
    return `${Math.floor(min / 60)} sa ${min % 60} dk`;
  }

  function savePref() {
    try {
      window.localStorage.setItem(PREF_KEY, JSON.stringify(sm.pref));
    } catch {
      // saklanamazsa yalnız bu oturumda geçerli
    }
  }

  // ---- satırlar: ağacın kendisi (saf hesap, DOM'a dokunmaz) --------------------------------------------------
  function roomOrder(project) {
    const rooms = project.odalar || [];
    const ids = new Set(rooms.map((room) => room.id));
    const kids = new Map();
    for (const room of rooms) {
      const parent = room.ust && ids.has(room.ust) && room.ust !== room.id ? room.ust : "";
      if (!kids.has(parent)) kids.set(parent, []);
      kids.get(parent).push(room);
    }
    const order = [];
    const seen = new Set();
    const walk = (parent, level) => {
      for (const room of kids.get(parent) || []) {
        if (seen.has(room.id)) continue;
        seen.add(room.id);
        order.push({ room, level });
        walk(room.id, level + 1);
      }
    };
    walk("", 0);
    for (const room of rooms) if (!seen.has(room.id)) order.push({ room, level: 0 }); // döngüye düşen oda kaybolmasın
    return order;
  }

  function projectChips(project) {
    const chips = [];
    chips.push(project.bagli ? { t: "Köprü", c: "kopru" } : { t: "Köprü yok", c: "sessiz" });
    if (project.oto) chips.push({ t: "Onaysız", c: "dikkat" });
    if (project.sohbet) chips.push({ t: "Sohbet paylaşılıyor", c: "kopru" });
    if (project.gelistirme) chips.push({ t: "Geliştirme", c: "sessiz" });
    for (const item of project.adlar || []) chips.push({ t: item.ad, c: "telsiz", ad: true, ipucu: "Telsiz çağrı adı" });
    return chips;
  }

  function nameChips(entry) {
    const chips = [];
    if (entry.durum && entry.durum !== "bosta") chips.push({ t: STATE[entry.durum] || entry.durum, c: `durum-${entry.durum}` });
    if (entry.bekleyen) chips.push({ t: `${entry.bekleyen} mesaj bekliyor`, c: "dikkat" });
    return chips;
  }

  function buildRows(data) {
    const rows = [];
    const add = (row) => {
      rows.push(row);
      return row;
    };
    add({ key: "sen", tur: "sen", depth: 0, ad: "Sen", alt: "buradan yazar, sesle konuşursun", chips: [] });
    const chief = data.dialab.sef;
    add({ key: "sef", tur: "sef", depth: 1, parent: "sen", ad: "Dialab · Şef", alt: engineName(chief.motor), chips: [] });
    for (const project of data.dialab.projeler) {
      const pKey = `p:${project.id}`;
      add({ key: pKey, tur: "proje", depth: 2, parent: "sef", ad: project.ad, alt: "", chips: projectChips(project), proje: project });
      const parentOf = new Map();
      for (const { room, level } of roomOrder(project)) {
        const rKey = `o:${project.id}/${room.id}`;
        const people = (room.kisiler || []).filter((person) => person.acik).length;
        parentOf.set(level, rKey);
        const chips = (room.adlar || []).map((item) => ({ t: item.ad, c: "telsiz", ad: true, ipucu: "Telsiz çağrı adı" }));
        if (room.oto_ad) chips.push({ t: room.oto_ad, c: "oto", ad: true, ipucu: "Otomatik telsiz çağrı adı" });
        if (room.cozuldu) chips.push({ t: "çözüldü", c: "sessiz" });
        add({
          key: rKey, tur: "oda", depth: 3 + level, parent: level ? parentOf.get(level - 1) : pKey, ad: room.ad,
          alt: people ? `${people} kişi` : "", chips, oda: room, proje: project,
        });
      }
    }
    add({ key: "claude", tur: "kol", depth: 1, parent: "sen", ad: "Claude projeleri", alt: "claude.ai · telsiz ve köprü izinden görünür", chips: [] });
    if (!data.claude.length) add({ key: "claude-bos", tur: "bos", depth: 2, parent: "claude", ad: "Henüz iz yok", alt: "bir proje telsize ya da köprüye yazınca görünür", chips: [] });
    for (const entry of data.claude) {
      add({ key: `c:${entry.ad}`, tur: "claude", depth: 2, parent: "claude", ad: entry.ad, alt: cut(entry.rol || "", 40), chips: nameChips(entry), isim: entry });
    }
    if (data.kisiler.length) {
      add({ key: "kisiler", tur: "kol", depth: 1, parent: "sen", ad: "Kişiler", alt: "", chips: [] });
      for (const entry of data.kisiler) {
        add({ key: `h:${entry.ad}`, tur: "kisi", depth: 2, parent: "kisiler", ad: entry.ad, alt: cut(entry.rol || "", 40), chips: nameChips(entry), isim: entry });
      }
    }
    // Adı Dialab'daki bir oda ya da projenin adına benzeyen ama ona bağlı olmayan adlar: Claude tarafı sayılmaz, ayrı dalda durur.
    const similar = data.dialab_adlar || [];
    if (similar.length) {
      add({ key: "benzer", tur: "kol", depth: 1, parent: "sen", ad: "Dialab adına benzeyenler", alt: "bağlı değil, Claude tarafı sayılmadı", chips: [] });
      for (const entry of similar) {
        add({ key: `d:${entry.ad}`, tur: "benzer", depth: 2, parent: "benzer", ad: entry.ad, alt: cut((entry.etiketler || []).join(", "), 40), chips: nameChips(entry), isim: entry });
      }
    }
    add({ key: "yollar", tur: "kol", depth: 1, parent: "sen", ad: "Yollar", alt: "ne hangi yoldan geçer", chips: [] });
    for (const road of data.yollar) {
      const chip = road.acik === true ? { t: "Açık", c: "acik" } : road.acik === false ? { t: "Kapalı", c: "sessiz" } : { t: "Dialab göremez", c: "sessiz" };
      add({ key: `y:${road.id}`, tur: "yol", depth: 2, parent: "yollar", ad: road.ad, alt: "", chips: [chip], yol: road });
    }
    // 85 House: ayrı bir harita değil, bu ağacın dalı. Beş kat bina sırasıyla; her parça durumuyla görünür (aynı tek istek, model yok).
    const house = (data.house && data.house.katlar) || [];
    if (house.length) {
      add({ key: "house", tur: "kol", depth: 1, parent: "sen", ad: "85 House", alt: "ilerleyiş: beş kat, her parça", chips: [] });
      for (const floor of house) {
        const fKey = `hk:${floor.id}`;
        const counts = new Map();
        for (const part of floor.parcalar) counts.set(part.durum, (counts.get(part.durum) || 0) + 1);
        const chips = HOUSE_SIRA.filter((state) => counts.get(state)).map((state) => ({ t: HOUSE_DURUM[state].k.replace("{0}", String(counts.get(state))), c: HOUSE_DURUM[state].c }));
        add({ key: fKey, tur: "kat", depth: 2, parent: "house", ad: floor.ad, alt: "", chips, kat: floor });
        floor.parcalar.forEach((part, index) => {
          const state = HOUSE_DURUM[part.durum] || HOUSE_DURUM.planlandi;
          add({
            key: `hp:${floor.id}/${index}`, tur: "parca", depth: 3, parent: fKey, ad: part.ad, alt: part.bekleyen || "",
            chips: [{ t: state.t, c: state.c }], sinif: `hp-${HOUSE_DURUM[part.durum] ? part.durum : "planlandi"}`, parca: part, kat: floor,
          });
        });
      }
    }
    return rows;
  }

  const visibleRows = (rows, rooms) => rows.filter((row) => rooms || row.tur !== "oda");

  // ---- çizgiler: iki satır arasındaki mesajlar ------------------------------------------------------------
  function buildFlows(data, rows, visible, pref) {
    const all = new Map(rows.map((row) => [row.key, row]));
    const shown = new Set(visible.map((row) => row.key));
    const resolve = (key) => {
      let cursor = key;
      while (cursor) {
        if (shown.has(cursor)) return cursor;
        cursor = all.get(cursor)?.parent || "";
      }
      return "";
    };
    const merged = new Map();
    for (const flow of data.akislar) {
      if (!pref[flow.kanal]) continue;
      const a = resolve(flow.a);
      const b = resolve(flow.b);
      if (!a || !b || a === b) continue;
      const id = `${a}>${b}>${flow.kanal}`;
      const old = merged.get(id);
      if (!old) {
        merged.set(id, { id, a, b, kanal: flow.kanal, sayi: flow.sayi, acik: Boolean(flow.acik), renk: flow.renk, son: flow.son });
      } else {
        old.sayi += flow.sayi;
        old.acik = old.acik || Boolean(flow.acik);
        if ((RANK[flow.renk] || 0) > (RANK[old.renk] || 0)) old.renk = flow.renk;
        old.son = Math.max(old.son, flow.son);
      }
    }
    return [...merged.values()];
  }

  // Aynı iki satır arasındaki birden çok çizgi (telsiz + köprü, gidiş + dönüş) yan yana şeritlere ayrılır.
  function flowGroups(flows) {
    const groups = new Map();
    for (const flow of flows) {
      const id = [flow.a, flow.b].sort().join("|");
      if (!groups.has(id)) groups.set(id, []);
      groups.get(id).push(flow);
    }
    const lanes = new Map();
    for (const list of groups.values()) list.forEach((flow, index) => lanes.set(flow.id, [index, list.length]));
    return lanes;
  }

  // Dikey parçaların üst üste binmediği en az sayıda iz: kısa çizgiler ağaca yakın.
  function assignTracks(flows, yOf) {
    const order = [...flows].sort((x, y) => Math.abs(yOf(x.a) - yOf(x.b)) - Math.abs(yOf(y.a) - yOf(y.b)));
    const tracks = [];
    for (const flow of order) {
      const lo = Math.min(yOf(flow.a), yOf(flow.b)) - 4;
      const hi = Math.max(yOf(flow.a), yOf(flow.b)) + 4;
      let index = tracks.findIndex((list) => list.every(([from, to]) => hi < from || lo > to));
      if (index < 0) {
        tracks.push([]);
        index = tracks.length - 1;
      }
      tracks[index].push([lo, hi]);
      flow.iz = index;
    }
    return tracks.length;
  }

  // ---- yerleşim: dört görünüm, aynı satırlar ---------------------------------------------------------------
  // Her yerleşim { view, pos: Map(anahtar -> kutu), links, width, height } verir; kutu { x, y, w, h } (harita: merkez x, y ve r).
  const n1 = (value) => Math.round(value * 10) / 10;
  const unit = (dx, dy) => {
    const len = Math.hypot(dx, dy);
    return len < 1e-6 ? { x: 1, y: 0 } : { x: dx / len, y: dy / len };
  };

  function childMap(visible) {
    const keys = new Set(visible.map((row) => row.key));
    const kids = new Map();
    for (const row of visible) {
      let parent = row.parent && keys.has(row.parent) && row.parent !== row.key ? row.parent : "";
      if (!parent && row.key !== "sen" && keys.has("sen")) parent = "sen";
      if (!kids.has(parent)) kids.set(parent, []);
      kids.get(parent).push(row);
    }
    return kids;
  }

  function yerlesimSatir(visible, flows) {
    const pos = new Map();
    visible.forEach((row, index) => {
      const cy = PAD_TOP + index * ROW_H + ROW_H / 2;
      pos.set(row.key, { x: 0, y: cy - ROW_H / 2, w: TREE_W + 8, h: ROW_H, cx: X0 + row.depth * INDENT, cy });
    });
    const tracks = flows && flows.length ? assignTracks(flows, (key) => pos.get(key).cy) : 0;
    const links = [];
    for (const row of visible) {
      const parent = row.parent ? pos.get(row.parent) : null;
      const own = pos.get(row.key);
      if (parent) links.push(`M${parent.cx} ${parent.cy + 9} V${own.cy} H${own.cx - 10}`);
    }
    return { view: "satir", pos, links, kesik: [], cards: [], side: new Map(), width: TREE_W + GUTTER_PAD + Math.max(1, tracks) * TRACK_GAP + 40, height: PAD_TOP * 2 + visible.length * ROW_H };
  }

  // Ağaç: üstte Sen; Şef'in projeleri yan yana, geri kalan dallar aşağı sarkar (girintili, omurgalı).
  const AG_H = 42;
  const AG_GAP_V = 10;
  const AG_GAP_X = 26;
  const AG_IND = 20;
  const AG_DROP = 66;
  const AG_PAD = 22;
  const AG_SPREAD = new Set(["sen", "sef"]);
  const agacGenislik = (row) => Math.round(Math.max(112, Math.min(204, 44 + String(row.ad).length * 7.2)));

  function yerlesimAgac(visible) {
    const kids = childMap(visible);
    const pos = new Map();
    const links = [];
    const seen = new Set();
    const hang = (row, x, y) => {
      seen.add(row.key);
      const w = agacGenislik(row);
      pos.set(row.key, { x, y, w, h: AG_H });
      let bottom = y + AG_H;
      let right = x + w;
      for (const child of kids.get(row.key) || []) {
        if (seen.has(child.key)) continue;
        const cy = bottom + AG_GAP_V;
        const res = hang(child, x + AG_IND, cy);
        links.push(`M${n1(x + 10)} ${n1(y + AG_H)} V${n1(cy + AG_H / 2)} H${n1(x + AG_IND)}`);
        bottom = res.bottom;
        right = Math.max(right, res.right);
      }
      return { right, bottom };
    };
    const spread = (row, left, y) => {
      seen.add(row.key);
      const w = agacGenislik(row);
      const list = (kids.get(row.key) || []).filter((child) => !seen.has(child.key));
      if (!list.length) {
        pos.set(row.key, { x: left, y, w, h: AG_H });
        return { right: left + w, bottom: y + AG_H };
      }
      const childY = y + AG_DROP;
      let cursor = left;
      let right = left;
      let bottom = y + AG_H;
      const centers = [];
      for (const child of list) {
        const res = AG_SPREAD.has(child.key) ? spread(child, cursor, childY) : hang(child, cursor, childY);
        const box = pos.get(child.key);
        centers.push(box.x + box.w / 2);
        cursor = res.right + AG_GAP_X;
        right = Math.max(right, res.right);
        bottom = Math.max(bottom, res.bottom);
      }
      const mid = (centers[0] + centers[centers.length - 1]) / 2;
      const x = Math.max(left, mid - w / 2);
      pos.set(row.key, { x, y, w, h: AG_H });
      const cx = x + w / 2;
      const busY = y + (AG_H + AG_DROP) / 2;
      links.push(`M${n1(cx)} ${n1(y + AG_H)} V${n1(busY)}`);
      links.push(`M${n1(Math.min(cx, centers[0]))} ${n1(busY)} H${n1(Math.max(cx, centers[centers.length - 1]))}`);
      for (const center of centers) links.push(`M${n1(center)} ${n1(busY)} V${n1(childY)}`);
      return { right: Math.max(right, x + w), bottom };
    };
    let right = AG_PAD;
    let bottom = AG_PAD;
    for (const root of kids.get("") || []) {
      if (seen.has(root.key)) continue;
      const res = spread(root, right === AG_PAD ? AG_PAD : right + AG_GAP_X, AG_PAD);
      right = Math.max(right, res.right);
      bottom = Math.max(bottom, res.bottom);
    }
    for (const row of visible) {
      if (seen.has(row.key)) continue; // döngüye düşen satır kaybolmasın
      const res = hang(row, AG_PAD, bottom + AG_GAP_V);
      right = Math.max(right, res.right);
      bottom = res.bottom;
    }
    return { view: "agac", pos, links, kesik: [], cards: [], side: new Map(), width: Math.max(420, right + AG_PAD), height: bottom + AG_PAD };
  }

  // Harita: ortada Sen, her katman bir halka; bir dalın yaprakları halkada kendi payını alır, adlar dışa doğru yazılır.
  const HR_STEP = 136;
  const HR_MIN = 112;
  const HR_MARGIN = 150;
  const HR_GAP = 26;
  const NODE_R = { sen: 10, sef: 9, proje: 9, oda: 6, claude: 9, kisi: 7, benzer: 7, yol: 9, kol: 5, kat: 8, parca: 5, bos: 4 };

  function yerlesimHarita(visible) {
    const kids = childMap(visible);
    const root = (kids.get("") || [])[0];
    const pos = new Map();
    if (!root) return { view: "harita", pos, links: [], kesik: [], cards: [], side: new Map(), width: 560, height: 560 };
    const memo = new Map();
    const leaves = (row) => {
      if (memo.has(row.key)) return memo.get(row.key);
      memo.set(row.key, 1); // döngüye karşı geçici değer
      const list = kids.get(row.key) || [];
      const value = list.length ? list.reduce((sum, child) => sum + leaves(child), 0) : 1;
      memo.set(row.key, value);
      return value;
    };
    const info = new Map();
    const place = (row, a0, a1, depth) => {
      if (info.has(row.key)) return;
      info.set(row.key, { row, angle: (a0 + a1) / 2, depth });
      const total = leaves(row);
      let from = a0;
      for (const child of kids.get(row.key) || []) {
        const share = ((a1 - a0) * leaves(child)) / total;
        place(child, from, from + share, depth + 1);
        from += share;
      }
    };
    place(root, -Math.PI / 2, (3 * Math.PI) / 2, 0);
    let spare = 0;
    for (const row of visible) {
      if (!info.has(row.key)) {
        spare += 1;
        info.set(row.key, { row, angle: (spare * Math.PI) / 7, depth: 1 }); // erişilemeyen satır kaybolmasın
      }
    }
    const rings = new Map();
    for (const item of info.values()) {
      if (!item.depth) continue;
      if (!rings.has(item.depth)) rings.set(item.depth, []);
      rings.get(item.depth).push(item.angle);
    }
    const radius = new Map([[0, 0]]);
    const maxDepth = Math.max(0, ...rings.keys());
    for (let depth = 1; depth <= maxDepth; depth += 1) {
      const angles = (rings.get(depth) || []).sort((x, y) => x - y);
      let need = 0;
      if (angles.length > 1) {
        let gap = Math.PI * 2 + angles[0] - angles[angles.length - 1];
        for (let i = 1; i < angles.length; i += 1) gap = Math.min(gap, angles[i] - angles[i - 1]);
        need = HR_GAP / (2 * Math.sin(Math.min(Math.PI, Math.max(gap, 0.002)) / 2));
      }
      radius.set(depth, Math.max(depth === 1 ? HR_MIN : radius.get(depth - 1) + HR_STEP, need));
    }
    const outer = radius.get(maxDepth) || 0;
    const size = Math.max(560, Math.round(2 * (outer + HR_MARGIN)));
    const center = size / 2;
    for (const item of info.values()) {
      const r = radius.get(item.depth) || 0;
      pos.set(item.row.key, {
        x: center + r * Math.cos(item.angle), y: center + r * Math.sin(item.angle), w: 0, h: 0, r: NODE_R[item.row.tur] || 5, angle: item.angle, ring: item.depth, leaf: !(kids.get(item.row.key) || []).length,
      });
    }
    const links = [];
    for (const item of info.values()) {
      const parentKey = item.row.key === root.key ? "" : [...kids.entries()].find(([, list]) => list.includes(item.row))?.[0];
      const parent = parentKey ? pos.get(parentKey) : null;
      const own = pos.get(item.row.key);
      if (parent) links.push(`M${n1(parent.x)} ${n1(parent.y)} L${n1(own.x)} ${n1(own.y)}`);
    }
    return { view: "harita", pos, links, kesik: [], cards: [], side: new Map(), width: size, height: size };
  }

  // Düğümler: solda gönderenler (Claude, kişiler, benzeyen adlar), sağda Sen, Şef ve proje kartları; altta yollar. Çizgiler uç uca bağlanır.
  const DG = { PAD: 22, LW: 214, RW: 254, GAP: 290, HEAD: 38, LINE: 26, IN: 6, AFTER: 18, ROAD_W: 150, ROAD_H: 44 };

  function yerlesimDugum(visible) {
    const kids = childMap(visible);
    const byKey = new Map(visible.map((row) => [row.key, row]));
    const pos = new Map();
    const side = new Map();
    const cards = [];
    const kesik = [];
    const xL = DG.PAD;
    const xR = DG.PAD + DG.LW + DG.GAP;
    const flat = (row, guard = new Set()) => {
      const out = [];
      for (const child of kids.get(row.key) || []) {
        if (guard.has(child.key)) continue;
        guard.add(child.key);
        out.push(child, ...flat(child, guard));
      }
      return out;
    };
    const card = (head, x, y, w, port) => {
      pos.set(head.key, { x, y, w, h: DG.HEAD });
      side.set(head.key, port);
      let cursor = y + DG.HEAD + 2;
      for (const entry of flat(head)) {
        if (pos.has(entry.key)) continue;
        pos.set(entry.key, { x, y: cursor, w, h: DG.LINE });
        side.set(entry.key, port);
        cursor += DG.LINE;
      }
      cards.push({ key: head.key, x: x - DG.IN, y: y - DG.IN, w: w + 2 * DG.IN, h: cursor - y + 2 * DG.IN });
      return cursor + DG.IN + DG.AFTER;
    };
    let left = DG.PAD;
    for (const key of ["claude", "kisiler", "benzer", "house"]) {
      const head = byKey.get(key);
      if (head) left = card(head, xL, left, DG.LW, "r");
    }
    let right = DG.PAD;
    const sen = byKey.get("sen");
    const sef = byKey.get("sef");
    if (sen) {
      pos.set("sen", { x: xR, y: right, w: DG.RW, h: 36 });
      side.set("sen", "l");
      right += 36;
    }
    if (sef) {
      const gap = sen ? 26 : 0;
      if (sen) kesik.push(`M${n1(xR + DG.RW / 2)} ${n1(right)} V${n1(right + gap)}`);
      right += gap;
      pos.set("sef", { x: xR, y: right, w: DG.RW, h: 40 });
      side.set("sef", "l");
      right += 40 + 26;
    }
    for (const project of kids.get("sef") || []) {
      if (!pos.has(project.key)) right = card(project, xR, right, DG.RW, "l");
    }
    // sütunlara girmeyen satır (beklenmez) kaybolmasın
    for (const row of visible) {
      if (pos.has(row.key) || row.key === "yollar" || row.parent === "yollar") continue;
      pos.set(row.key, { x: xL, y: left, w: DG.LW, h: DG.LINE });
      side.set(row.key, "r");
      left += DG.LINE + 8;
    }
    const total = DG.PAD * 2 + DG.LW + DG.GAP + DG.RW;
    let y = Math.max(left, right);
    const head = byKey.get("yollar");
    if (head) {
      pos.set(head.key, { x: DG.PAD, y, w: 160, h: 28 });
      side.set(head.key, "t");
      y += 38;
      const perRow = Math.max(1, Math.floor((total - 2 * DG.PAD + 8) / (DG.ROAD_W + 8)));
      (kids.get("yollar") || []).forEach((road, index) => {
        const col = index % perRow;
        const line = Math.floor(index / perRow);
        pos.set(road.key, { x: DG.PAD + col * (DG.ROAD_W + 8), y: y + line * (DG.ROAD_H + 8), w: DG.ROAD_W, h: DG.ROAD_H });
        side.set(road.key, "t");
      });
      const lines = Math.ceil((kids.get("yollar") || []).length / perRow);
      y += lines * (DG.ROAD_H + 8);
    }
    return { view: "dugum", pos, links: [], kesik, cards, side, width: total, height: y + DG.PAD };
  }

  function yerlesim(view, visible, data, flows) {
    if (view === "agac") return yerlesimAgac(visible);
    if (view === "harita") return yerlesimHarita(visible);
    if (view === "dugum") return yerlesimDugum(visible);
    return yerlesimSatir(visible, flows);
  }

  // ---- çizgilerin geometrisi: her görünümde uç noktalar kutunun kenarına ya da dairenin çevresine değer ---------
  function flowPath(tx, ya, yb) {
    const x0 = TREE_W + 4;
    const dir = yb > ya ? 1 : -1;
    const r = 5;
    return `M${x0} ${ya} H${tx - r} Q${tx} ${ya} ${tx} ${ya + dir * r} V${yb - dir * r} Q${tx} ${yb} ${tx - r} ${yb} H${x0 + 8}`;
  }

  function rectSide(rect, side, shift = 0) {
    const cx = rect.x + rect.w / 2;
    const cy = rect.y + rect.h / 2;
    const fitX = (value) => Math.max(rect.x + Math.min(8, rect.w / 2), Math.min(rect.x + rect.w - Math.min(8, rect.w / 2), value));
    const fitY = (value) => Math.max(rect.y + Math.min(8, rect.h / 2), Math.min(rect.y + rect.h - Math.min(8, rect.h / 2), value));
    if (side === "r") return { x: rect.x + rect.w, y: fitY(cy + shift), dx: 1, dy: 0 };
    if (side === "l") return { x: rect.x, y: fitY(cy + shift), dx: -1, dy: 0 };
    if (side === "t") return { x: fitX(cx + shift), y: rect.y, dx: 0, dy: -1 };
    return { x: fitX(cx + shift), y: rect.y + rect.h, dx: 0, dy: 1 };
  }

  function cubic(a, b, off) {
    const c1 = { x: a.x + a.dx * off, y: a.y + a.dy * off };
    const c2 = { x: b.x + b.dx * off, y: b.y + b.dy * off };
    return {
      d: `M${n1(a.x)} ${n1(a.y)} C${n1(c1.x)} ${n1(c1.y)} ${n1(c2.x)} ${n1(c2.y)} ${n1(b.x)} ${n1(b.y)}`,
      p0: { x: a.x, y: a.y },
      p1: { x: b.x, y: b.y },
      mid: { x: (a.x + 3 * c1.x + 3 * c2.x + b.x) / 8, y: (a.y + 3 * c1.y + 3 * c2.y + b.y) / 8 },
      ok: { x: b.x, y: b.y, deg: (Math.atan2(b.y - c2.y, b.x - c2.x) * 180) / Math.PI },
    };
  }

  function geoSatir(flow, a, b) {
    const iz = Number.isFinite(flow.iz) ? flow.iz : 0;
    const tx = TREE_W + GUTTER_PAD + iz * TRACK_GAP;
    return {
      d: flowPath(tx, a.cy, b.cy),
      p0: { x: TREE_W + 4, y: a.cy },
      p1: { x: TREE_W + 4, y: b.cy },
      mid: { x: tx + 4, y: (a.cy + b.cy) / 2 + 3 },
      ok: { x: TREE_W + 4, y: b.cy, deg: 180 },
    };
  }

  function geoAgac(a, b, lane) {
    const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
    const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
    const gapX = Math.abs(bc.x - ac.x) - (a.w + b.w) / 2;
    if (gapX > 8) {
      const from = bc.x > ac.x ? "r" : "l";
      const pa = rectSide(a, from, lane * 8);
      const pb = rectSide(b, from === "r" ? "l" : "r", lane * 8);
      return cubic(pa, pb, Math.max(40, Math.min(220, gapX * 0.5)) + Math.abs(lane) * 6);
    }
    // aynı sütundaki iki kutu: ikisinin sağından çıkıp kıvrılır (aradaki kutuların üstünden geçmesin)
    const pa = rectSide(a, "r", lane * 8);
    const pb = rectSide(b, "r", lane * 8);
    return cubic(pa, pb, Math.min(120, 46 + Math.abs(bc.y - ac.y) * 0.08) + lane * 10);
  }

  function geoHarita(layout, a, b, lane) {
    const mx = (a.x + b.x) / 2;
    const my = (a.y + b.y) / 2;
    const center = layout.width / 2;
    const tangent = unit(b.y - a.y, -(b.x - a.x));
    const ctrl = { x: center + (mx - center) * 0.35 + tangent.x * lane * 16, y: center + (my - center) * 0.35 + tangent.y * lane * 16 };
    const ua = unit(ctrl.x - a.x, ctrl.y - a.y);
    const ub = unit(ctrl.x - b.x, ctrl.y - b.y);
    const p0 = { x: a.x + ua.x * (a.r + 1), y: a.y + ua.y * (a.r + 1) };
    const p1 = { x: b.x + ub.x * (b.r + 1), y: b.y + ub.y * (b.r + 1) };
    return {
      d: `M${n1(p0.x)} ${n1(p0.y)} Q${n1(ctrl.x)} ${n1(ctrl.y)} ${n1(p1.x)} ${n1(p1.y)}`,
      p0,
      p1,
      mid: { x: 0.25 * p0.x + 0.5 * ctrl.x + 0.25 * p1.x, y: 0.25 * p0.y + 0.5 * ctrl.y + 0.25 * p1.y },
      ok: { x: p1.x, y: p1.y, deg: (Math.atan2(p1.y - ctrl.y, p1.x - ctrl.x) * 180) / Math.PI },
    };
  }

  function geoDugum(layout, flow, a, b, lane) {
    const sa = layout.side.get(flow.a) || "r";
    const sb = layout.side.get(flow.b) || "l";
    const pa = rectSide(a, sa, lane * 7);
    const pb = rectSide(b, sb, lane * 7);
    const off = sa === sb ? 64 + Math.min(90, Math.abs(pb.y - pa.y) * 0.1) + lane * 10 : Math.max(60, Math.min(260, Math.abs(pb.x - pa.x) * 0.45));
    return cubic(pa, pb, off);
  }

  function akisGeometri(view, layout, flow, index, count) {
    const a = layout.pos.get(flow.a);
    const b = layout.pos.get(flow.b);
    if (!a || !b) return null;
    const lane = count > 1 ? index - (count - 1) / 2 : 0;
    if (view === "harita") return geoHarita(layout, a, b, lane);
    if (view === "dugum") return geoDugum(layout, flow, a, b, lane);
    if (view === "agac") return geoAgac(a, b, lane);
    return geoSatir(flow, a, b);
  }

  window.SistemYerlesim = { satirlar: buildRows, gorunur: visibleRows, akislar: buildFlows, yerlesim, akisGeometri, akisGruplari: flowGroups };

  // ---- seçim: hangi satır ve çizgiler parlar --------------------------------------------------------------
  function highlight() {
    const model = sm.model;
    if (!model) return;
    const lit = new Set();
    const rowsLit = new Set();
    const sel = sm.sel;
    if (sel && sel.tur === "satir") {
      rowsLit.add(sel.key);
      for (const flow of model.flows) {
        if (flow.a === sel.key || flow.b === sel.key) {
          lit.add(flow.id);
          rowsLit.add(flow.a);
          rowsLit.add(flow.b);
        }
      }
    } else if (sel && sel.tur === "akis") {
      lit.add(sel.id);
      const flow = model.flows.find((item) => item.id === sel.id);
      if (flow) {
        rowsLit.add(flow.a);
        rowsLit.add(flow.b);
      }
    } else if (sel && sel.tur === "yol") {
      const keys = (sel.satirlar || []).map((key) => model.resolve(key)).filter(Boolean);
      keys.forEach((key) => rowsLit.add(key));
      for (let i = 0; i + 1 < keys.length; i += 1) {
        for (const flow of model.flows) if (flow.a === keys[i] && flow.b === keys[i + 1] && flow.kanal === sel.kanal) lit.add(flow.id);
      }
    }
    const any = Boolean(sel);
    for (const [id, item] of model.flowNodes) {
      item.group.classList.toggle("sec", lit.has(id));
      item.group.classList.toggle("soluk", any && !lit.has(id));
    }
    for (const [key, group] of model.rowNodes) {
      group.classList.toggle("sec", sel?.tur === "satir" && sel.key === key);
      group.classList.toggle("komsu", rowsLit.has(key) && !(sel?.tur === "satir" && sel.key === key));
    }
    ui.paths.querySelectorAll(".telsiz-satir").forEach((item) => item.classList.toggle("sec", sel?.tur === "yol" && String(sel.no) === item.dataset.no));
  }

  function select(next) {
    const same = sm.sel && next && sm.sel.tur === next.tur && (sm.sel.key || sm.sel.id || sm.sel.no) === (next.key || next.id || next.no);
    sm.sel = same ? null : next;
    highlight();
    renderSide();
  }

  // ---- çizim -----------------------------------------------------------------------------------------------
  function shapeFor(row, group) {
    const x = row.x;
    const y = row.y;
    if (row.tur === "sen") return svg("circle", { cx: x, cy: y, r: 9, class: "sekil" }, group);
    if (row.tur === "sef") return svg("circle", { cx: x, cy: y, r: 8, class: "sekil" }, group);
    if (row.tur === "proje") return svg("rect", { x: x - 7, y: y - 7, width: 14, height: 14, rx: 4, class: "sekil" }, group);
    if (row.tur === "oda") return svg("circle", { cx: x, cy: y, r: 5, class: "sekil" }, group);
    if (row.tur === "claude") return svg("rect", { x: x - 6, y: y - 6, width: 12, height: 12, rx: 2, transform: `rotate(45 ${x} ${y})`, class: "sekil" }, group);
    if (row.tur === "kisi") return svg("rect", { x: x - 6, y: y - 6, width: 12, height: 12, rx: 6, class: "sekil" }, group);
    if (row.tur === "benzer") return svg("circle", { cx: x, cy: y, r: 6, class: "sekil" }, group);
    if (row.tur === "yol") return svg("rect", { x: x - 8, y: y - 3, width: 16, height: 6, rx: 3, class: "sekil" }, group);
    if (row.tur === "kat") return svg("rect", { x: x - 7, y: y - 7, width: 14, height: 14, rx: 3, class: "sekil" }, group);
    if (row.tur === "parca") return svg("circle", { cx: x, cy: y, r: 4.5, class: "sekil" }, group);
    return svg("circle", { cx: x, cy: y, r: 3.5, class: "sekil" }, group);
  }

  function chipNode(parent, x, y, chip) {
    const group = svg("g", { class: `sistem-etiket ${chip.c}` }, parent);
    const rect = svg("rect", { x, y: y - 9, height: 18, rx: 9 }, group);
    const text = svg("text", { x: x + 8, y: y + 4 }, group);
    const own = chip.ad || chip.c === "telsiz";
    text.textContent = own ? chip.t : tr(chip.t);
    if (own) text.setAttribute("data-dil", "yok"); // çağrı adı kullanıcınındır
    if (chip.ipucu) svg("title", {}, group).textContent = chip.ipucu;
    const width = (text.getComputedTextLength() || text.textContent.length * 6.4) + 16;
    rect.setAttribute("width", String(Math.ceil(width)));
    return width;
  }

  function rowLabel(row) {
    if (row.tur === "oda") return `${row.proje.ad} › ${row.ad}`;
    return row.ad;
  }

  const isNamed = (row) => ["proje", "oda", "claude", "kisi", "benzer"].includes(row.tur);
  const ownAlt = (row) => ["claude", "kisi", "benzer"].includes(row.tur); // rol ve eşleşen adlar kullanıcınındır

  // Tek satırlık içerik: ad, silik açıklama, sığan etiketler.
  function lineContent(group, row, x, cy, maxName, right) {
    const base = cy + 4.5;
    const label = svg("text", { x, y: base, class: "sistem-ad" }, group);
    const named = isNamed(row);
    if (named) label.setAttribute("data-dil", "yok");
    label.textContent = cut(named ? row.ad : tr(row.ad), Math.max(10, Math.floor(maxName / 7.4)));
    svg("title", { "data-dil": "yok" }, group).textContent = rowLabel(row);
    let cursor = x + (label.getComputedTextLength() || label.textContent.length * 7.4) + 8;
    if (row.alt) {
      const alt = svg("text", { x: cursor, y: base, class: "sistem-alt" }, group);
      if (ownAlt(row)) alt.setAttribute("data-dil", "yok");
      alt.textContent = ownAlt(row) ? row.alt : tr(row.alt);
      cursor += (alt.getComputedTextLength() || row.alt.length * 6.2) + 8;
      if (cursor > right - 30) alt.remove();
    }
    for (const chip of row.chips) {
      if (cursor > right - 90) break;
      cursor += chipNode(group, cursor, cy, chip) + 5;
    }
    return cursor;
  }

  // İki satırlık kutu içeriği: üstte ad, altta açıklama ve etiketler.
  function boxContent(group, row, p) {
    const named = isNamed(row);
    const x = p.x + 30;
    const label = svg("text", { x, y: p.y + 17, class: "sistem-ad" }, group);
    if (named) label.setAttribute("data-dil", "yok");
    label.textContent = cut(named ? row.ad : tr(row.ad), Math.max(8, Math.floor((p.w - 40) / 7.4)));
    svg("title", { "data-dil": "yok" }, group).textContent = rowLabel(row);
    let cursor = x;
    if (row.alt) {
      const alt = svg("text", { x, y: p.y + 33, class: "sistem-alt" }, group);
      if (ownAlt(row)) alt.setAttribute("data-dil", "yok");
      const text = cut(ownAlt(row) ? row.alt : tr(row.alt), Math.max(8, Math.floor((p.w - 40) / 6.2)));
      alt.textContent = text;
      cursor += (alt.getComputedTextLength() || text.length * 6.2) + 6;
    }
    for (const chip of row.chips) {
      if (cursor + 44 > p.x + p.w - 6) break;
      cursor += chipNode(group, cursor, p.y + 30, chip) + 4;
    }
  }

  function portDot(group, layout, key, p) {
    const anchor = rectSide(p, layout.side.get(key) || "r");
    svg("circle", { cx: anchor.x, cy: anchor.y, r: 3.8, class: "sistem-port" }, group);
  }

  function drawRow(view, layout, row, p, group, ported) {
    if (view === "satir") {
      row.x = p.cx;
      row.y = p.cy;
      svg("rect", { x: 0, y: p.y, width: TREE_W, height: ROW_H, class: "sistem-satir-zemin" }, group);
      shapeFor(row, group);
      const cursor = lineContent(group, row, row.x + 15, row.y, TREE_W - 150 - row.x, TREE_W);
      if (ported) {
        svg("line", { x1: Math.min(cursor, TREE_W - 8), y1: row.y, x2: TREE_W, y2: row.y, class: "sistem-iz" }, group);
        svg("circle", { cx: TREE_W, cy: row.y, r: 3.5, class: "sistem-port" }, group);
      }
      return;
    }
    if (view === "harita") {
      const shape = { tur: row.tur, x: p.x, y: p.y };
      svg("circle", { cx: p.x, cy: p.y, r: p.r + 5, class: "sistem-satir-zemin" }, group);
      shapeFor(shape, group);
      svg("title", { "data-dil": "yok" }, group).textContent = rowLabel(row);
      const named = isNamed(row);
      const label = svg("text", { class: "sistem-ad harita" }, group);
      if (named) label.setAttribute("data-dil", "yok");
      label.textContent = cut(named ? row.ad : tr(row.ad), p.leaf ? 18 : 13); // alt dalı olan adın yazısı çocuğuna uzanmasın
      if (row.tur === "sen") {
        label.setAttribute("x", n1(p.x));
        label.setAttribute("y", n1(p.y + p.r + 16));
        label.setAttribute("class", "sistem-ad harita orta");
      } else {
        const left = Math.cos(p.angle) < -0.01;
        const deg = (p.angle * 180) / Math.PI + (left ? 180 : 0);
        const gap = p.r + 7;
        label.setAttribute("x", "0");
        label.setAttribute("y", "4");
        label.setAttribute("transform", `translate(${n1(p.x + Math.cos(p.angle) * gap)} ${n1(p.y + Math.sin(p.angle) * gap)}) rotate(${n1(deg)})`);
        label.setAttribute("class", `sistem-ad harita ${left ? "sol" : "sag"}`);
      }
      return;
    }
    // ağaç ve düğümler: kutular
    svg("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: view === "dugum" && p.h < 34 ? 6 : 9, class: "sistem-kutu" }, group);
    shapeFor({ tur: row.tur, x: p.x + 15, y: p.y + p.h / 2 }, group);
    if (p.h >= 34) boxContent(group, row, p);
    else lineContent(group, row, p.x + 30, p.y + p.h / 2, p.w - 44, p.x + p.w);
    if (view === "dugum" && ported) portDot(group, layout, row.key, p);
  }

  function draw() {
    const data = sm.data;
    const keep = { left: ui.canvas.scrollLeft, top: ui.canvas.scrollTop };
    ui.canvas.replaceChildren();
    sm.model = null;
    if (!data) return;
    const view = sm.pref.gorunum;
    const rows = buildRows(data);
    const visible = visibleRows(rows, sm.pref.odalar);
    const byKey = new Map(visible.map((row) => [row.key, row]));
    const all = new Map(rows.map((row) => [row.key, row]));
    const resolve = (key) => {
      let cursor = key;
      while (cursor) {
        if (byKey.has(cursor)) return cursor;
        cursor = all.get(cursor)?.parent || "";
      }
      return "";
    };
    const flows = buildFlows(data, rows, visible, sm.pref);
    const layout = yerlesim(view, visible, data, flows);
    const lanes = flowGroups(flows);
    const root = svg("svg", {
      class: `sistem-svg gorunum-${view}`, viewBox: `0 0 ${n1(layout.width)} ${n1(layout.height)}`, width: n1(layout.width), height: n1(layout.height), role: "img", "aria-label": "Sistem ağacı",
    });
    ui.canvas.append(root); // yazı genişliği ölçülebilsin diye önce sayfaya konur
    const trunks = svg("g", { class: "sistem-dal" }, root);
    const backs = svg("g", { class: "sistem-kartlar" }, root);
    const lines = svg("g", { class: "sistem-akislar" }, root);
    const nodes = svg("g", { class: "sistem-dugumler" }, root);
    const rowNodes = new Map();
    const flowNodes = new Map();
    const ported = new Set();
    for (const flow of flows) {
      ported.add(flow.a);
      ported.add(flow.b);
    }
    for (const d of layout.links) svg("path", { d, class: "dal" }, trunks);
    for (const d of layout.kesik) svg("path", { d, class: "dal kesik" }, trunks);
    for (const item of layout.cards) svg("rect", { x: item.x, y: item.y, width: item.w, height: item.h, rx: 12, class: "sistem-kart-zemin" }, backs);

    for (const row of visible) {
      const p = layout.pos.get(row.key);
      const group = svg("g", { class: `sistem-dugum ${row.tur}${row.sinif ? ` ${row.sinif}` : ""}`, tabindex: "0", role: "button" }, nodes);
      drawRow(view, layout, row, p, group, ported.has(row.key));
      const choose = () => select({ tur: "satir", key: row.key });
      group.addEventListener("click", choose);
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          choose();
        }
      });
      rowNodes.set(row.key, group);
    }

    for (const flow of flows) {
      const [index, count] = lanes.get(flow.id) || [0, 1];
      const geo = akisGeometri(view, layout, flow, index, count);
      if (!geo) continue;
      const group = svg("g", { class: `sistem-akis kanal-${flow.kanal}${flow.acik ? " acik" : ""} durum-${flow.renk}` }, lines);
      svg("path", { d: geo.d, class: "cizgi" }, group);
      svg("polygon", { points: "0,0 -9,-4 -9,4", transform: `translate(${n1(geo.ok.x)} ${n1(geo.ok.y)}) rotate(${n1(geo.ok.deg)})`, class: "ok" }, group);
      svg("path", { d: geo.d, class: "tutamak" }, group);
      if (flow.sayi > 1) {
        const num = svg("text", { x: n1(geo.mid.x), y: n1(geo.mid.y + (view === "satir" ? 0 : 4)), class: view === "satir" ? "sistem-sayi" : "sistem-sayi orta" }, group);
        num.textContent = String(flow.sayi);
      }
      const title = svg("title", { "data-dil": "yok" }, group);
      title.textContent = `${labelOfKey(flow.a, byKey)} → ${labelOfKey(flow.b, byKey)}`;
      group.addEventListener("click", () => select({ tur: "akis", id: flow.id }));
      flowNodes.set(flow.id, { group, flow });
    }

    sm.model = { rows: visible, byKey, flows, rowNodes, flowNodes, resolve, all };
    if (sm.drawnView !== view) {
      // görünüm değişti ya da panel yeni açıldı: Sen'i ortaya al
      const own = layout.pos.get("sen");
      const centered = own && (view === "harita" || view === "agac");
      ui.canvas.scrollLeft = centered ? Math.max(0, own.x + own.w / 2 - ui.canvas.clientWidth / 2) : 0;
      ui.canvas.scrollTop = own && view === "harita" ? Math.max(0, own.y - ui.canvas.clientHeight / 2) : 0;
      sm.drawnView = view;
    } else {
      ui.canvas.scrollLeft = keep.left;
      ui.canvas.scrollTop = keep.top;
    }
    highlight();
  }

  function labelOfKey(key, byKey) {
    const row = byKey.get(key);
    return row ? rowLabel(row) : key;
  }

  // ---- yan kart ----------------------------------------------------------------------------------------------
  function card(eyebrow, title, named = false) {
    const box = node("section", "sistem-kart");
    if (eyebrow) box.append(node("p", "eyebrow", eyebrow));
    box.append(named ? user("h3", "", title) : node("h3", "", title));
    return box;
  }

  // items: düz metin ya da parça dizisi (düz metin çevrilir, { t, yok: true } adlar çevrilmez)
  function lines(box, items, className = "sistem-liste") {
    const list = node("ul", className);
    for (const item of items) list.append(Array.isArray(item) ? fill(node("li", ""), item) : node("li", "", item));
    if (items.length) box.append(list);
  }

  function pairs(box, items) {
    const list = node("dl", "sistem-ayrinti");
    for (const [name, value] of items) {
      list.append(node("dt", "", name), typeof value === "object" ? user("dd", "", value.t) : node("dd", "", value));
    }
    if (items.length) box.append(list);
  }

  function openLink(box, label, button) {
    if (!button) return;
    const link = node("button", "ghost-button small", label);
    link.type = "button";
    link.addEventListener("click", () => button.click());
    box.append(link);
  }

  function flowLine(flow, byKey) {
    const parts = [{ t: labelOfKey(flow.a, byKey), yok: true }, " → ", { t: labelOfKey(flow.b, byKey), yok: true }, " · ", CHANNEL[flow.kanal], " · ", `${flow.sayi} mesaj`];
    if (flow.acik) parts.push(" · ", "açık");
    return parts;
  }

  function chainParts(names) {
    const parts = [];
    names.forEach((name, index) => {
      if (index) parts.push(" → ");
      parts.push({ t: name, yok: true });
    });
    return parts;
  }

  function relayLines(name) {
    return (sm.data.aktarmalar || []).filter((item) => item.yol.includes(name)).map((item) => [...chainParts(item.yol), " · ", "olası aktarma"]);
  }

  function rowCard(row) {
    const model = sm.model;
    const byKey = model.byKey;
    const related = model.flows.filter((flow) => flow.a === row.key || flow.b === row.key);
    if (row.tur === "sen") {
      const box = card("SEN", "Buradan yazar, sesle konuşursun");
      box.append(node("p", "", "Dialab'da Şef'e ya da bir odaya yazarsın; claude.ai'daki projelerinde de yazar ya da sesle konuşursun. İkisi telsiz ve köprü ile birbirine bağlanır."));
      return box;
    }
    if (row.tur === "sef") {
      const box = card("DIALAB", "Şef");
      box.append(node("p", "", `Şef ${row.alt || ""} ile çalışır; projeleri, odaları ve ekipleri o kurar.`));
      openLink(box, "Şirket ekranını aç", document.querySelector("#sirketButton"));
      return box;
    }
    if (row.tur === "proje") {
      const project = row.proje;
      const box = card("PROJE", project.ad, true);
      pairs(box, [
        ["Oda sayısı", String(project.odalar.length)],
        ["Köprü", project.bagli ? "bağlı" : "bağlı değil"],
        ["Onaysız (kartsız)", project.oto ? "evet" : "hayır"],
        ["Sohbet paylaşılıyor", project.sohbet ? "evet" : "hayır"],
        ...(project.son_kopru ? [["Son köprü kaydı", `${project.son_kopru.tur} · ${span(project.son_kopru.gecen)} önce`]] : []),
      ]);
      if (!project.bagli) box.append(node("p", "sistem-not", "Bu projeye Claude projeleri köprüyle ulaşamaz; yalnız telsiz adı olan odalarına telsizle ulaşır."));
      lines(box, related.map((flow) => flowLine(flow, byKey)));
      return box;
    }
    if (row.tur === "oda") {
      const box = card("ODA", rowLabel(row), true);
      const people = (row.oda.kisiler || []).map((person) => [{ t: person.ad, yok: true }, " · ", engineName(person.motor), ...(person.acik ? [] : [" · ", "kapalı"])]);
      lines(box, people);
      if ((row.oda.adlar || []).length) pairs(box, [["Telsiz çağrı adı", { t: row.oda.adlar.map((item) => item.ad).join(", ") }]]);
      if (row.oda.oto_ad) {
        pairs(box, [["Otomatik telsiz adı", { t: row.oda.oto_ad }]]);
        box.append(node("p", "sistem-not", "Köprüye bağlı projelerin her odası proje-oda adıyla telsizle ulaşılır; kart ve sınırlar aynıdır."));
      } else if (!(row.oda.adlar || []).length) {
        box.append(node("p", "sistem-not", "Bu odanın telsiz çağrı adı yok; köprüden Proje ve Oda satırıyla ulaşılır."));
      }
      lines(box, related.map((flow) => flowLine(flow, byKey)));
      return box;
    }
    if (row.tur === "claude" || row.tur === "kisi") {
      const entry = row.isim;
      const box = card(row.tur === "kisi" ? "KİŞİ" : "CLAUDE TARAFI", entry.ad, true);
      if (entry.rol) box.append(user("p", "", entry.rol));
      pairs(box, [
        ["Durum", STATE[entry.durum] || entry.durum],
        ["Bekleyen mesaj", String(entry.bekleyen || 0)],
        ["Son iz", entry.gecen === null || entry.gecen === undefined ? "henüz yok" : `${span(entry.gecen)} önce`],
      ]);
      lines(box, [...related.map((flow) => flowLine(flow, byKey)), ...relayLines(entry.ad)]);
      if (entry.ad === "claude") box.append(node("p", "sistem-not", "Gönderen adı yazılmamış eski görevler bu adla görünür. Kimden satırı olmayan yeni görev reddedilir."));
      openLink(box, "Telsiz ekranını aç", ui.telsizOpen);
      return box;
    }
    if (row.tur === "benzer") {
      const entry = row.isim;
      const box = card("DIALAB ADINA BENZİYOR", entry.ad, true);
      box.append(node("p", "", "Bu ad Dialab'daki bir oda ya da projenin adına benziyor ama o odaya bağlı değil, bu yüzden Claude tarafı sayılmadı. Claude'daki bir projenin adıysa odadan ayrı bir ad ver; odanın adresiyse Şef'e adı odaya bağlatabilirsin."));
      lines(box, (entry.etiketler || []).map((name) => [{ t: name, yok: true }]));
      pairs(box, [
        ["Durum", STATE[entry.durum] || entry.durum],
        ["Bekleyen mesaj", String(entry.bekleyen || 0)],
        ["Son iz", entry.gecen === null || entry.gecen === undefined ? "henüz yok" : `${span(entry.gecen)} önce`],
      ]);
      lines(box, [...related.map((flow) => flowLine(flow, byKey)), ...relayLines(entry.ad)]);
      return box;
    }
    if (row.tur === "yol") {
      const road = row.yol;
      const box = card("YOL", road.ad);
      box.append(node("p", "", road.ozet));
      if (road.klasor) pairs(box, [["Klasör adı", road.klasor]]);
      pairs(box, road.ayrinti || []);
      if (road.id === "telsiz") openLink(box, "Telsiz ekranını aç", ui.telsizOpen);
      return box;
    }
    if (row.key === "house") {
      const box = card("85 HOUSE", "İlerleyiş haritası");
      box.append(node("p", "", "85 House tek çatıdır: Kule, Şirket, 85 Home, YZ ve Kapı. Her parça planlandı, yapılıyor, bitti ya da seni bekliyor olarak görünür. Bu dal da modelsiz yenilenir."));
      openLink(box, "85 House ekranını aç", document.querySelector("#houseButton"));
      return box;
    }
    if (row.tur === "kat") {
      const box = card("85 HOUSE · KAT", row.ad);
      pairs(box, row.kat.parcalar.map((part) => [part.ad, (HOUSE_DURUM[part.durum] || HOUSE_DURUM.planlandi).t]));
      openLink(box, "85 House ekranını aç", document.querySelector("#houseButton"));
      return box;
    }
    if (row.tur === "parca") {
      const box = card("85 HOUSE · PARÇA", row.ad);
      pairs(box, [["Kat", row.kat.ad], ["Durum", (HOUSE_DURUM[row.parca.durum] || HOUSE_DURUM.planlandi).t], ...(row.parca.bekleyen ? [["Neyi bekliyor", row.parca.bekleyen]] : [])]);
      if (row.kat.id === "home") box.append(node("p", "sistem-not", "Kişisel katta hiçbir hesap bağlı değil; yalnız sen girdiğin fişler ve hatırlatmalar bu Mac'te durur."));
      openLink(box, "85 House ekranını aç", document.querySelector("#houseButton"));
      return box;
    }
    const box = card("", row.ad);
    if (row.alt) box.append(node("p", "", row.alt));
    return box;
  }

  function flowCard(sel) {
    const model = sm.model;
    const flow = model.flows.find((item) => item.id === sel.id);
    const box = card("YOL", flow ? `${labelOfKey(flow.a, model.byKey)} → ${labelOfKey(flow.b, model.byKey)}` : "", true);
    if (!flow) return box;
    pairs(box, [
      ["Yol", CHANNEL[flow.kanal]],
      ["Mesaj", String(flow.sayi)],
      ["Durum", flow.acik ? "açık, cevap bekliyor" : "kapalı"],
      ["Son", flow.son ? `${span(Math.max(0, sm.data.zaman - flow.son))} önce` : "–"],
    ]);
    return box;
  }

  function helpCard() {
    const box = card("NASIL OKUNUR", "Sistem ağacı");
    lines(box, [
      "Sen, Dialab (Şef, projeler, odalar), Claude projelerin, kişiler ve yollar tek ağaçta. Üstteki Görünüm düğmeleri aynı veriyi satır, ağaç, harita ya da düğüm olarak gösterir.",
      "Renkli çizgiler: mor telsiz, turkuaz köprü; ok kimden kime gittiğini gösterir.",
      "Akan çizgi cevap bekleyen açık mesajdır, kırmızı çizgi tıkanmıştır.",
      "85 House dalı: beş katın her parçası planlandı, yapılıyor, bitti ya da seni bekliyor olarak görünür.",
      "Bir kutuya ya da çizgiye tıkla: ilgili yollar parlar, ayrıntısı burada açılır.",
    ]);
    return box;
  }

  function renderSide() {
    ui.side.replaceChildren();
    const sel = sm.sel;
    if (!sm.model || !sel) {
      ui.side.append(helpCard());
      return;
    }
    if (sel.tur === "satir") {
      const row = sm.model.byKey.get(sel.key);
      ui.side.append(row ? rowCard(row) : helpCard());
    } else if (sel.tur === "akis") {
      ui.side.append(flowCard(sel));
    } else {
      const box = card("MESAJ YOLU", sel.yol.join(" → "), true);
      pairs(box, [["Yol", CHANNEL[sel.kanal]], ["Ara durak", String(sel.durak)]]);
      ui.side.append(box);
    }
  }

  // ---- üst bölüm: özet, uyarılar, sayaçlar, mesaj yolları -------------------------------------------------
  function renderSummary(data) {
    const claude = data.sayac.claude;
    const people = data.kisiler.length;
    const pieces = [
      node("span", "", `${data.sayac.dialab} Dialab projesi, ${claude} Claude tarafı adı, ${people} kişi.`),
      node("span", "", data.yollar[0].acik ? "Köprü açık." : "Köprü kapalı."),
      node("span", "", data.yollar[1].acik ? "Telsiz açık." : "Telsiz kapalı."),
    ];
    if (data.sayac.dialab_ad) pieces.push(node("span", "", `${data.sayac.dialab_ad} ad Dialab adına benziyor.`));
    if (data.sayac.ara_durak) pieces.push(node("span", "dikkat", `${data.sayac.ara_durak} mesaj ara duraktan geçti ya da geçmiş olabilir.`));
    ui.summary.replaceChildren(...pieces);
  }

  // Uyarı: sabit cümle (çevrilir) ve altında adlar ya da sayı ayrı satırda; adlar cümlenin içine gömülmez.
  function warningLine(item) {
    const line = node("button", "sistem-uyari");
    line.type = "button";
    if (item.tur === "karisan_ad") {
      line.append(node("span", "", "Bir ad hem Dialab'daki bir odaya bağlı hem de mesaj gönderen olarak görünüyor. Claude'daki bir proje bu adı kullanıyor olabilir; karışmasın diye ikisine ayrı ad ver."));
      line.append(fill(node("span", "sistem-uyari-ad"), [{ t: item.ad }, " → ", { t: item.etiket }]));
    } else if (item.tur === "adsiz_gonderen") {
      line.append(node("span", "", "Bazı eski görevler gönderen adı yazılmadan geldi. Hangi projenin yazdığı bilinmiyor. Kimden satırı olmayan yeni görev reddedilir."));
      line.append(node("span", "sistem-uyari-ad", `${item.sayi} görev`));
    } else {
      line.append(user("span", "", item.metin || ""));
    }
    return line;
  }

  function renderWarnings(data) {
    const items = data.uyarilar || [];
    ui.warnings.hidden = !items.length;
    ui.warnings.replaceChildren(
      ...items.map((item) => {
        const line = warningLine(item);
        line.addEventListener("click", () => {
          const key = (item.satirlar || [])[0];
          if (key && sm.model) select({ tur: "satir", key: sm.model.resolve(key) || key });
        });
        return line;
      }),
    );
  }

  function renderCounters(data) {
    ui.countDialab.textContent = String(data.sayac.dialab);
    ui.countClaude.textContent = String(data.sayac.claude);
    ui.countRoads.textContent = `${data.sayac.yol_acik}/${data.sayac.yol}`;
    ui.countStops.textContent = String(data.sayac.ara_durak);
    ui.stopsBox.classList.toggle("dikkat", data.sayac.ara_durak > 0);
    if (ui.countSimilar && ui.similarBox) {
      ui.countSimilar.textContent = String(data.sayac.dialab_ad || 0);
      ui.similarBox.hidden = !data.sayac.dialab_ad;
    }
  }

  function chain(parts) {
    const box = node("span", "sistem-zincir");
    parts.forEach((part, index) => {
      if (index) box.append(node("span", "sistem-ok-yazi", "→"));
      box.append(user("b", "", part));
    });
    return box;
  }

  function pathRow(item) {
    const row = node("li", "telsiz-satir sistem-mesaj");
    row.dataset.durum = item.renk || "bekliyor";
    row.dataset.no = String(item.no);
    row.tabIndex = 0;
    const top = node("div", "telsiz-ust");
    const kind = node("span", `sistem-kanal kanal-${item.kanal}`, CHANNEL[item.kanal]);
    top.append(kind, chain(item.yol));
    if (item.durak) top.append(node("span", "sistem-durak", `${item.durak} ara durak`));
    top.append(node("span", "telsiz-tur", KIND_NOTE[item.tur] || item.tur));
    top.append(node("span", "telsiz-sure", span(item.gecen)));
    row.append(top);
    if (item.durak && item.dogrudan) {
      const note = node("p", "telsiz-not", "Doğrudan yazılabilecek ad:");
      note.append(" ", user("b", "", item.dogrudan));
      row.append(note);
    }
    const choose = () => select({ tur: "yol", no: item.no, satirlar: item.satirlar, kanal: item.kanal, yol: item.yol, durak: item.durak });
    row.addEventListener("click", choose);
    row.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        choose();
      }
    });
    return row;
  }

  function renderLists(data) {
    const items = data.mesajlar || [];
    ui.paths.replaceChildren(...(items.length ? items.map(pathRow) : [node("li", "telsiz-bos", "Henüz mesaj yolu yok.")]));
    const relays = data.aktarmalar || [];
    ui.relayHead.hidden = !relays.length;
    ui.relays.hidden = !relays.length;
    ui.relays.replaceChildren(
      ...relays.map((item) => {
        const row = node("li", "telsiz-satir sistem-mesaj");
        row.dataset.durum = "bekliyor";
        const top = node("div", "telsiz-ust");
        top.append(node("span", "sistem-kanal", "Olası"), chain(item.yol), node("span", "telsiz-sure", `${span(item.arayla)} arayla`));
        if (item.sayi > 1) top.append(node("span", "telsiz-tur", `${item.sayi} kez`));
        row.append(top);
        return row;
      }),
    );
  }

  function renderToggles() {
    ui.telsizBtn.setAttribute("aria-pressed", String(sm.pref.telsiz));
    ui.bridgeBtn.setAttribute("aria-pressed", String(sm.pref.kopru));
    ui.roomsBtn.setAttribute("aria-pressed", String(sm.pref.odalar));
    for (const view of VIEWS) ui.viewBtns[view]?.setAttribute("aria-pressed", String(sm.pref.gorunum === view));
  }

  // Görünüm değişince aynı veri başka biçimde çizilir; seçili kutu ve çizgi aynen kalır.
  function setView(view) {
    if (!VIEWS.includes(view) || sm.pref.gorunum === view) return;
    sm.pref.gorunum = view;
    savePref();
    renderToggles();
    draw();
    renderSide();
  }

  function toggle(key) {
    sm.pref[key] = !sm.pref[key];
    savePref();
    renderToggles();
    sm.sel = null;
    draw();
    renderSide();
  }

  function render(data) {
    const sig = JSON.stringify(data, (key, value) => (key === "zaman" || key === "gecen" || key === "son" || key === "arayla" ? undefined : value));
    sm.data = data;
    renderSummary(data);
    renderWarnings(data);
    renderCounters(data);
    renderLists(data);
    if (sig !== sm.sig) {
      sm.sig = sig;
      draw();
    }
    renderSide();
    highlight();
  }

  async function load() {
    if (sm.busy) return;
    sm.busy = true;
    try {
      const response = await fetch("/api/sistem");
      if (!response.ok) throw new Error(String(response.status));
      render(await response.json());
    } catch {
      ui.summary.replaceChildren(node("span", "", "Sistem verisi okunamadı."));
    } finally {
      sm.busy = false;
    }
  }

  function startPolling() {
    window.clearInterval(sm.timer);
    sm.timer = window.setInterval(() => {
      if (document.hidden) return; // sekme gizliyken sormaz
      load();
    }, POLL_MS);
  }

  function openPanel() {
    sm.open = true;
    sm.sig = "";
    sm.drawnView = "";
    ui.backdrop.hidden = false;
    ui.panel.classList.add("open");
    ui.panel.setAttribute("aria-hidden", "false");
    load();
    startPolling();
  }

  function closePanel() {
    sm.open = false;
    window.clearInterval(sm.timer);
    sm.timer = 0;
    ui.panel.classList.remove("open");
    ui.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      if (!sm.open) ui.backdrop.hidden = true;
    }, 180);
  }

  if (!ui.button || !ui.panel) return;

  ui.telsizOpen = document.querySelector("#telsizButton");
  for (const view of VIEWS) ui.viewBtns[view]?.addEventListener("click", () => setView(view));
  ui.telsizBtn.addEventListener("click", () => toggle("telsiz"));
  ui.bridgeBtn.addEventListener("click", () => toggle("kopru"));
  ui.roomsBtn.addEventListener("click", () => toggle("odalar"));
  renderToggles();
  window.addEventListener("dil", () => {
    if (!sm.open || !sm.data) return;
    sm.sig = ""; // dil değişti: yazı genişlikleri yeniden ölçülsün
    render(sm.data);
  });
  ui.button.addEventListener("click", openPanel);
  ui.close.addEventListener("click", closePanel);
  ui.backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sm.open) closePanel();
  });
})();
