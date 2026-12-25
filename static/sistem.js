// 85 Dialab: Sistem ağacı. Sen, Dialab (Şef, projeler, odalar), Claude projelerin, kişiler ve yollar (köprü, telsiz, MCP…) tek ağaçta;
// sağdaki renkli çizgiler kimin kime hangi yoldan yazdığını gösterir (telsiz defteri ve köprü gelen kutusu). Bir satıra, çizgiye ya da
// aşağıdaki mesaj yoluna tıkla: ilgili çizgiler parlar, ayrıntısı yanda açılır.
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
    canvas: document.querySelector("#sistemCanvas"),
    side: document.querySelector("#sistemSide"),
    paths: document.querySelector("#sistemYollar"),
    relayHead: document.querySelector("#sistemAktarmaBaslik"),
    relays: document.querySelector("#sistemAktarma"),
  };
  if (!ui.button || !ui.panel) return;

  const POLL_MS = 5000;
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
  const KIND_NOTE = { gorev: "görev", "oda aç": "oda aç", "proje aç": "proje aç", ayar: "ayar", "sohbet isteği": "sohbet isteği" };

  const sm = {
    open: false,
    timer: 0,
    busy: false,
    data: null,
    sig: "",
    sel: null, // { tur: "satir" | "akis" | "yol", ... }
    pref: { telsiz: true, kopru: true, odalar: true },
    model: null, // son çizimin satırları ve çizgileri (seçimde yeniden hesaplanmaz)
  };
  try {
    const saved = JSON.parse(window.localStorage.getItem(PREF_KEY) || "{}");
    for (const key of Object.keys(sm.pref)) if (saved[key] === false) sm.pref[key] = false;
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

  // ---- satırlar: ağacın kendisi ---------------------------------------------------------------------------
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
    for (const item of project.adlar || []) chips.push({ t: item.ad, c: "telsiz", ipucu: "Telsiz çağrı adı" });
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
        const chips = (room.adlar || []).map((item) => ({ t: item.ad, c: "telsiz", ipucu: "Telsiz çağrı adı" }));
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
    add({ key: "yollar", tur: "kol", depth: 1, parent: "sen", ad: "Yollar", alt: "ne hangi yoldan geçer", chips: [] });
    for (const road of data.yollar) {
      const chip = road.acik === true ? { t: "Açık", c: "acik" } : road.acik === false ? { t: "Kapalı", c: "sessiz" } : { t: "Dialab göremez", c: "sessiz" };
      add({ key: `y:${road.id}`, tur: "yol", depth: 2, parent: "yollar", ad: road.ad, alt: "", chips: [chip], yol: road });
    }
    return rows;
  }

  // ---- çizgiler: iki satır arasındaki mesajlar ------------------------------------------------------------
  function buildFlows(data, rows, visible) {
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
      if (!sm.pref[flow.kanal]) continue;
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

  function flowPath(flow, ya, yb) {
    const x0 = TREE_W + 4;
    const tx = TREE_W + GUTTER_PAD + flow.iz * TRACK_GAP;
    const dir = yb > ya ? 1 : -1;
    const r = 5;
    return `M${x0} ${ya} H${tx - r} Q${tx} ${ya} ${tx} ${ya + dir * r} V${yb - dir * r} Q${tx} ${yb} ${tx - r} ${yb} H${x0 + 8}`;
  }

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
    if (row.tur === "yol") return svg("rect", { x: x - 8, y: y - 3, width: 16, height: 6, rx: 3, class: "sekil" }, group);
    return svg("circle", { cx: x, cy: y, r: 3.5, class: "sekil" }, group);
  }

  function chipNode(parent, x, y, chip) {
    const group = svg("g", { class: `sistem-etiket ${chip.c}` }, parent);
    const rect = svg("rect", { x, y: y - 9, height: 18, rx: 9 }, group);
    const text = svg("text", { x: x + 8, y: y + 4 }, group);
    text.textContent = chip.c === "telsiz" ? chip.t : tr(chip.t);
    if (chip.c === "telsiz") text.setAttribute("data-dil", "yok"); // çağrı adı kullanıcınındır
    if (chip.ipucu) svg("title", {}, group).textContent = chip.ipucu;
    const width = (text.getComputedTextLength() || text.textContent.length * 6.4) + 16;
    rect.setAttribute("width", String(Math.ceil(width)));
    return width;
  }

  function rowLabel(row) {
    if (row.tur === "oda") return `${row.proje.ad} › ${row.ad}`;
    return row.ad;
  }

  function draw() {
    const data = sm.data;
    const keep = { left: ui.canvas.scrollLeft, top: ui.canvas.scrollTop };
    ui.canvas.replaceChildren();
    sm.model = null;
    if (!data) return;
    const rows = buildRows(data);
    const visible = rows.filter((row) => sm.pref.odalar || row.tur !== "oda");
    visible.forEach((row, index) => {
      row.y = PAD_TOP + index * ROW_H + ROW_H / 2;
      row.x = X0 + row.depth * INDENT;
    });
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
    const flows = buildFlows(data, rows, visible);
    const trackCount = assignTracks(flows, (key) => byKey.get(key).y);
    const width = TREE_W + GUTTER_PAD + Math.max(1, trackCount) * TRACK_GAP + 40;
    const height = PAD_TOP * 2 + visible.length * ROW_H;
    const root = svg("svg", { class: "sistem-svg", viewBox: `0 0 ${width} ${height}`, width, height, role: "img", "aria-label": "Sistem ağacı" });
    ui.canvas.append(root); // yazı genişliği ölçülebilsin diye önce sayfaya konur
    const trunks = svg("g", { class: "sistem-dal" }, root);
    const lines = svg("g", { class: "sistem-akislar" }, root);
    const nodes = svg("g", { class: "sistem-dugumler" }, root);
    const rowNodes = new Map();
    const flowNodes = new Map();
    const ported = new Set();
    for (const flow of flows) {
      ported.add(flow.a);
      ported.add(flow.b);
    }

    for (const row of visible) {
      const parent = row.parent ? byKey.get(row.parent) : null;
      if (parent) svg("path", { d: `M${parent.x} ${parent.y + 9} V${row.y} H${row.x - 10}`, class: "dal" }, trunks);
    }

    for (const row of visible) {
      const group = svg("g", { class: `sistem-dugum ${row.tur}`, tabindex: "0", role: "button" }, nodes);
      svg("rect", { x: 0, y: row.y - ROW_H / 2, width: TREE_W, height: ROW_H, class: "sistem-satir-zemin" }, group);
      shapeFor(row, group);
      const label = svg("text", { x: row.x + 15, y: row.y + 4.5, class: "sistem-ad" }, group);
      const named = ["proje", "oda", "claude", "kisi"].includes(row.tur);
      if (named) label.setAttribute("data-dil", "yok");
      const room = TREE_W - 150 - row.x;
      label.textContent = cut(named ? row.ad : tr(row.ad), Math.max(10, Math.floor(room / 7.4)));
      const hint = svg("title", { "data-dil": "yok" }, group);
      hint.textContent = rowLabel(row);
      let cursor = row.x + 15 + (label.getComputedTextLength() || label.textContent.length * 7.4) + 8;
      if (row.alt) {
        const alt = svg("text", { x: cursor, y: row.y + 4.5, class: "sistem-alt" }, group);
        if (row.tur === "claude" || row.tur === "kisi") alt.setAttribute("data-dil", "yok"); // rol yazısı kullanıcınındır
        alt.textContent = row.tur === "claude" || row.tur === "kisi" ? row.alt : tr(row.alt);
        cursor += (alt.getComputedTextLength() || row.alt.length * 6.2) + 8;
        if (cursor > TREE_W - 30) alt.remove();
      }
      for (const chip of row.chips) {
        if (cursor > TREE_W - 90) break;
        cursor += chipNode(group, cursor, row.y, chip) + 5;
      }
      if (ported.has(row.key)) {
        svg("line", { x1: Math.min(cursor, TREE_W - 8), y1: row.y, x2: TREE_W, y2: row.y, class: "sistem-iz" }, group);
        svg("circle", { cx: TREE_W, cy: row.y, r: 3.5, class: "sistem-port" }, group);
      }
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
      const ya = byKey.get(flow.a).y;
      const yb = byKey.get(flow.b).y;
      const group = svg("g", { class: `sistem-akis kanal-${flow.kanal}${flow.acik ? " acik" : ""} durum-${flow.renk}` }, lines);
      const d = flowPath(flow, ya, yb);
      svg("path", { d, class: "cizgi" }, group);
      svg("polygon", { points: `${TREE_W + 4},${yb} ${TREE_W + 12},${yb - 4} ${TREE_W + 12},${yb + 4}`, class: "ok" }, group);
      svg("path", { d, class: "tutamak" }, group);
      const tx = TREE_W + GUTTER_PAD + flow.iz * TRACK_GAP;
      if (flow.sayi > 1) {
        const count = svg("text", { x: tx + 4, y: (ya + yb) / 2 + 3, class: "sistem-sayi" }, group);
        count.textContent = String(flow.sayi);
      }
      const title = svg("title", { "data-dil": "yok" }, group);
      title.textContent = `${labelOfKey(flow.a, byKey)} → ${labelOfKey(flow.b, byKey)}`;
      group.addEventListener("click", () => select({ tur: "akis", id: flow.id }));
      flowNodes.set(flow.id, { group, flow });
    }

    sm.model = { rows: visible, byKey, flows, rowNodes, flowNodes, resolve, all };
    ui.canvas.scrollLeft = keep.left;
    ui.canvas.scrollTop = keep.top;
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
      else box.append(node("p", "sistem-not", "Bu odanın telsiz çağrı adı yok; köprüden Proje ve Oda satırıyla ulaşılır."));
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
      if (entry.ad === "claude") box.append(node("p", "sistem-not", "Gönderen adı yazılmamış görevler bu adla görünür. Görevlere Kimden satırı eklenirse hangi projenin yazdığı bilinir."));
      openLink(box, "Telsiz ekranını aç", ui.telsizOpen);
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
      "Sol: ağaç. Sen, Dialab (Şef, projeler, odalar), Claude projelerin, kişiler ve yollar.",
      "Sağ: renkli çizgiler. Mor telsiz, turkuaz köprü; ok kimden kime gittiğini gösterir.",
      "Akan çizgi cevap bekleyen açık mesajdır, kırmızı çizgi tıkanmıştır.",
      "Bir satıra ya da çizgiye tıkla: ilgili yollar parlar, ayrıntısı burada açılır.",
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
      line.append(node("span", "", "Bazı görevler gönderen adı yazılmadan geldi. Hangi projenin yazdığı bilinmiyor: görevlere Kimden satırı eklenmeli (MCP'de kimden alanı)."));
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

  ui.telsizOpen = document.querySelector("#telsizButton");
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
