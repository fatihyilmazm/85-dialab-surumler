// 85 Dialab: Şirket ekranı. Şef ortada (Çember) ya da tepede (Ağaç); projeler, odalar ve kişiler çevresinde ya da altında;
// çizgi şu an çalışan yolu gösterir. Üstte üç sayaç: bugünkü çağrı, bekleyen kart, çalışan oda (yalnız sayı).
// Yalnız bakmak içindir: GET /api/sirket okur, hiçbir şey yazmaz ve model çağırmaz. app.js'ten sonra yüklenir
// (topicAction ve topicsState'i onun tanımlarından alır). Katı CSP: satır içi stil yok, SVG öğeleri createElementNS ile
// kurulur, görünüm sınıflarla verilir; kişi ve oda adları yalnız metin olarak yazılır.
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const ui = {
    button: document.querySelector("#sirketButton"),
    panel: document.querySelector("#sirketPanel"),
    backdrop: document.querySelector("#sirketBackdrop"),
    close: document.querySelector("#closeSirket"),
    canvas: document.querySelector("#sirketCanvas"),
    live: document.querySelector("#sirketLive"),
    side: document.querySelector("#sirketSide"),
    callCount: document.querySelector("#sirketSayacCagri"),
    callNote: document.querySelector("#sirketSayacCagriNot"),
    cardCount: document.querySelector("#sirketSayacKart"),
    cardNote: document.querySelector("#sirketSayacKartNot"),
    roomCount: document.querySelector("#sirketSayacOda"),
    roomNote: document.querySelector("#sirketSayacOdaNot"),
    ringView: document.querySelector("#sirketCember"),
    treeView: document.querySelector("#sirketAgac"),
  };
  if (!ui.button || !ui.panel) return;

  const POLL_MS = 2500; // "kim ne yapıyor" satırı
  const FULL_EVERY = 8; // her 8. turda yapı da yenilenir (~20 sn)
  const MAX_PEOPLE = 12; // odanın çevresinde en çok bu kadar nokta
  const MIN_SCALE = 0.6; // çok büyük şirkette yazılar bundan küçülmez, tuval kayar
  const MAX_SCALE = 1.7; // küçük şirkette de bir yere kadar büyür
  const TREE_MIN_SCALE = 0.85; // ağaç geniştir: yazılar okunur kalsın, tuval yana kayar
  const ENGINE = { gpt: "GPT", claude: "Claude", gemini: "Gemini", yerel: "Yerel", gemini_api: "Gemini API", groq: "Groq", deepseek: "DeepSeek" };

  const sk = {
    open: false,
    data: null,
    sig: "",
    timer: 0,
    tick: 0,
    sel: "",
    nodes: new Map(), // anahtar -> SVG grubu
    links: new Map(), // "a>b" -> çizgi
    parent: new Map(), // anahtar -> üst anahtar (canlı yolu bulmak için)
    info: new Map(), // anahtar -> yan paneldeki ayrıntı
    live: null,
    sayac: null, // son tam yanıttaki sayaçlar; kart ve çalışan oda hafif yanıtla da tazelenir
    view: "cember",
    recenter: true, // açılışta ve görünüm değişince Şef'in olduğu orta yere kaydırılır; yenilemede yer korunur
  };
  const VIEW_KEY = "dialab.sirket.gorunum";
  try {
    if (window.localStorage.getItem(VIEW_KEY) === "agac") sk.view = "agac";
  } catch {
    // saklama kapalıysa Çember kalır
  }

  function el(name, attrs = {}, parent = null) {
    const node = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    if (parent) parent.append(node);
    return node;
  }

  function html(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  const cut = (text, size) => (String(text).length > size ? `${String(text).slice(0, size - 1)}…` : String(text));
  const engineName = (motor) => ENGINE[motor] || motor || "";

  // ---- yerleşim: Şef merkezde, projeler halkada, odalar derinliğe göre dışarı, kişiler odanın çevresinde ----
  function depthOf(rooms) {
    const byId = new Map(rooms.map((room) => [room.id, room]));
    const depth = new Map();
    const walk = (room, seen = new Set()) => {
      if (depth.has(room.id)) return depth.get(room.id);
      const parent = room.ust && !seen.has(room.id) ? byId.get(room.ust) : null;
      seen.add(room.id);
      const value = parent ? 1 + walk(parent, seen) : 0;
      depth.set(room.id, value);
      return value;
    };
    for (const room of rooms) walk(room);
    return depth;
  }

  function layoutRing(data) {
    const projects = data.projeler;
    const total = projects.reduce((sum, project) => sum + 1 + project.odalar.length, 0) || 1;
    const sectors = [];
    let cursor = -Math.PI / 2;
    for (const project of projects) {
      const width = (2 * Math.PI * (1 + project.odalar.length)) / total;
      sectors.push({ project, from: cursor, width, mid: cursor + width / 2 });
      cursor += width;
    }
    const r1 = Math.max(145, (projects.length * 92) / (2 * Math.PI));
    const plans = sectors.map((sector) => {
      const depth = depthOf(sector.project.odalar);
      const levels = [];
      for (const room of sector.project.odalar) {
        const d = depth.get(room.id) || 0;
        (levels[d] = levels[d] || []).push(room);
      }
      return { ...sector, depth, levels };
    });
    // Her derinlik için ortak yarıçap: en kalabalık proje yayına sığsın.
    const radius = [];
    const maxDepth = Math.max(0, ...plans.map((plan) => plan.levels.length - 1));
    for (let d = 0; d <= maxDepth; d += 1) {
      let need = r1 + 135 + d * 105;
      for (const plan of plans) {
        const count = (plan.levels[d] || []).length;
        if (count > 1) need = Math.max(need, (count * 84) / plan.width);
      }
      radius[d] = need;
    }
    const polar = (angle, dist) => ({ x: Math.cos(angle) * dist, y: Math.sin(angle) * dist });
    const nodes = [{ key: "sef", tur: "sef", x: 0, y: 0, r: 38, ad: data.sef.ad }];
    const links = [];
    sk.parent.clear();
    for (const plan of plans) {
      const project = plan.project;
      const pKey = `p:${project.id}`;
      nodes.push({ key: pKey, tur: "proje", ...polar(plan.mid, r1), r: 24, ad: project.ad, proje: project });
      links.push({ a: "sef", b: pKey });
      sk.parent.set(pKey, "sef");
      const placed = new Map();
      plan.levels.forEach((rooms, d) => {
        // Aynı derinlikte kardeşler üstlerinin sırasına göre dizilir ki alt odalar üstüne yakın dursun.
        const order = [...rooms].sort((x, y) => {
          const px = placed.get(x.ust);
          const py = placed.get(y.ust);
          return (px === undefined ? 0 : px) - (py === undefined ? 0 : py);
        });
        order.forEach((room, index) => {
          const angle = plan.from + (plan.width * (index + 0.5)) / order.length;
          placed.set(room.id, angle);
          const rKey = `o:${project.id}/${room.id}`;
          const parentKey = room.ust && plan.depth.get(room.id) > 0 ? `o:${project.id}/${room.ust}` : pKey;
          nodes.push({ key: rKey, tur: "oda", ...polar(angle, radius[d]), r: 15, ad: room.ad, oda: room, proje: project });
          links.push({ a: parentKey, b: rKey });
          sk.parent.set(rKey, parentKey);
          const people = room.kisiler.slice(0, MAX_PEOPLE);
          const origin = polar(angle, radius[d]);
          people.forEach((person, i) => {
            const ring = i < 6 ? 0 : 1;
            const inRing = ring === 0 ? Math.min(people.length, 6) : people.length - 6;
            const turn = ((ring === 0 ? i : i - 6) / inRing) * 2 * Math.PI - Math.PI / 2 + ring * 0.4;
            const kKey = `k:${project.id}/${room.id}/${i}`;
            nodes.push({
              key: kKey, tur: "kisi", x: origin.x + Math.cos(turn) * (27 + ring * 13), y: origin.y + Math.sin(turn) * (27 + ring * 13),
              r: 5.5, ad: person.ad, kisi: person, oda: room, proje: project,
            });
            links.push({ a: rKey, b: kKey, kisa: true });
            sk.parent.set(kKey, rKey);
          });
        });
      });
    }
    return { nodes, links };
  }

  // Ağaç: Şef tepede, altında projeler, onların altında odalar (alt odalar bir kat aşağıda), odanın altında kişiler.
  // Her alt ağaç kendi genişliği kadar yer alır; üst düğüm çocuklarının ortasında durur.
  function layoutTree(data) {
    const GAP = 18; // kardeş alt ağaçlar arası
    const PROJECT_Y = 120;
    const ROOM_Y = 250;
    const ROOM_STEP = 150; // her alt oda katı
    const PERSON_STEP = 15;
    const PERSON_DY = 58;
    const nodes = [{ key: "sef", tur: "sef", x: 0, y: 0, r: 38, ad: data.sef.ad }];
    const links = [];
    sk.parent.clear();
    const roomWidth = (room) => Math.max(104, Math.min(room.kisiler.length, MAX_PEOPLE) * PERSON_STEP + 28);
    let left = 0;
    const centres = [];
    for (const project of data.projeler) {
      const depth = depthOf(project.odalar);
      const kids = new Map();
      const add = (parent, room) => {
        if (!kids.has(parent)) kids.set(parent, []);
        kids.get(parent).push(room);
      };
      for (const room of project.odalar) add(room.ust && depth.get(room.id) > 0 ? room.ust : "", room);
      // Döngüye düşen odalar köke bağlanmaz: gezmeden kalanlar projenin altına konur, hiçbiri kaybolmaz.
      const seen = new Set();
      const visit = (id) => {
        for (const room of kids.get(id) || []) {
          if (seen.has(room.id)) continue;
          seen.add(room.id);
          visit(room.id);
        }
      };
      visit("");
      for (const room of project.odalar) if (!seen.has(room.id)) add("", room);
      const widths = new Map();
      const measure = (room, guard = new Set()) => {
        if (widths.has(room.id)) return widths.get(room.id);
        guard.add(room.id);
        const sub = (kids.get(room.id) || []).filter((child) => !guard.has(child.id));
        const need = sub.reduce((sum, child, i) => sum + measure(child, guard) + (i ? GAP : 0), 0);
        const width = Math.max(roomWidth(room), need);
        widths.set(room.id, width);
        return width;
      };
      const roots = kids.get("") || [];
      const rootsWidth = roots.reduce((sum, room, i) => sum + measure(room) + (i ? GAP : 0), 0);
      const projectWidth = Math.max(140, rootsWidth);
      const pKey = `p:${project.id}`;
      const px = left + projectWidth / 2;
      centres.push(px);
      nodes.push({ key: pKey, tur: "proje", x: px, y: PROJECT_Y, r: 24, ad: project.ad, proje: project });
      links.push({ a: "sef", b: pKey, agac: true, x1: 0, y1: 40, x2: px, y2: PROJECT_Y - 22 });
      sk.parent.set(pKey, "sef");
      const placed = new Set();
      const place = (room, from, level, parentKey, parentX, parentY) => {
        placed.add(room.id);
        const width = widths.get(room.id) || roomWidth(room);
        const x = from + width / 2;
        const y = ROOM_Y + level * ROOM_STEP;
        const rKey = `o:${project.id}/${room.id}`;
        nodes.push({ key: rKey, tur: "oda", x, y, r: 15, ad: room.ad, oda: room, proje: project });
        links.push({ a: parentKey, b: rKey, agac: true, x1: parentX, y1: parentY, x2: x, y2: y - 16 });
        sk.parent.set(rKey, parentKey);
        const people = room.kisiler.slice(0, MAX_PEOPLE);
        people.forEach((person, i) => {
          const kKey = `k:${project.id}/${room.id}/${i}`;
          const kx = x + (i - (people.length - 1) / 2) * PERSON_STEP;
          nodes.push({ key: kKey, tur: "kisi", x: kx, y: y + PERSON_DY, r: 5.5, ad: person.ad, kisi: person, oda: room, proje: project });
          links.push({ a: rKey, b: kKey, kisa: true, agac: true, x1: x, y1: y + 36, x2: kx, y2: y + PERSON_DY - 6 });
          sk.parent.set(kKey, rKey);
        });
        const sub = (kids.get(room.id) || []).filter((child) => !placed.has(child.id));
        const need = sub.reduce((sum, child, i) => sum + (widths.get(child.id) || roomWidth(child)) + (i ? GAP : 0), 0);
        let cursor = from + (width - need) / 2;
        for (const child of sub) {
          place(child, cursor, level + 1, rKey, x, y + (people.length ? PERSON_DY + 14 : 36));
          cursor += (widths.get(child.id) || roomWidth(child)) + GAP;
        }
      };
      let cursor = left + (projectWidth - rootsWidth) / 2;
      for (const room of roots) {
        place(room, cursor, 0, pKey, px, PROJECT_Y + 46);
        cursor += widths.get(room.id) + GAP;
      }
      left += projectWidth + GAP * 2;
    }
    if (centres.length) {
      const shift = (centres[0] + centres[centres.length - 1]) / 2; // Şef projelerin ortasında
      for (const node of nodes) node.x -= node.key === "sef" ? 0 : shift;
      for (const link of links) {
        link.x2 -= shift;
        link.x1 = link.a === "sef" ? 0 : link.x1 - shift;
      }
    }
    return { nodes, links };
  }

  const layout = (data) => (sk.view === "agac" ? layoutTree(data) : layoutRing(data));

  // ---- çizim ---------------------------------------------------------------------------------
  function describe(node) {
    if (node.tur === "sef") return { tur: "sef" };
    return { tur: node.tur, proje: node.proje, oda: node.oda, kisi: node.kisi };
  }

  function draw() {
    const data = sk.data;
    const keep = { left: ui.canvas.scrollLeft, top: ui.canvas.scrollTop };
    ui.canvas.replaceChildren();
    sk.nodes.clear();
    sk.links.clear();
    sk.info.clear();
    if (!data) return;
    const { nodes, links } = layout(data);
    const byKey = new Map(nodes.map((node) => [node.key, node]));
    // Çizimin gerçek sınırı (kişi halkası ve etiketler dahil); kaba bir kare değil, kaba bir daire de değil.
    const tree = sk.view === "agac";
    const pad = (node) => {
      if (tree) {
        if (node.tur === "kisi") return { x: 12, top: 12, bottom: 12 };
        if (node.tur === "oda") return { x: 54, top: 24, bottom: 44 };
        return { x: node.tur === "proje" ? 74 : 50, top: node.r + 12, bottom: node.r + 30 };
      }
      return node.tur === "oda" ? { x: 56, top: 40, bottom: 74 } : { x: 56, top: node.r + 14, bottom: node.r + 28 };
    };
    const minX = Math.min(...nodes.map((node) => node.x - pad(node).x));
    const maxX = Math.max(...nodes.map((node) => node.x + pad(node).x));
    const minY = Math.min(...nodes.map((node) => node.y - pad(node).top));
    const maxY = Math.max(...nodes.map((node) => node.y + pad(node).bottom));
    const width = Math.max(320, maxX - minX);
    const height = Math.max(320, maxY - minY);
    const fitW = Math.max(320, (ui.canvas.clientWidth || 800) - 24);
    const fitH = Math.max(420, window.innerHeight * 0.64 - 24);
    const scale = Math.max(tree ? TREE_MIN_SCALE : MIN_SCALE, Math.min(MAX_SCALE, fitW / width, fitH / height));
    const svg = el("svg", {
      class: "sirket-svg",
      viewBox: `${minX.toFixed(0)} ${minY.toFixed(0)} ${width.toFixed(0)} ${height.toFixed(0)}`,
      width: Math.round(width * scale),
      height: Math.round(height * scale),
      role: "img",
      "aria-label": tree ? "Şirket ağacı" : "Şirket haritası",
    });
    const lineLayer = el("g", { class: "sirket-links" }, svg);
    const nodeLayer = el("g", { class: "sirket-nodes" }, svg);
    for (const link of links) {
      const a = byKey.get(link.a);
      const b = byKey.get(link.b);
      const classes = `sirket-link${link.kisa ? " kisa" : ""}${link.agac ? " agac" : ""}`;
      let line;
      if (link.agac) {
        const mid = (link.y1 + link.y2) / 2;
        line = el("path", { d: `M${link.x1.toFixed(1)} ${link.y1.toFixed(1)} C${link.x1.toFixed(1)} ${mid.toFixed(1)} ${link.x2.toFixed(1)} ${mid.toFixed(1)} ${link.x2.toFixed(1)} ${link.y2.toFixed(1)}`, class: classes }, lineLayer);
      } else {
        line = el("line", { x1: a.x.toFixed(1), y1: a.y.toFixed(1), x2: b.x.toFixed(1), y2: b.y.toFixed(1), class: classes }, lineLayer);
      }
      sk.links.set(`${link.a}>${link.b}`, line);
    }
    for (const node of nodes) {
      const classes = ["sirket-node", node.tur];
      if (node.tur === "kisi") classes.push(`motor-${node.kisi.motor}`, ...(node.kisi.acik ? [] : ["kapali"]), ...(node.kisi.son ? ["son"] : []));
      if (node.tur === "oda" && node.oda.cozuldu) classes.push("cozuldu");
      if (node.tur === "proje" && node.proje.bekleyen) classes.push("bekleyen");
      const group = el("g", { class: classes.join(" "), transform: `translate(${node.x.toFixed(1)} ${node.y.toFixed(1)})`, tabindex: "0", role: "button" }, nodeLayer);
      group.setAttribute("aria-label", node.tur === "kisi" ? `${node.ad}, ${engineName(node.kisi.motor)}` : node.ad);
      if (node.tur === "proje") el("rect", { x: -node.r - 12, y: -node.r + 4, width: (node.r + 12) * 2, height: node.r * 2 - 8, rx: 10 }, group);
      else el("circle", { r: node.r }, group);
      const tip = el("title", {}, group);
      if (node.tur === "kisi") tip.textContent = `${node.ad} · ${engineName(node.kisi.motor)}${node.kisi.acik ? "" : " (kapalı)"}`;
      else tip.textContent = node.tur === "oda" ? `${node.proje.ad} › ${node.ad}` : node.ad;
      if (node.tur !== "kisi") {
        const below = node.tur === "oda" ? (tree ? 31 : node.oda.kisiler.length > 6 ? 62 : 48) : node.r + 14;
        const label = el("text", { y: node.tur === "sef" ? 5 : below, "text-anchor": "middle", class: "sirket-label" }, group);
        label.textContent = cut(node.tur === "sef" ? "Şef" : node.ad, node.tur === "proje" ? 18 : 15);
        if (node.tur === "proje" && node.proje.bekleyen) {
          const badge = el("text", { y: 4, "text-anchor": "middle", class: "sirket-badge" }, group);
          badge.textContent = String(node.proje.bekleyen);
        }
      }
      group.addEventListener("click", () => select(node.key));
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          select(node.key);
        }
      });
      sk.nodes.set(node.key, group);
      sk.info.set(node.key, describe(node));
    }
    ui.canvas.append(svg);
    if (sk.recenter) {
      ui.canvas.scrollLeft = Math.max(0, (ui.canvas.scrollWidth - ui.canvas.clientWidth) / 2);
      ui.canvas.scrollTop = 0;
      sk.recenter = false;
    } else {
      ui.canvas.scrollLeft = keep.left;
      ui.canvas.scrollTop = keep.top;
    }
    if (!projectsExist(data)) {
      const empty = html("p", "sirket-empty", "Henüz proje yok. Şef'e ne yapmak istediğini söyle; projeyi ve ekibini kurar, burada görürsün.");
      ui.canvas.append(empty);
    }
    if (!sk.info.has(sk.sel)) sk.sel = "";
    if (sk.sel) sk.nodes.get(sk.sel).classList.add("sel");
    renderSide();
    applyLive();
  }

  const projectsExist = (data) => data.projeler.length > 0;

  // ---- üst sayaçlar: yalnız sayı (bugünkü çağrı, bekleyen kart, çalışan oda) -------------------------------
  function renderCounters() {
    const count = { cagri: 0, hafta: 0, kart: 0, calisan: 0, ...(sk.sayac || {}) };
    if (sk.live && Number.isInteger(sk.live.kart)) count.kart = sk.live.kart; // hafif yanıt bunları 2,5 sn'de bir tazeler
    if (sk.live && Number.isInteger(sk.live.calisan)) count.calisan = sk.live.calisan;
    const known = !!sk.sayac;
    ui.callCount.textContent = known ? String(count.cagri) : "–";
    ui.callNote.textContent = known ? `Bu hafta: ${count.hafta}` : "";
    ui.cardCount.textContent = String(count.kart);
    ui.cardNote.textContent = count.kart ? "Senin dokunuşunu bekliyor." : "Bekleyen yok.";
    ui.roomCount.textContent = String(count.calisan);
    ui.roomNote.textContent = count.calisan ? "Şu an çalışıyor." : "Şu an boşta.";
    ui.cardCount.parentElement.classList.toggle("dikkat", count.kart > 0);
    ui.roomCount.parentElement.classList.toggle("calisiyor", count.calisan > 0);
  }

  function renderViewSwitch() {
    ui.ringView.setAttribute("aria-pressed", String(sk.view === "cember"));
    ui.treeView.setAttribute("aria-pressed", String(sk.view === "agac"));
  }

  function setView(view) {
    if (sk.view === view) return;
    sk.view = view;
    sk.recenter = true;
    try {
      window.localStorage.setItem(VIEW_KEY, view);
    } catch {
      // saklama kapalıysa yalnız bu açılışta geçerli
    }
    renderViewSwitch();
    if (sk.data) draw();
  }

  // ---- canlı: çalışan yol parlar, konuşan nokta atar ----------------------------------------------
  function liveLine(live) {
    const where = [live.proje, live.oda_ad].filter(Boolean).join(" › ");
    const names = (live.kisiler || []).join(", ");
    if (!live.calisiyor) return "Şu an kimse çalışmıyor.";
    if (live.onay) return where ? `${where}: senden onay bekliyor.` : "Senden onay bekliyor.";
    if (names && where && live.bekleyen > 0) return `${where}: ${names} yazıyor · ${live.bekleyen} kişi sırada`;
    if (names && where) return `${where}: ${names} yazıyor`;
    if (names) return `${names} yazıyor`;
    return live.satir || "Bir iş sürüyor.";
  }

  function applyLive() {
    const live = sk.live;
    for (const node of sk.nodes.values()) node.classList.remove("live", "talking", "spoke", "durum-calisiyor", "durum-bekliyor", "durum-bitti", "asks");
    for (const line of sk.links.values()) line.classList.remove("live");
    ui.live.classList.toggle("run", !!(live && live.calisiyor && !live.onay));
    ui.live.classList.toggle("asks", !!(live && live.onay));
    ui.live.replaceChildren(html("span", "sirket-pulse"), html("span", "sirket-live-text", live ? liveLine(live) : ""));
    if (!live || !live.calisiyor) return;
    const roomKey = live.konu && live.oda ? `o:${live.konu}/${live.oda}` : "";
    for (const [id, state] of Object.entries(live.odalar || {})) {
      const group = sk.nodes.get(`o:${live.konu}/${id}`);
      if (group && ["calisiyor", "bekliyor", "bitti"].includes(state)) group.classList.add(`durum-${state}`);
    }
    if (!roomKey || !sk.nodes.has(roomKey)) return;
    // Yol: oda → üstleri → proje → Şef. Konuşan kişiler odadan çıkar.
    let key = roomKey;
    while (key) {
      const up = sk.parent.get(key);
      sk.nodes.get(key).classList.add("live");
      if (up && sk.links.has(`${up}>${key}`)) sk.links.get(`${up}>${key}`).classList.add("live");
      key = up;
    }
    sk.nodes.get("sef")?.classList.add("live");
    if (live.onay) sk.nodes.get(roomKey).classList.add("asks");
    const room = sk.info.get(roomKey)?.oda;
    if (!room) return;
    room.kisiler.slice(0, MAX_PEOPLE).forEach((person, i) => {
      const kKey = `k:${live.konu}/${live.oda}/${i}`;
      const group = sk.nodes.get(kKey);
      if (!group) return;
      if ((live.kisiler || []).includes(person.ad)) {
        group.classList.add("talking");
        const line = sk.links.get(`${roomKey}>${kKey}`);
        if (line) line.classList.add("live");
      } else if ((live.konustu || []).includes(person.ad)) {
        group.classList.add("spoke");
      }
    });
  }

  // ---- yan panel: özet, yapı taşları, seçilen düğümün ayrıntısı -------------------------------------
  function card(eyebrow, title) {
    const box = html("div", "sirket-card");
    if (eyebrow) box.append(html("p", "eyebrow", eyebrow));
    if (title) box.append(html("h3", "", title));
    return box;
  }

  function roomsUsing(id) {
    return sk.data.projeler.reduce((sum, project) => sum + project.odalar.filter((room) => room.duzen.taslar.includes(id)).length, 0);
  }

  async function go(topic, room) {
    await topicAction({ islem: "sec", konu: topic, oda: room });
    closeSirket();
  }

  function detailCard(key) {
    const item = sk.info.get(key);
    if (!item) return null;
    if (item.tur === "sef") {
      const box = card("SEÇİLEN", "Şef");
      box.append(html("p", "", `Tek muhatabın. Seçili yapay zekâ: ${engineName(sk.data.sef.motor) || "yok"}.`));
      box.append(html("p", "", sk.data.sef.oto ? "Ekipleri kendisi başlatır (sınırlı, açık)." : "Ekipleri sen onaylayınca başlatır."));
      box.append(html("p", "", sk.data.sef.bekleyen ? `${sk.data.sef.bekleyen} iş onay bekliyor.` : "Bekleyen iş yok."));
      box.append(html("p", "", sk.data.sef.nobet
        ? `Odalarda iş hatayla bitince ya da bir üye takılınca bakar (bugün ${sk.data.sef.nobet_n}/${sk.data.sef.nobet_sinir} çağrı).`
        : "Odalarda hata çıkınca yalnız kısa not yazar (çağrı harcamaz)."));
      return box;
    }
    if (item.tur === "proje") {
      const project = item.proje;
      const box = card("SEÇİLEN PROJE", project.ad);
      box.append(html("p", "", `${project.odalar.length} oda`));
      if (project.yol) box.append(html("p", "", `Yol: ${project.yol}`));
      box.append(html("p", "", project.bekleyen ? `${project.bekleyen} iş onay bekliyor.` : "Bekleyen iş yok."));
      const room = project.ana_oda || (project.odalar[0] && project.odalar[0].id);
      if (room) {
        const open = html("button", "ghost-button small", "Projeye git");
        open.type = "button";
        open.addEventListener("click", () => go(project.id, room));
        box.append(open);
      }
      return box;
    }
    const room = item.oda;
    if (item.tur === "oda") {
      const box = card("SEÇİLEN ODA", room.ad);
      box.append(html("p", "", `${item.proje.ad} · ${room.cozuldu ? "çözüldü" : "açık"}`));
      box.append(html("p", "", `Çalışma şekli: ${room.duzen.calisma_ad}${room.duzen.harita ? " (haritayla çizilmiş)" : ""}`));
      const names = room.duzen.taslar.map((id) => (sk.data.taslar.find((t) => t.id === id) || {}).ad).filter(Boolean);
      box.append(html("p", "", names.length ? `Yapı taşları: ${names.join(", ")}` : "Yapı taşı yok: tek kişi ya da herkes kapalı."));
      const list = html("ul", "sirket-people");
      for (const person of room.kisiler) {
        const row = html("li", person.acik ? "" : "kapali");
        const who = person.ad === engineName(person.motor) ? person.ad : `${person.ad} · ${engineName(person.motor)}`;
        row.append(html("span", `dot motor-${person.motor}`, (person.ad[0] || "?").toUpperCase()), html("span", "", `${who}${person.son ? " · en sonda" : ""}${person.acik ? "" : " · kapalı"}`));
        list.append(row);
      }
      box.append(list);
      const open = html("button", "ghost-button small", "Odaya git");
      open.type = "button";
      open.addEventListener("click", () => go(item.proje.id, room.id));
      box.append(open);
      return box;
    }
    const person = item.kisi;
    const box = card("SEÇİLEN KİŞİ", person.ad);
    box.append(html("p", "", `${engineName(person.motor)} · ${person.acik ? "açık" : "kapalı"}${person.son ? " · en sonda konuşur" : ""}`));
    box.append(html("p", "", `${item.proje.ad} › ${room.ad}`));
    return box;
  }

  function renderSide() {
    ui.side.replaceChildren();
    const data = sk.data;
    if (!data) return;
    const sum = data.ozet;
    const head = card("ŞİRKET", `${sum.proje} proje · ${sum.oda} oda`);
    head.append(html("p", "", `${sum.kisi} kişilik kadro · ${sum.bekleyen ? `${sum.bekleyen} iş onay bekliyor` : "bekleyen iş yok"}`));
    ui.side.append(head);
    const detail = sk.sel ? detailCard(sk.sel) : null;
    if (detail) ui.side.append(detail);
    const blocks = card("YAPI TAŞLARI", `${sum.kullanilan.length}/${data.taslar.length} yapı taşı kullanımda`);
    blocks.append(html("p", "field-hint", "Odalar bu taşları birleştirir. Ücretsiz hazır şekillerle yenisini haritada önizlersin; çağrı artmaz."));
    const list = html("ul", "sirket-blocks");
    for (const block of data.taslar) {
      const count = roomsUsing(block.id);
      const row = html("li", count ? "on" : "off");
      row.append(html("b", "", block.ad), html("small", "", count ? `${count} odada · ${block.aciklama}` : `Henüz yok · ${block.aciklama}`));
      const idle = sum.kullanilmayan.find((item) => item.id === block.id);
      if (idle) row.append(html("small", "dene", idle.dene));
      list.append(row);
    }
    blocks.append(list);
    if (sum.kullanilmayan.length) {
      const map = html("button", "ghost-button small", "Haritayı aç");
      map.type = "button";
      map.addEventListener("click", () => {
        closeSirket();
        document.querySelector("#mapButton").click();
      });
      blocks.append(map);
    }
    ui.side.append(blocks);
  }

  function select(key) {
    for (const node of sk.nodes.values()) node.classList.remove("sel");
    sk.sel = sk.sel === key ? "" : key;
    if (sk.sel && sk.nodes.has(sk.sel)) sk.nodes.get(sk.sel).classList.add("sel");
    renderSide();
  }

  // ---- veri ve açma/kapama -------------------------------------------------------------------------
  async function load(full) {
    try {
      const response = await fetch(full ? "/api/sirket" : "/api/sirket?canli=1");
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      sk.live = data.canli;
      if (full) sk.sayac = data.sayac || null;
      renderCounters();
      if (full) {
        const sig = JSON.stringify({ ...data, canli: null, sayac: null }); // sayaçlar değişince çizim yenilenmez
        if (sig !== sk.sig || !sk.data) {
          sk.sig = sig;
          sk.data = data;
          draw();
          return;
        }
      }
      applyLive();
    } catch {
      ui.live.classList.remove("run", "asks");
      ui.live.replaceChildren(html("span", "sirket-pulse"), html("span", "sirket-live-text", "Şirket verisi okunamadı."));
    }
  }

  function startPolling() {
    window.clearInterval(sk.timer);
    sk.tick = 0;
    sk.timer = window.setInterval(() => {
      if (document.hidden) return; // sekme gizliyken sormaz
      sk.tick += 1;
      load(sk.tick % FULL_EVERY === 0);
    }, POLL_MS);
  }

  function openSirket() {
    sk.open = true;
    sk.recenter = true;
    ui.backdrop.hidden = false;
    ui.panel.classList.add("open");
    ui.panel.setAttribute("aria-hidden", "false");
    load(true);
    startPolling();
  }

  function closeSirket() {
    sk.open = false;
    window.clearInterval(sk.timer);
    sk.timer = 0;
    ui.panel.classList.remove("open");
    ui.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      if (!sk.open) ui.backdrop.hidden = true;
    }, 180);
  }

  let resizing = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizing);
    resizing = window.setTimeout(() => {
      if (sk.open && sk.data) draw();
    }, 200);
  });

  ui.ringView.addEventListener("click", () => setView("cember"));
  ui.treeView.addEventListener("click", () => setView("agac"));
  renderViewSwitch();
  renderCounters();
  ui.button.addEventListener("click", openSirket);
  ui.close.addEventListener("click", closeSirket);
  ui.backdrop.addEventListener("click", closeSirket);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && sk.open) closeSirket();
  });
})();
