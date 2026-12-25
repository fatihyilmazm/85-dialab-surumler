// 85 Dialab: node haritası (Make gibi kutular ve oklar), verimlilik kartları, geri oynatma.
// app.js'ten sonra yüklenir; onun api(), ui, topicsState, projectState, loadAll() ve makeDot()
// tanımlarını kullanır. Katı CSP: satır içi stil yok, SVG öğeleri createElementNS ile kurulur.

const SVG_NS = "http://www.w3.org/2000/svg";
const MOD = "@mod";
const RAPOR = "@rapor";
const NOTLAR = "@not";
const TASIR_AD = { tum: "tam metin, öncekilerle", tek: "yalnız kendi metni", kararlar: "yalnız kararları" };
const COLORS = { gpt: "#73d9a0", claude: "#e19b6b", gemini: "#86aef2", yerel: "#b79cf0", gemini_api: "#6fc7d6", groq: "#e6c35c", deepseek: "#e58fb0", fatih: "#e6d6a7", oda: "#8f9b92" };

const mapUi = {
  button: document.querySelector("#mapButton"),
  panel: document.querySelector("#mapPanel"),
  backdrop: document.querySelector("#mapBackdrop"),
  close: document.querySelector("#closeMap"),
  title: document.querySelector("#mapTitle"),
  tabProject: document.querySelector("#mapTabProject"),
  tabRoom: document.querySelector("#mapTabRoom"),
  roomPick: document.querySelector("#mapRoomPick"),
  hint: document.querySelector("#mapHint"),
  canvas: document.querySelector("#mapCanvas"),
  side: document.querySelector("#mapSide"),
  save: document.querySelector("#mapSave"),
  tidy: document.querySelector("#mapTidy"),
  reset: document.querySelector("#mapReset"),
  status: document.querySelector("#mapStatus"),
  ask: document.querySelector("#mapAsk"),
  askText: document.querySelector("#mapAskText"),
  askAi: document.querySelector("#mapAskAi"),
  askFree: document.querySelector("#mapAskFree"),
  options: document.querySelector("#mapOptions"),
};

const map = {
  view: "oda", // "oda" (kişiler) ya da "proje" (odalar)
  data: null, // sunucudan gelen harita
  nodes: [], // {id, label, sub, color, kind, x, y}
  edges: [], // oda: {a, b, sozcuk, tasir?, bakar?, onay?} · proje: {a, b, tur, agac}
  selected: null, // {type: "node"|"edge", id|index}
  dirty: false,
  drag: null,
  svg: null,
  pending: null, // önizlenen seçenekteki kişi değişikliği: {yeni: [kişi], cikar: [ad]}
  options: [], // "ne istiyorsun" kutusunun seçenekleri
};

function svgEl(name, attrs = {}, parent = null) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  if (parent) parent.append(node);
  return node;
}

function mapStatus(text, isError = false) {
  mapUi.status.classList.toggle("error", isError);
  mapUi.status.textContent = text;
}

function setDirty(value) {
  map.dirty = value;
  mapUi.save.disabled = !value;
}

// ---- yerleşim: soldan sağa katmanlar (sıra), aynı katman alt alta (yan yana = bağımsız) ----------
function layers(nodeIds, edges, start) {
  const incoming = new Map(nodeIds.map((id) => [id, []]));
  for (const edge of edges) if (incoming.has(edge.b) && edge.a !== edge.b) incoming.get(edge.b).push(edge.a);
  const depth = new Map();
  const visiting = new Set();
  const walk = (id) => {
    if (depth.has(id)) return depth.get(id);
    if (id === start) return 0;
    if (visiting.has(id)) return 1; // döngü olmamalı; olursa da çizim kilitlenmesin
    visiting.add(id);
    const parents = incoming.get(id) || [];
    const value = parents.length ? 1 + Math.max(...parents.map(walk)) : 1;
    visiting.delete(id);
    depth.set(id, value);
    return value;
  };
  for (const id of nodeIds) walk(id);
  depth.set(start, 0);
  return depth;
}

function autoLayout() {
  const ids = map.nodes.map((n) => n.id);
  const start = map.view === "oda" ? MOD : "@sen";
  // Projede yerleşim yalnız görev ağacına göre (üst oda solda, alt odaları sağında alt alta).
  const depth = layers(ids, map.view === "proje" ? map.edges.filter((e) => e.agac) : map.edges, start);
  const columns = new Map();
  for (const node of map.nodes) {
    let d = depth.has(node.id) ? depth.get(node.id) : 1;
    if (node.id === RAPOR || node.id === NOTLAR) d = Math.max(...[...depth.values()], 1) + (map.view === "oda" ? 0 : 1);
    if (!columns.has(d)) columns.set(d, []);
    columns.get(d).push(node);
  }
  const maxD = Math.max(...columns.keys());
  if (map.view === "oda") {
    // @rapor ve Notlar en sağda kendi sütununda
    const sink = (n) => n.id === RAPOR || n.id === NOTLAR;
    const last = columns.get(maxD) || [];
    if (last.some((n) => !sink(n)) && last.some(sink)) {
      columns.set(maxD, last.filter((n) => !sink(n)));
      columns.set(maxD + 1, last.filter(sink));
    }
  }
  // Sütunlar kutuya sığsın (çok sütunlu odada yana kaydırmak gerekmesin).
  const room = (mapUi.canvas.clientWidth || 900) - 140;
  const gap = map.view === "oda" ? Math.max(120, Math.min(170, room / Math.max(maxD + 0.5, 1))) : 170;
  for (const [d, list] of columns) {
    list.forEach((node, index) => {
      node.x = 70 + d * gap;
      node.y = 70 + (index - (list.length - 1) / 2) * 110 + Math.max(...[...columns.values()].map((c) => c.length - 1)) * 55;
    });
  }
}

// ---- veri -> kutular ve oklar -----------------------------------------------------------------
// Okun ayarları yalnız varsayılandan farklıysa taşınır (sunucu da öyle kaydeder).
function roomEdge(e) {
  const edge = { a: e.a, b: e.b, sozcuk: e.sozcuk || "" };
  if (e.tasir === "tek" || e.tasir === "kararlar") edge.tasir = e.tasir;
  if (e.bakar === "cikti" && e.a !== MOD) edge.bakar = "cikti";
  if (e.onay === true && e.b !== RAPOR && e.b !== NOTLAR) edge.onay = true;
  return edge;
}

// Kişi yalnız koşullu oklarla mı bağlı (çıktıda sözcük ya da onay)? O zaman konuşması kesin değil.
function conditional(nodeId) {
  const incoming = map.edges.filter((e) => e.b === nodeId);
  return incoming.length > 0 && incoming.every((e) => e.onay || (e.bakar === "cikti" && e.sozcuk));
}

function buildRoomGraph(data) {
  const room = data.oda;
  map.nodes = [{ id: MOD, label: "Moderatör", sub: ENGINE_NAMES[room.moderator.motor] || "", color: COLORS[room.moderator.motor], kind: "mod" }];
  for (const person of room.kisiler) {
    map.nodes.push({
      id: person.ad,
      label: person.ad,
      sub: `${ENGINE_NAMES[person.motor] || person.motor}${person.son ? " · toparlar" : ""}`,
      color: COLORS[person.motor],
      kind: "kisi",
      tetik: person.tetik,
      rol: person.rol,
    });
  }
  map.nodes.push({ id: RAPOR, label: "↑ Rapor", sub: "üst odaya", color: COLORS.oda, kind: "rapor" });
  map.nodes.push({ id: NOTLAR, label: "📝 Notlar", sub: "konunun notları", color: COLORS.fatih, kind: "not" });
  map.edges = room.baglar.map(roomEdge);
  const saved = room.konum || {};
  // Notlar kutusu sonradan geldi: eski kayıtlı yerleşim bozulmasın, kutu raporun altına konur.
  if (map.nodes.every((n) => saved[n.id] || n.id === NOTLAR)) {
    for (const node of map.nodes) if (saved[node.id]) [node.x, node.y] = saved[node.id];
    const note = nodeById(NOTLAR);
    if (!saved[NOTLAR]) {
      const report = nodeById(RAPOR);
      [note.x, note.y] = [report.x, report.y + 110];
    }
  } else autoLayout();
}

function buildProjectGraph(data) {
  const project = data.proje;
  map.nodes = [{ id: "@sen", label: "Sen", sub: "", color: COLORS.fatih, kind: "sen" }];
  for (const room of project.odalar) {
    map.nodes.push({ id: room.id, label: room.ad, sub: room.id === project.ana_oda ? "ana oda" : "", color: room.id === project.ana_oda ? COLORS.claude : COLORS.oda, kind: "oda" });
  }
  map.edges = [{ a: "@sen", b: project.ana_oda, agac: true }];
  for (const room of project.odalar) {
    if (room.ust) map.edges.push({ a: room.ust, b: room.id, agac: true });
  }
  for (const side of project.yanlar) map.edges.push({ a: side.a, b: side.b, tur: side.tur, agac: false });
  const saved = project.konum || {};
  if (map.nodes.every((n) => saved[n.id])) {
    for (const node of map.nodes) [node.x, node.y] = saved[node.id];
  } else autoLayout();
}

// ---- matematik: kim konuşur, kaç çağrı ----------------------------------------------------------
function reachable() {
  const next = new Map();
  for (const edge of map.edges) {
    if (!next.has(edge.a)) next.set(edge.a, []);
    next.get(edge.a).push(edge.b);
  }
  const seen = new Set();
  const stack = [map.view === "oda" ? MOD : "@sen"];
  while (stack.length) {
    for (const id of next.get(stack.pop()) || []) {
      if (!seen.has(id)) {
        seen.add(id);
        stack.push(id);
      }
    }
  }
  return seen;
}

function hasCycle(edges) {
  const next = new Map();
  for (const edge of edges) {
    if (!next.has(edge.a)) next.set(edge.a, []);
    next.get(edge.a).push(edge.b);
  }
  const state = new Map();
  const visit = (id) => {
    state.set(id, 1);
    for (const to of next.get(id) || []) {
      if (state.get(to) === 1 || (!state.has(to) && visit(to))) return true;
    }
    state.set(id, 2);
    return false;
  };
  return [...next.keys()].some((id) => !state.has(id) && visit(id));
}

function describeGraph() {
  if (map.view === "proje") {
    const sides = map.edges.filter((e) => !e.agac).length;
    mapUi.hint.textContent = `Sen ana odada moderatörle konuşursun. Düz oklar görev yolu (üst oda → alt oda); kesikli oklar odalar arası sonuç geçişi (${sides} tane). Bir odanın sağındaki noktadan başka bir odaya sürükleyerek sonuç oku çiz. Oka tıklayınca "sorarak" ya da "otomatik" seçersin.`;
    return;
  }
  const reach = reachable();
  const people = map.nodes.filter((n) => n.kind === "kisi");
  const speaking = people.filter((n) => reach.has(n.id) && !n.tetik && !conditional(n.id));
  const maybe = people.filter((n) => reach.has(n.id) && (n.tetik || conditional(n.id)));
  const off = people.filter((n) => !reach.has(n.id));
  let text = `Bir mesaj: moderatör 1 + ${speaking.length} kişi${maybe.length ? ` (+${maybe.length} koşulu tutunca ya da onaylarsan)` : ""}. Aynı sütundakiler aynı anda çalışır.`;
  if (map.edges.some((e) => e.b === NOTLAR)) text += " Kararlar konunun notlarına yazılır.";
  if (off.length) text += ` Bağlı değil, konuşmaz: ${off.map((n) => n.label).join(", ")}.`;
  if (map.data && map.data.oda && map.data.oda.otomatik) text += ` Şu an çalışma şeklinden çiziliyor (${map.data.oda.calisma_ad.toLocaleLowerCase(DIL.kisa())}); bir oku değiştirip kaydedersen bu harita geçerli olur.`;
  text += " Kutunun sağındaki noktadan sürükleyip başka kutuya bırakarak ok çiz; oka ya da kutuya tıklayınca ayrıntısı sağda açılır.";
  mapUi.hint.textContent = text;
}

// ---- çizim -------------------------------------------------------------------------------------
function nodeById(id) {
  return map.nodes.find((n) => n.id === id);
}

function radius(node) {
  return node.kind === "oda" ? 0 : node.kind === "rapor" || node.kind === "not" || node.kind === "sen" ? 30 : 38;
}

function edgeCurve(a, b) {
  // Kübik eğri: [başlangıç, kontrol 1, kontrol 2, bitiş].
  const half = (n) => (n.kind === "oda" ? 62 : radius(n));
  const ax = a.x + half(a);
  if (b.x - a.x < 40) {
    // Aynı sütunda (ör. kardeş odalar arası sonuç oku): sağdan dışarı çıkıp öbürüne sağdan girer.
    const bx = b.x + half(b) + 6;
    const out = Math.max(ax, bx) + 46 + Math.abs(b.y - a.y) / 6;
    return [[ax, a.y], [out, a.y], [out, b.y], [bx, b.y]];
  }
  const bx = b.x - half(b) - 6;
  if (Math.abs(a.y - b.y) < 12 && bx - ax > 200) {
    // Aynı satırda aradakileri atlayan ok: üstten kavis çizer, düz çizgilerle karışmaz.
    const lift = Math.min(95, 35 + (bx - ax) / 6);
    return [[ax, a.y], [ax + 50, a.y - lift], [bx - 50, b.y - lift], [bx, b.y]];
  }
  const mid = Math.max(40, Math.abs(bx - ax) / 2);
  return [[ax, a.y], [ax + mid, a.y], [bx - mid, b.y], [bx, b.y]];
}

function edgePath(curve) {
  return `M ${curve[0].join(" ")} C ${curve.slice(1).map((p) => p.join(" ")).join(", ")}`;
}

function curveMiddle(curve) {
  const at = (i) => (curve[0][i] + 3 * curve[1][i] + 3 * curve[2][i] + curve[3][i]) / 8;
  return [at(0), at(1)];
}

function wrapLabel(text, parent, x, y, color, size = 11) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > 11 && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  const shown = lines.slice(0, 3);
  shown.forEach((value, index) => {
    const t = svgEl("text", { x, y: y + (index - (shown.length - 1) / 2) * (size + 2) + 4, "text-anchor": "middle", fill: color, "font-size": size, "font-weight": 650 }, parent);
    t.textContent = value;
  });
}

// Okun üstündeki küçük işaretler: [simge, açıklama].
function edgeMarks(edge) {
  if (edge.tur) return [[edge.tur === "otomatik" ? "⏵" : "?", edge.tur === "otomatik" ? "Sonuç kendiliğinden geçer" : "Sonuç geçmeden önce sorulur"]];
  const from = nodeById(edge.a);
  const marks = [];
  if (edge.sozcuk) {
    marks.push(["⧩", edge.bakar === "cikti" ? `Yalnız ${from ? from.label : edge.a} şu sözcükleri yazınca: ${edge.sozcuk}` : `Yalnız mesajında şu sözcükler geçince: ${edge.sozcuk}`]);
  }
  if (edge.onay) marks.push(["✋", "Geçmeden önce sana sorulur"]);
  if (edge.b === NOTLAR) {
    if (edge.tasir === "tek") marks.push(["¹", "Metnin tamamı notlara yazılır"]);
  } else if (edge.tasir === "kararlar") marks.push(["≡", "Yalnız kararları gider"]);
  else if (edge.tasir === "tek") marks.push(["¹", "Yalnız kendi metni gider (öncekiler gitmez)"]);
  return marks;
}

function drawMap() {
  mapUi.canvas.replaceChildren();
  const xs = map.nodes.map((n) => n.x);
  const ys = map.nodes.map((n) => n.y);
  const width = Math.max(760, Math.max(...xs) + 190);
  const height = Math.max(460, Math.max(...ys) + 90);
  const svg = svgEl("svg", { viewBox: `0 0 ${width} ${height}`, width, height, class: "map-svg", role: "img", "aria-label": "Harita" });
  map.svg = svg;
  const defs = svgEl("defs", {}, svg);
  const marker = svgEl("marker", { id: "ok", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, defs);
  svgEl("path", { d: "M0,0L10,5L0,10z", fill: "#7d887f" }, marker);
  const pattern = svgEl("pattern", { id: "nokta", width: 20, height: 20, patternUnits: "userSpaceOnUse" }, defs);
  svgEl("circle", { cx: 1, cy: 1, r: 1, fill: "#262c27" }, pattern);
  svgEl("rect", { width, height, fill: "url(#nokta)" }, svg);
  const reach = map.view === "oda" ? reachable() : null;

  map.edges.forEach((edge, index) => {
    const a = nodeById(edge.a);
    const b = nodeById(edge.b);
    if (!a || !b) return;
    const selected = map.selected && map.selected.type === "edge" && map.selected.index === index;
    const group = svgEl("g", { class: "map-edge" + (selected ? " selected" : "") + (edge.agac ? " tree" : map.view === "proje" ? " side" : "") }, svg);
    const curve = edgeCurve(a, b);
    const d = edgePath(curve);
    svgEl("path", { d, class: "edge-hit" }, group);
    svgEl("path", { d, class: "edge-line", "marker-end": "url(#ok)" }, group);
    const [mx, my] = curveMiddle(curve);
    const marks = edgeMarks(edge);
    if (marks.length) {
      const badge = svgEl("g", { transform: `translate(${mx},${my})` }, group);
      const width = 10 + marks.length * 12;
      svgEl("rect", { x: -width / 2, y: -10, width, height: 20, rx: 10, class: "edge-badge" }, badge);
      const t = svgEl("text", { y: 4, "text-anchor": "middle", class: "edge-badge-text" }, badge);
      t.textContent = marks.map((m) => m[0]).join("");
      const tip = svgEl("title", {}, badge);
      tip.textContent = marks.map((m) => m[1]).join(" · ");
    }
    group.addEventListener("click", (event) => {
      event.stopPropagation();
      map.selected = { type: "edge", index };
      drawMap();
      renderSide();
    });
  });

  for (const node of map.nodes) {
    const off = reach && node.kind === "kisi" && !reach.has(node.id);
    const selected = map.selected && map.selected.type === "node" && map.selected.id === node.id;
    const group = svgEl("g", { class: `map-node ${node.kind}` + (off ? " off" : "") + (selected ? " selected" : ""), transform: `translate(${node.x},${node.y})` }, svg);
    if (node.kind === "oda") {
      svgEl("rect", { x: -62, y: -26, width: 124, height: 52, rx: 26, class: "node-shape", stroke: node.color }, group);
    } else {
      svgEl("circle", { r: radius(node), class: "node-shape", stroke: node.color }, group);
    }
    const inside = node.kind === "oda";
    wrapLabel(node.label, group, 0, inside && node.sub ? -5 : 0, "#f2f3ed", inside ? 11.5 : 10.5);
    if (node.sub) {
      const sub = svgEl("text", { y: inside ? 17 : radius(node) + 14, "text-anchor": "middle", class: "node-sub" }, group);
      sub.textContent = node.sub;
    }
    if (node.tetik) {
      const funnel = svgEl("text", { x: radius(node) - 8, y: -radius(node) + 10, class: "node-funnel" }, group);
      funnel.textContent = "⧩";
      const tip = svgEl("title", {}, funnel);
      tip.textContent = `Yalnız konusu geçince: ${node.tetik}`;
    }
    const canStart = node.kind !== "rapor" && node.kind !== "not" && !(map.view === "proje" && node.kind === "sen");
    if (canStart) {
      const port = svgEl("circle", { cx: node.kind === "oda" ? 62 : radius(node), cy: 0, r: 6, class: "node-port" }, group);
      port.addEventListener("pointerdown", (event) => startConnect(event, node));
    }
    group.addEventListener("pointerdown", (event) => startDrag(event, node));
    group.addEventListener("click", (event) => {
      event.stopPropagation();
      map.selected = { type: "node", id: node.id };
      drawMap();
      renderSide();
    });
    group.addEventListener("dblclick", () => {
      if (node.kind === "oda") openRoomMap(node.id);
    });
  }
  svg.addEventListener("click", () => {
    map.selected = null;
    drawMap();
    renderSide();
  });
  mapUi.canvas.append(svg);
  describeGraph();
}

function svgPoint(event) {
  const box = map.svg.getBoundingClientRect();
  const view = map.svg.viewBox.baseVal;
  return { x: ((event.clientX - box.left) / box.width) * view.width, y: ((event.clientY - box.top) / box.height) * view.height };
}

function startDrag(event, node) {
  if (event.button !== 0 || event.target.classList.contains("node-port")) return;
  const start = svgPoint(event);
  map.drag = { node, dx: node.x - start.x, dy: node.y - start.y, moved: false };
  const move = (e) => {
    const p = svgPoint(e);
    map.drag.node.x = Math.max(40, Math.round(p.x + map.drag.dx));
    map.drag.node.y = Math.max(40, Math.round(p.y + map.drag.dy));
    map.drag.moved = true;
    drawMap();
  };
  const up = () => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    if (map.drag && map.drag.moved) setDirty(true);
    map.drag = null;
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
}

function startConnect(event, from) {
  event.stopPropagation();
  event.preventDefault();
  const line = svgEl("path", { class: "edge-draft" }, map.svg);
  const move = (e) => {
    const p = svgPoint(e);
    const ax = from.x + (from.kind === "oda" ? 62 : radius(from));
    line.setAttribute("d", `M ${ax} ${from.y} L ${p.x} ${p.y}`);
  };
  const up = (e) => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
    line.remove();
    const p = svgPoint(e);
    const target = map.nodes.find((n) => Math.hypot(n.x - p.x, n.y - p.y) < (n.kind === "oda" ? 62 : radius(n) + 6));
    if (target) addEdge(from, target);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
}

function addEdge(from, to) {
  if (from.id === to.id) return;
  if (map.view === "oda") {
    if (to.id === MOD || from.id === RAPOR || from.id === NOTLAR) return mapStatus("Moderatöre ok gelmez; rapordan ve notlardan ok çıkmaz.", true);
    if (map.edges.some((e) => e.a === from.id && e.b === to.id)) return;
    const draft = [...map.edges, { a: from.id, b: to.id, sozcuk: "" }];
    if (hasCycle(draft)) return mapStatus("Bu ok döngü yapar: iş hiç bitmezdi. Çizilmedi.", true);
    map.edges = draft;
  } else {
    if (from.kind !== "oda" || to.kind !== "oda") return;
    if (to.id === projectState.ana_oda) return mapStatus("Ana odaya sonuç oku çizilmez; alt odaların raporu zaten yukarı çıkar.", true);
    if (map.edges.some((e) => e.a === from.id && e.b === to.id)) return;
    const sides = map.edges.filter((e) => !e.agac);
    if (hasCycle([...sides, { a: from.id, b: to.id }])) return mapStatus("Bu ok döngü yapar: sonuç başladığı odaya dönerdi. Çizilmedi.", true);
    map.edges.push({ a: from.id, b: to.id, tur: "sorarak", agac: false });
  }
  map.selected = { type: "edge", index: map.edges.length - 1 };
  setDirty(true);
  mapStatus("");
  drawMap();
  renderSide();
}

// ---- sağdaki ayrıntı ---------------------------------------------------------------------------
function sideSelect(label, choices, value, onChange) {
  const field = document.createElement("label");
  field.className = "field";
  const span = document.createElement("span");
  span.textContent = label;
  const select = document.createElement("select");
  for (const [optionValue, optionLabel] of choices) {
    const option = document.createElement("option");
    option.value = optionValue;
    option.textContent = optionLabel;
    select.append(option);
  }
  select.value = value;
  select.addEventListener("change", () => {
    onChange(select.value);
    setDirty(true);
    drawMap();
    renderSide();
  });
  field.append(span, select);
  mapUi.side.append(field);
}

// Oda haritasında okun ayarları: ne taşır, sözcük nerede aranır, geçmeden önce sorulsun mu.
function renderEdgeSettings(edge, a, b) {
  const fromName = a ? a.label : edge.a;
  const toName = b ? b.label : edge.b;
  if (edge.b === NOTLAR) {
    sideSelect("Notlara ne yazılsın", [["", "Kararları (kısa)"], ["tek", "Metnin tamamı (en çok 1500 harf)"]], edge.tasir === "tek" ? "tek" : "", (v) => {
      if (v) edge.tasir = v;
      else delete edge.tasir;
    });
  } else if (edge.b !== RAPOR && edge.a !== MOD) {
    sideSelect(
      "Oktan ne gitsin",
      [["tum", "Metni ve onun gördükleri"], ["tek", "Yalnız metni (öncekiler gitmez)"], ["kararlar", "Yalnız kararları (kısa)"]],
      edge.tasir || "tum",
      (v) => {
        if (v === "tum") delete edge.tasir;
        else edge.tasir = v;
      }
    );
  }
  const field = document.createElement("label");
  field.className = "field";
  const span = document.createElement("span");
  span.textContent = "Filtre: yalnız şu sözcükler geçince açılsın (boş = her zaman)";
  const input = document.createElement("input");
  input.type = "text";
  input.maxLength = 300;
  input.value = edge.sozcuk || "";
  input.placeholder = "ör. bütçe, maliyet, video";
  input.addEventListener("input", () => {
    edge.sozcuk = input.value;
    setDirty(true);
  });
  input.addEventListener("change", () => {
    drawMap();
    renderSide();
  });
  field.append(span, input);
  mapUi.side.append(field);
  if (edge.a !== MOD && edge.sozcuk.trim()) {
    sideSelect("Sözcük nerede aransın", [["mesaj", "Senin mesajında"], ["cikti", `Öncekinin yazdığında (${fromName})`]], edge.bakar === "cikti" ? "cikti" : "mesaj", (v) => {
      if (v === "cikti") edge.bakar = "cikti";
      else delete edge.bakar;
    });
    if (edge.bakar === "cikti") mapUi.side.append(sideRow("Anlamı", `${fromName} bu sözcüklerden birini yazmazsa ${toName} konuşmaz; çağrı harcanmaz.`));
  }
  if (edge.b !== RAPOR && edge.b !== NOTLAR) {
    const label = document.createElement("label");
    label.className = "check-line";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = Boolean(edge.onay);
    box.addEventListener("change", () => {
      if (box.checked) edge.onay = true;
      else delete edge.onay;
      setDirty(true);
      drawMap();
    });
    label.append(box, document.createTextNode(` ${toName} çalışmadan önce bana sor (onay)`));
    mapUi.side.append(label);
  }
}

function sideRow(label, value) {
  const row = document.createElement("p");
  row.className = "field-hint";
  const b = document.createElement("b");
  b.textContent = `${label}: `;
  row.append(b, document.createTextNode(value));
  return row;
}

function sideButton(text, onClick, primary = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = primary ? "update-now" : "ghost-button small";
  button.textContent = text;
  button.addEventListener("click", onClick);
  return button;
}

function renderSide() {
  mapUi.side.replaceChildren();
  const sel = map.selected;
  const head = document.createElement("p");
  head.className = "eyebrow";
  if (!sel) {
    head.textContent = "AYRINTI";
    mapUi.side.append(head, sideRow("Seç", "Bir kutuya ya da oka tıkla."));
    if (map.view === "proje") mapUi.side.append(sideRow("İpucu", "Bir odaya çift tıklarsan içindeki kişilerin haritası açılır. Kişileri yazarak düzenlemek için \"Oda: kişiler\" sekmesine geç."));
    return;
  }
  if (sel.type === "edge") {
    const edge = map.edges[sel.index];
    if (!edge) return;
    const a = nodeById(edge.a);
    const b = nodeById(edge.b);
    head.textContent = edge.agac ? "GÖREV OKU" : "OK";
    mapUi.side.append(head, sideRow("Yön", `${a ? a.label : edge.a} → ${b ? b.label : edge.b}`));
    if (edge.agac) {
      mapUi.side.append(sideRow("Anlamı", "Üst oda bu odaya görev verebilir; sonuç kendiliğinden yukarı çıkar. Değiştirmek için alt odaya tıkla, üst odasını seç."));
      return;
    }
    if (map.view === "oda") {
      renderEdgeSettings(edge, a, b);
    } else {
      const select = document.createElement("select");
      for (const [value, label] of [["sorarak", "Sorarak: geçmeden önce bana sor"], ["otomatik", "Otomatik: kendiliğinden geçsin"]]) {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = label;
        select.append(option);
      }
      select.value = edge.tur || "sorarak";
      select.addEventListener("change", () => {
        edge.tur = select.value;
        setDirty(true);
        drawMap();
      });
      mapUi.side.append(sideRow("Anlamı", `${a ? a.label : ""} bitince sonucu ${b ? b.label : ""} odasına görev olur.`), select);
    }
    mapUi.side.append(
      sideButton("Oku sil", () => {
        map.edges.splice(sel.index, 1);
        map.selected = null;
        setDirty(true);
        drawMap();
        renderSide();
      })
    );
    return;
  }
  const node = nodeById(sel.id);
  if (!node) return;
  head.textContent = { oda: "ODA", mod: "MODERATÖR", rapor: "RAPOR", not: "NOTLAR", sen: "SEN" }[node.kind] || "KİŞİ";
  mapUi.side.append(head);
  const title = document.createElement("h3");
  title.textContent = node.label;
  mapUi.side.append(title);
  if (node.kind === "mod") {
    mapUi.side.append(sideRow("Görevi", "Mesajı okur, sana yanıt verir, kimin konuşacağını seçer, alt odalara görev verir. Okların dışına çıkamaz."));
  } else if (node.kind === "rapor") {
    mapUi.side.append(sideRow("Görevi", "Buraya ok bağlanan kişinin metni toplantının sonucudur; üst odaya rapor olarak çıkar. Toparlayan, kararları ve kimin ne kattığını da yazar."));
  } else if (node.kind === "not") {
    mapUi.side.append(sideRow("Görevi", "Buraya ok bağlanan kişinin kararları konunun notlarına yazılır. Her oda için tek blok olur, her toplantıda yenilenir. Notlar her çağrıya gider: sonraki toplantılarda bütün odalar görür. Çağrı harcamaz."));
    const ins = map.edges.filter((e) => e.b === NOTLAR).map((e) => (nodeById(e.a) || { label: e.a }).label);
    mapUi.side.append(sideRow("Bağlı", ins.length ? ins.join(", ") : "kimse (notlara bir şey yazılmaz)"));
  } else if (node.kind === "kisi") {
    mapUi.side.append(sideRow("Yapay zekâ", node.sub));
    if (node.tetik) mapUi.side.append(sideRow("Konusu geçince", node.tetik));
    if (node.rol) mapUi.side.append(sideRow("Rolü", node.rol));
    const incoming = map.edges.filter((e) => e.b === node.id);
    const ins = incoming
      .filter((e) => e.a !== MOD)
      .map((e) => `${(nodeById(e.a) || { label: e.a }).label} (${TASIR_AD[e.tasir || "tum"]})`);
    mapUi.side.append(sideRow("Gördüğü", ins.length ? ins.join(", ") : incoming.length ? "yalnız senin mesajın ve oda geçmişi" : "kimse (bağlı değil)"));
    if (incoming.some((e) => e.onay)) mapUi.side.append(sideRow("Onay", "Çalışmadan önce sana sorulur."));
    if (conditional(node.id) && incoming.some((e) => e.bakar === "cikti")) mapUi.side.append(sideRow("Koşul", "Yalnız öncekinin yazdığında oktaki sözcükler geçerse konuşur."));
    mapUi.side.append(sideButton("Kadroda düzenle", () => {
      closeMap();
      openKadro(false);
    }));
  } else if (node.kind === "oda") {
    const room = projectState && projectState.odalar.find((r) => r.id === node.id);
    if (room) {
      mapUi.side.append(sideRow("Moderatör", ENGINE_NAMES[room.moderator.motor] || room.moderator.motor));
      mapUi.side.append(sideRow("Ekip", room.ekip.map((p) => p.ad).join(", ") || "yok"));
      if (room.amac) mapUi.side.append(sideRow("Amaç", room.amac));
    }
    mapUi.side.append(sideButton("İçindeki kişiler →", () => openRoomMap(node.id), true));
    mapUi.side.append(sideButton("Bu odaya git", () => {
      closeMap();
      topicAction({ islem: "sec", konu: topicsState.aktif.konu, oda: node.id });
    }));
    if (projectState && node.id !== projectState.ana_oda) {
      const label = document.createElement("label");
      label.className = "field";
      const span = document.createElement("span");
      span.textContent = "Üst odası";
      const select = document.createElement("select");
      const current = projectState.odalar.find((r) => r.id === node.id);
      for (const room of projectState.odalar) {
        if (room.id === node.id) continue;
        const option = document.createElement("option");
        option.value = room.id;
        option.textContent = room.ad;
        select.append(option);
      }
      select.value = current && current.ust ? current.ust : projectState.ana_oda;
      select.addEventListener("change", async () => {
        try {
          await api("/api/konular", { method: "POST", body: JSON.stringify({ islem: "tasi", konu: topicsState.aktif.konu, oda: node.id, ust: select.value }) });
          await loadAll();
          await openProjectMap();
          mapStatus("Oda taşındı.");
        } catch (error) {
          mapStatus(error.message, true);
        }
      });
      label.append(span, select);
      mapUi.side.append(label);
    }
  }
}

// ---- "ne istiyorsun?" kutusu: yaz ya da prompt yapıştır, seçenekleri önizle --------------------
function optionCost(cost) {
  if (!cost) return "";
  const extra = cost.en_cok > cost.kisi ? ` (konusu geçince en çok ${cost.en_cok})` : "";
  return `Bir mesaj: moderatör 1 + ${cost.kisi} kişi${extra}.`;
}

function renderOptions(active = -1) {
  mapUi.options.replaceChildren();
  map.options.forEach((option, index) => {
    const card = document.createElement("div");
    card.className = "map-option" + (index === active ? " on" : "");
    const title = document.createElement("b");
    title.textContent = `${index + 1}. ${option.ad}`;
    const why = document.createElement("small");
    why.textContent = option.neden;
    const cost = document.createElement("small");
    cost.className = "map-option-cost";
    cost.textContent = optionCost(option.maliyet);
    card.append(title, why, cost);
    const changes = [];
    if (option.yeni.length) changes.push(`Yeni: ${option.yeni.map((m) => `${m.ad} (${ENGINE_NAMES[m.motor] || m.motor})`).join(", ")}`);
    if (option.cikar.length) changes.push(`Çıkar: ${option.cikar.join(", ")}`);
    if (changes.length) {
      const note = document.createElement("small");
      note.textContent = `${changes.join(" · ")}. Kaydedince odaya işlenir.`;
      card.append(note);
    }
    const preview = document.createElement("button");
    preview.type = "button";
    preview.className = index === active ? "update-now" : "ghost-button small";
    preview.textContent = index === active ? "Önizleniyor" : "Önizle";
    preview.addEventListener("click", () => previewOption(index));
    card.append(preview);
    mapUi.options.append(card);
  });
}

function previewOption(index) {
  const option = map.options[index];
  if (map.view !== "oda" || !option || !map.data || !map.data.oda) return; // kişi önizlemesi proje görünümüne karışmaz
  buildRoomGraph(map.data); // kayıtlı hâlden başla
  const out = new Set(option.cikar);
  map.nodes = map.nodes.filter((n) => !out.has(n.id));
  const fresh = option.yeni.map((m) => ({
    id: m.ad,
    label: m.ad,
    sub: `${ENGINE_NAMES[m.motor] || m.motor} · yeni${m.son ? " · toparlar" : ""}`,
    color: COLORS[m.motor],
    kind: "kisi",
    tetik: m.tetik,
    rol: m.rol,
  }));
  map.nodes.splice(map.nodes.findIndex((n) => n.id === RAPOR), 0, ...fresh); // @rapor ve Notlar sonda kalsın
  map.edges = option.baglar.map(roomEdge);
  map.pending = { yeni: option.yeni, cikar: option.cikar };
  map.selected = null;
  autoLayout();
  setDirty(true);
  drawMap();
  renderSide();
  renderOptions(index);
  mapStatus(`Önizleme: ${option.ad}. Beğendiysen Haritayı kaydet; başka bir seçeneği de önizleyebilirsin.`);
}

async function askOptions(ai) {
  if (map.view !== "oda") return; // kutu yalnız "Oda: kişiler" sekmesinde görünür
  const wish = mapUi.askText.value.trim();
  if (ai && !wish) {
    mapStatus("Önce ne istediğini yaz ya da bir prompt yapıştır.", true);
    mapUi.askText.focus();
    return;
  }
  mapUi.askAi.disabled = true;
  mapUi.askFree.disabled = true;
  mapStatus(ai ? "Moderatör seçenekleri düşünüyor… (1 çağrı)" : "");
  try {
    const data = await api("/api/harita", {
      method: "POST",
      body: JSON.stringify({ islem: ai ? "oner" : "sekiller", oda: mapUi.roomPick.value, istek: wish }),
    });
    map.options = data.secenekler || [];
    renderOptions();
    mapStatus(data.not || (map.options.length ? `${map.options.length} seçenek. Birini önizle; kaydetmeden hiçbir şey değişmez.` : "Bu odada seçenek çıkmadı; önce odaya kişi ekle."), Boolean(data.not));
  } catch (error) {
    mapStatus(error.message, true);
  } finally {
    mapUi.askAi.disabled = false;
    mapUi.askFree.disabled = false;
  }
}

mapUi.askAi.addEventListener("click", () => askOptions(true));
mapUi.askFree.addEventListener("click", () => askOptions(false));

// ---- açma, kaydetme ----------------------------------------------------------------------------
function fillRoomPick(data) {
  mapUi.roomPick.replaceChildren();
  const rooms = (data.proje ? data.proje.odalar : (topicsState.konular.find((t) => t.id === topicsState.aktif.konu) || { rooms: [] }).rooms.map((r) => ({ id: r.id, ad: r.name })));
  for (const room of rooms) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.ad;
    mapUi.roomPick.append(option);
  }
  mapUi.roomPick.value = data.secili || topicsState.aktif.oda;
}

function setTab(view) {
  map.view = view;
  mapUi.tabProject.classList.toggle("active", view === "proje");
  mapUi.tabRoom.classList.toggle("active", view === "oda");
  mapUi.roomPick.hidden = view !== "oda";
  mapUi.reset.hidden = view !== "oda";
  mapUi.ask.hidden = view !== "oda";
  mapUi.tabProject.hidden = !(map.data && map.data.proje);
}

async function confirmLeave() {
  return !map.dirty || window.confirm("Kaydedilmemiş değişiklik var. Bırakılsın mı?");
}

async function openRoomMap(roomId) {
  if (!(await confirmLeave())) return;
  try {
    map.data = await api(`/api/harita?oda=${encodeURIComponent(roomId || topicsState.aktif.oda)}`);
  } catch (error) {
    mapStatus(error.message, true);
    return;
  }
  setTab("oda");
  fillRoomPick(map.data);
  if (!map.data.oda) return mapStatus("Bu odanın haritası okunamadı.", true);
  mapUi.title.textContent = `${mapUi.roomPick.selectedOptions[0] ? mapUi.roomPick.selectedOptions[0].textContent : "Oda"}: kim kime bağlı`;
  map.selected = null;
  map.pending = null;
  map.options = [];
  renderOptions();
  setDirty(false);
  buildRoomGraph(map.data);
  drawMap();
  renderSide();
}

async function openProjectMap() {
  if (!(await confirmLeave())) return;
  try {
    map.data = await api(`/api/harita?oda=${encodeURIComponent(topicsState.aktif.oda)}`);
  } catch (error) {
    mapStatus(error.message, true);
    return;
  }
  if (!map.data.proje) return openRoomMap(topicsState.aktif.oda);
  setTab("proje");
  fillRoomPick(map.data);
  mapUi.title.textContent = "Proje: odalar ve görev yolları";
  map.selected = null;
  setDirty(false);
  buildProjectGraph(map.data);
  drawMap();
  renderSide();
}

function positions() {
  return Object.fromEntries(map.nodes.map((n) => [n.id, [n.x, n.y]]));
}

async function saveMap() {
  mapUi.save.disabled = true;
  try {
    if (map.view === "oda") {
      await api("/api/harita", {
        method: "POST",
        body: JSON.stringify({
          islem: "oda_kaydet",
          oda: mapUi.roomPick.value,
          baglar: map.edges.map(roomEdge),
          konum: positions(),
          yeni: map.pending ? map.pending.yeni : [],
          cikar: map.pending ? map.pending.cikar : [],
        }),
      });
      if (map.pending && (map.pending.yeni.length || map.pending.cikar.length)) await loadAll(); // kadro değişti
    } else {
      await api("/api/harita", {
        method: "POST",
        body: JSON.stringify({ islem: "proje_kaydet", yanlar: map.edges.filter((e) => !e.agac).map((e) => ({ a: e.a, b: e.b, tur: e.tur })), konum: positions() }),
      });
    }
    setDirty(false);
    mapStatus("Kaydedildi. Sonraki mesajda bu harita geçerli.");
    if (map.view === "oda") await openRoomMap(mapUi.roomPick.value);
    refreshCost();
  } catch (error) {
    mapStatus(error.message, true);
    mapUi.save.disabled = false;
  }
}

async function resetMap() {
  if (!window.confirm("Bu odanın elle çizilmiş haritası silinsin, çalışma şekli (otomatik) geçerli olsun mu?")) return;
  try {
    await api("/api/harita", { method: "POST", body: JSON.stringify({ islem: "oda_sifirla", oda: mapUi.roomPick.value }) });
    setDirty(false);
    await openRoomMap(mapUi.roomPick.value);
    mapStatus("Otomatiğe dönüldü.");
    refreshCost();
  } catch (error) {
    mapStatus(error.message, true);
  }
}

function openMap() {
  mapUi.backdrop.hidden = false;
  mapUi.panel.classList.add("open");
  mapUi.panel.setAttribute("aria-hidden", "false");
  mapStatus("");
  setDirty(false);
  if (projectState) openProjectMap();
  else openRoomMap(topicsState.aktif.oda);
}

async function closeMap() {
  if (!(await confirmLeave())) return;
  setDirty(false);
  mapUi.panel.classList.remove("open");
  mapUi.panel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { mapUi.backdrop.hidden = true; }, 180);
}

mapUi.button.addEventListener("click", openMap);
mapUi.close.addEventListener("click", closeMap);
mapUi.backdrop.addEventListener("click", closeMap);
mapUi.tabProject.addEventListener("click", openProjectMap);
mapUi.tabRoom.addEventListener("click", () => openRoomMap(mapUi.roomPick.value || topicsState.aktif.oda));
mapUi.roomPick.addEventListener("change", () => openRoomMap(mapUi.roomPick.value));
mapUi.save.addEventListener("click", saveMap);
mapUi.reset.addEventListener("click", resetMap);
mapUi.tidy.addEventListener("click", () => {
  autoLayout();
  setDirty(true);
  drawMap();
});

// ---- verimlilik ----------------------------------------------------------------------------------
const verimUi = {
  button: document.querySelector("#verimButton"),
  panel: document.querySelector("#verimPanel"),
  backdrop: document.querySelector("#verimBackdrop"),
  close: document.querySelector("#closeVerim"),
  pick: document.querySelector("#verimPick"),
  body: document.querySelector("#verimBody"),
};
let verimData = { toplantilar: [] };

function percent(value) {
  return value === null || value === undefined ? "—" : `%${Math.round(value * 100)}`;
}

function meter(label, value, title) {
  const box = document.createElement("span");
  box.className = "meter";
  box.title = title;
  const name = document.createElement("small");
  name.textContent = label;
  const bar = document.createElement("span");
  bar.className = "meter-bar";
  const fill = document.createElement("span");
  fill.className = "meter-fill";
  fill.style.width = value === null || value === undefined ? "0%" : `${Math.round(value * 100)}%`;
  bar.append(fill);
  const num = document.createElement("b");
  num.textContent = percent(value);
  box.append(name, bar, num);
  return box;
}

function renderVerim() {
  verimUi.body.replaceChildren();
  const meeting = verimData.toplantilar.find((m) => m.is === verimUi.pick.value);
  if (!meeting) {
    const empty = document.createElement("p");
    empty.className = "field-hint";
    empty.textContent = "Henüz ölçülecek toplantı yok. Bir mesaj gönderip ekip konuşunca burada görünür.";
    verimUi.body.append(empty);
    return;
  }
  for (const room of meeting.odalar_veri) {
    const block = document.createElement("section");
    block.className = "verim-room";
    const head = document.createElement("h3");
    head.textContent = room.ad;
    const facts = document.createElement("p");
    facts.className = "field-hint";
    const parts = [`${room.cagri} çağrı`];
    if (room.karar) parts.push(`${room.karar} karar`, `karar başına ${room.karar_basina} çağrı`);
    if (room.soru) parts.push(`${room.soru} açık soru`);
    if (!room.kapanis) parts.push("toparlayan karar bloğu yazmadı");
    facts.textContent = parts.join(" · ");
    const cards = document.createElement("div");
    cards.className = "verim-cards";
    for (const person of room.kisiler) {
      const card = document.createElement("div");
      card.className = "verim-card";
      const top = document.createElement("div");
      top.className = "verim-top";
      top.append(makeDot(person.motor || "claude", memberInitial({ ad: person.kim })));
      const name = document.createElement("b");
      name.textContent = person.kim;
      const meta = document.createElement("small");
      meta.textContent = `${ENGINE_NAMES[person.motor] || ""}${person.sure ? ` · ${Math.round(person.sure)} sn` : ""} · ${person.kelime} anlamlı sözcük`;
      top.append(name, meta);
      card.append(top);
      card.append(meter("Yeni", person.yeni, "Söylediklerinin ne kadarı bu toplantıda daha önce söylenmemişti."));
      if (person.karara !== null && person.karara !== undefined) card.append(meter("Karara", person.karara, "Söylediklerinin ne kadarı toparlayanın metninde de geçiyor."));
      else {
        const closer = document.createElement("small");
        closer.className = "verim-closer";
        closer.textContent = "Toplantıyı toparladı.";
        card.append(closer);
      }
      if (person.temize !== null && person.temize !== undefined) card.append(meter("Temize", person.temize, "Söylediklerinin ne kadarı kabul ettiğin temiz metinde geçiyor."));
      if (person.katti) {
        const added = document.createElement("p");
        added.className = "verim-katti";
        added.textContent = `Kattığı: ${person.katti}`;
        card.append(added);
      }
      cards.append(card);
    }
    block.append(head, facts, cards);
    verimUi.body.append(block);
  }
}

async function openVerim() {
  verimUi.backdrop.hidden = false;
  verimUi.panel.classList.add("open");
  verimUi.panel.setAttribute("aria-hidden", "false");
  try {
    verimData = await api("/api/verim");
  } catch (error) {
    verimData = { toplantilar: [] };
    verimUi.body.textContent = error.message;
    return;
  }
  verimUi.pick.replaceChildren();
  for (const meeting of [...verimData.toplantilar].reverse()) {
    const option = document.createElement("option");
    option.value = meeting.is;
    option.textContent = `${clock(meeting.bas)} · ${meeting.ilk || "toplantı"} (${meeting.odalar_veri.length} oda)`;
    verimUi.pick.append(option);
  }
  renderVerim();
}

function closeVerim() {
  verimUi.panel.classList.remove("open");
  verimUi.panel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { verimUi.backdrop.hidden = true; }, 180);
}

verimUi.button.addEventListener("click", openVerim);
verimUi.close.addEventListener("click", closeVerim);
verimUi.backdrop.addEventListener("click", closeVerim);
verimUi.pick.addEventListener("change", renderVerim);

// ---- geri oynatma: geçmiş bir toplantının olayları sırayla, hızlandırılmış ------------------------
const replayUi = {
  button: document.querySelector("#replayButton"),
  box: document.querySelector("#replayBox"),
  pick: document.querySelector("#replayPick"),
  play: document.querySelector("#replayPlay"),
  speed: document.querySelector("#replaySpeed"),
  seek: document.querySelector("#replaySeek"),
  info: document.querySelector("#replayInfo"),
  close: document.querySelector("#replayClose"),
};
const replay = { events: [], index: 0, timer: null, playing: false };

function replayShow(count) {
  replay.index = count;
  ui.flowList.replaceChildren(...replay.events.slice(0, count).map(makeFlowRow));
  ui.flowList.scrollTop = ui.flowList.scrollHeight;
  replayUi.seek.value = String(count);
  const at = replay.events[Math.max(count - 1, 0)];
  replayUi.info.textContent = replay.events.length ? `${count}/${replay.events.length}${at ? ` · ${clock(at.z)}` : ""}` : "Olay yok.";
  ui.flowEmpty.hidden = true;
}

function replayStop() {
  clearTimeout(replay.timer);
  replay.playing = false;
  replayUi.play.textContent = "⏵ Oynat";
}

function replayStep() {
  if (replay.index >= replay.events.length) return replayStop();
  replayShow(replay.index + 1);
  const now = replay.events[replay.index - 1];
  const next = replay.events[replay.index];
  const gap = next ? Math.min(Math.max(next.z - now.z, 0.4), 3) : 0;
  replay.timer = window.setTimeout(replayStep, (gap * 1000) / Number(replayUi.speed.value || 1));
}

async function replayLoad() {
  replayStop();
  if (!replayUi.pick.value) return;
  try {
    const data = await api(`/api/akis?is=${encodeURIComponent(replayUi.pick.value)}`);
    replay.events = data.olaylar || [];
  } catch (error) {
    replayUi.info.textContent = error.message;
    return;
  }
  replayUi.seek.max = String(replay.events.length);
  replayShow(0);
}

function replayOpen() {
  replaying = true;
  replayUi.box.hidden = false;
  replayUi.pick.replaceChildren();
  const meetings = [...(flowState.toplantilar || [])].reverse();
  for (const meeting of meetings) {
    const option = document.createElement("option");
    option.value = meeting.is;
    option.textContent = `${clock(meeting.bas)} · ${meeting.ilk || "toplantı"} · ${meeting.olay} olay`;
    replayUi.pick.append(option);
  }
  if (!meetings.length) {
    replayUi.info.textContent = "Geri oynatılacak toplantı yok.";
    return;
  }
  replayLoad();
}

function replayClose() {
  replayStop();
  replaying = false;
  replayUi.box.hidden = true;
  renderFlow(flowState);
}

replayUi.button.addEventListener("click", () => (replayUi.box.hidden ? replayOpen() : replayClose()));
replayUi.close.addEventListener("click", replayClose);
replayUi.pick.addEventListener("change", replayLoad);
replayUi.play.addEventListener("click", () => {
  if (replay.playing) return replayStop();
  if (replay.index >= replay.events.length) replayShow(0);
  replay.playing = true;
  replayUi.play.textContent = "⏸ Durdur";
  replayStep();
});
replayUi.seek.addEventListener("input", () => {
  replayStop();
  replayShow(Number(replayUi.seek.value));
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (mapUi.panel.classList.contains("open")) closeMap();
  if (verimUi.panel.classList.contains("open")) closeVerim();
});
