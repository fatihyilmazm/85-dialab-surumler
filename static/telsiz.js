// 85 Dialab: Telsiz ekranı. Projeler arası telsiz mesajlarının canlı durumu: harita (kim kime yazdı, durum rengi),
// açık mesajlar (kimden kime, durum rengi, geçen süre, hangi basamakta), kimin son izi ne zaman ve tek cümlelik özet.
// Yalnız bakmak içindir: GET /api/telsiz okur, hiçbir şey yazmaz, başlatmaz, onaylamaz ve model çağırmaz.
// Panel açıkken ve sekme görünürken 3 sn'de bir yenilenir. Katı CSP: satır içi stil yok; bütün metin textContent ile yazılır,
// SVG öğeleri createElementNS ile kurulur, görünüm sınıflar ve data-durum ile verilir.
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const ui = {
    button: document.querySelector("#telsizButton"),
    panel: document.querySelector("#telsizPanel"),
    backdrop: document.querySelector("#telsizBackdrop"),
    close: document.querySelector("#closeTelsiz"),
    summary: document.querySelector("#telsizOzet"),
    open: document.querySelector("#telsizSayacAcik"),
    stuck: document.querySelector("#telsizSayacTakili"),
    stuckBox: document.querySelector("#telsizSayacTakiliKutu"),
    mine: document.querySelector("#telsizSayacSenden"),
    mineBox: document.querySelector("#telsizSayacSendenKutu"),
    closed: document.querySelector("#telsizSayacKapanan"),
    todayAlerts: document.querySelector("#telsizBugunUyari"),
    todayRepeat: document.querySelector("#telsizBugunTekrar"),
    todayWatch: document.querySelector("#telsizBugunNobetci"),
    todayFix: document.querySelector("#telsizBugunCozucu"),
    off: document.querySelector("#telsizKapali"),
    list: document.querySelector("#telsizListe"),
    pulse: document.querySelector("#telsizNabiz"),
    done: document.querySelector("#telsizKapanan"),
    mapBox: document.querySelector("#telsizHarita"),
    canvas: document.querySelector("#telsizHaritaTuval"),
    mapBtn: document.querySelector("#telsizHaritaBtn"),
    listBtn: document.querySelector("#telsizListeBtn"),
    filterBar: document.querySelector("#telsizSuzgec"),
    filterName: document.querySelector("#telsizSuzgecAd"),
    filterClear: document.querySelector("#telsizSuzgecKaldir"),
  };
  if (!ui.button || !ui.panel) return;

  const POLL_MS = 3000;
  const VIEW_KEY = "dialab.telsiz.gorunum";
  const state = { open: false, timer: 0, busy: false, data: null, view: "harita", filter: "", mapSig: "" };
  try {
    if (window.localStorage.getItem(VIEW_KEY) === "liste") state.view = "liste";
  } catch {
    // saklama kapalıysa Harita kalır
  }

  // Durum rengi: data-durum özniteliği (bosta, bilgi, ilgileniyor, bekliyor, yanit, tikandi); renkler styles.css'te.
  const LABEL = {
    bosta: "Boşta",
    bilgi: "Bilgi geldi",
    ilgileniyor: "İlgileniyor",
    bekliyor: "Bekliyor",
    yanit: "Yanıt verdi",
    tikandi: "Tıkandı",
  };
  const RANK = { tikandi: 5, bekliyor: 4, ilgileniyor: 3, yanit: 2, bilgi: 1 }; // bir çizgide en kötü durum görünür
  const KIND = { soru: "soru", is: "iş", bilgi: "bilgi", karar: "karar", acil: "acil", yonlendir: "yönlendir" };
  // Basamak: ALDIM gelmeden (yolda, aldim_gecikti, kontrol, teshis, yukselt) ve ALDIM'dan sonra (calisiyor, cevap_gecikti, ...).
  const STEP = {
    yolda: "Yolda",
    aldim_gecikti: "ALDIM gecikti",
    kontrol: "Kontrol zamanı",
    teshis: "Teşhis zamanı",
    yukselt: "Yükseltme zamanı",
    calisiyor: "ALDIM geldi, cevap bekleniyor",
    cevap_gecikti: "Cevap gecikti",
    eski: "Bir günden eski",
  };

  function node(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;
    return item;
  }

  function svg(name, attrs = {}, parent = null) {
    const item = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) item.setAttribute(key, String(value));
    if (parent) parent.append(item);
    return item;
  }

  function chip(durum) {
    const item = node("span", "telsiz-etiket", LABEL[durum] || durum);
    item.dataset.durum = durum;
    return item;
  }

  // Süre: "45 sn", "3 dk 5 sn", "12 dk", "2 sa 10 dk" (metin kalıpları dil sözlüğünde).
  function span(total) {
    const sec = Math.max(0, Math.round(Number(total) || 0));
    if (sec < 60) return `${sec} sn`;
    const min = Math.floor(sec / 60);
    if (min < 10 && sec % 60) return `${min} dk ${sec % 60} sn`;
    if (min < 60) return `${min} dk`;
    const hour = Math.floor(min / 60);
    return `${hour} sa ${min % 60} dk`;
  }

  function messageRow(row) {
    const item = node("li", "telsiz-satir");
    item.dataset.durum = row.renk || "bekliyor";
    const top = node("div", "telsiz-ust");
    top.append(chip(row.renk || "bekliyor"));
    top.append(node("b", "telsiz-yol", `${row.kimden} → ${row.kime}`));
    if (row.acil) top.append(node("span", "telsiz-acil", "Acil"));
    else top.append(node("span", "telsiz-tur", KIND[row.tur] || row.tur));
    const took = row.yanit_sn ?? row.aldim_sn;
    top.append(node("span", "telsiz-sure", row.durum === "kapandi" && took !== null ? span(took) : span(row.gecen)));
    item.append(top);
    if (row.konu) item.append(node("p", "telsiz-konu", row.konu));
    const note = row.durum === "acik" ? STEP[row.basamak] || "" : row.durum === "kapandi" ? "Cevaplandı" : "";
    const detail = [note, row.neden].filter(Boolean);
    if (detail.length) item.append(node("p", "telsiz-not", detail.join(" · ")));
    if (row.nobetci) item.append(watchNote(row.nobetci));
    return item;
  }

  // Nöbetçi'nin kısa notu (üç satır; mesaj gövdesi hiçbir yerde yok). Yalnız gösterir: hiçbir düğme ya da eylem yok.
  function watchNote(watch) {
    const box = node("div", "telsiz-nobetci");
    const head = node("p", "telsiz-not");
    head.append(node("b", "", "Nöbetçi"));
    if (watch.durum === "bekliyor") head.append(node("span", "telsiz-nobetci-not", "Düşünüyor…"));
    if (watch.durum === "hata") head.append(node("span", "telsiz-nobetci-not", watch.neden || "Yorum yazılamadı"));
    if (watch.durum === "tamam" && watch.kaynak === "defter") head.append(node("span", "telsiz-nobetci-not", "Çözüm defterinden"));
    box.append(head);
    if (watch.durum !== "tamam") return box;
    for (const [label, text] of [["Sorun:", watch.sorun], ["Çözüm:", watch.cozum], ["Kim:", watch.kim], ["Eylem:", watch.eylem]]) {
      if (!text) continue;
      const line = node("p", "telsiz-nobetci-satir");
      line.append(node("b", "", label), node("span", "", text));
      box.append(line);
    }
    return box;
  }

  function pulseRow(row) {
    const item = node("li", "telsiz-satir nabiz");
    item.dataset.durum = row.durum;
    const top = node("div", "telsiz-ust");
    top.append(chip(row.durum));
    top.append(node("b", "telsiz-yol", row.ad));
    if (row.insan) top.append(node("span", "telsiz-tur", "kişi"));
    top.append(node("span", "telsiz-sure", row.gecen === null ? "Henüz iz yok" : `${span(row.gecen)} önce`));
    item.append(top);
    if (row.rol) item.append(node("p", "telsiz-not", row.rol));
    if (row.bekleyen) item.append(node("p", "telsiz-not", `${row.bekleyen} mesaj bekliyor`));
    return item;
  }

  function fill(list, rows, build, empty) {
    list.replaceChildren(...(rows.length ? rows.map(build) : [node("li", "telsiz-bos", empty)]));
  }

  // ---- harita: çağrı adları düğüm, aralarındaki mesajlar ok --------------------------------------------
  const MAP_W = 720;
  const MAP_H = 400;
  const NODE_R = 24;

  function graph(data) {
    const rows = Array.isArray(data.mesajlar) ? data.mesajlar : [];
    const pulse = Array.isArray(data.nabiz) ? data.nabiz : [];
    const nodes = new Map();
    const touch = (name) => {
      if (!nodes.has(name)) nodes.set(name, { ad: name, durum: "bosta", rol: "", insan: false, bekleyen: 0, komsu: new Set() });
      return nodes.get(name);
    };
    for (const item of pulse) Object.assign(touch(item.ad), { durum: item.durum, rol: item.rol || "", insan: Boolean(item.insan), bekleyen: item.bekleyen || 0 });
    const edges = new Map();
    for (const row of rows) {
      touch(row.kimden).komsu.add(row.kime);
      touch(row.kime).komsu.add(row.kimden);
      const key = `${row.kimden}>${row.kime}`;
      if (!edges.has(key)) edges.set(key, { a: row.kimden, b: row.kime, sayi: 0, acik: false, renk: "bilgi" });
      const edge = edges.get(key);
      edge.sayi += 1;
      if (row.durum === "acik") edge.acik = true;
      if ((RANK[row.renk] || 0) > (RANK[edge.renk] || 0)) edge.renk = row.renk;
    }
    return { nodes, edges };
  }

  // Yerleşim: en çok kişiyle konuşan ortada (en az üç komşusu varsa), gerisi halkada; yoksa hepsi halkada.
  function place(nodes) {
    const names = [...nodes.keys()].sort();
    const pos = new Map();
    if (!names.length) return pos;
    let center = "";
    let best = 2;
    for (const name of names) {
      const degree = nodes.get(name).komsu.size;
      if (degree > best) {
        best = degree;
        center = name;
      }
    }
    const ring = names.filter((name) => name !== center);
    if (center) pos.set(center, [MAP_W / 2, MAP_H / 2]);
    const rx = MAP_W / 2 - 80;
    const ry = MAP_H / 2 - 56;
    ring.forEach((name, index) => {
      const angle = -Math.PI / 2 + (2 * Math.PI * index) / Math.max(1, ring.length);
      pos.set(name, ring.length === 1 && !center ? [MAP_W / 2, MAP_H / 2] : [MAP_W / 2 + rx * Math.cos(angle), MAP_H / 2 + ry * Math.sin(angle)]);
    });
    return pos;
  }

  function drawEdge(parent, edge, from, to, shift) {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len;
    const uy = dy / len;
    const nx = -uy * shift;
    const ny = ux * shift;
    const start = [from[0] + ux * (NODE_R + 3) + nx, from[1] + uy * (NODE_R + 3) + ny];
    const end = [to[0] - ux * (NODE_R + 5) + nx, to[1] - uy * (NODE_R + 5) + ny];
    const open = edge.acik ? " acik" : "";
    const line = svg("line", { x1: start[0], y1: start[1], x2: end[0], y2: end[1], class: `telsiz-ok${open}` }, parent);
    line.dataset.durum = edge.renk;
    const points = [
      [end[0], end[1]],
      [end[0] - ux * 10 - uy * 5, end[1] - uy * 10 + ux * 5],
      [end[0] - ux * 10 + uy * 5, end[1] - uy * 10 - ux * 5],
    ];
    const tip = svg("polygon", { points: points.map((point) => point.join(",")).join(" "), class: `telsiz-ok-uc${open}` }, parent);
    tip.dataset.durum = edge.renk;
    if (edge.sayi > 1) {
      const label = svg("text", { x: (start[0] + end[0]) / 2 + nx * 1.6, y: (start[1] + end[1]) / 2 + ny * 1.6 - 3, class: "telsiz-ok-sayi", "text-anchor": "middle" }, parent);
      label.textContent = String(edge.sayi);
    }
  }

  function drawMap(data) {
    const { nodes, edges } = graph(data);
    const sig = JSON.stringify([
      [...nodes.values()].map((item) => [item.ad, item.durum, item.insan, item.bekleyen, item.rol]),
      [...edges.values()].map((item) => [item.a, item.b, item.sayi, item.acik, item.renk]),
      state.filter,
    ]);
    if (sig === state.mapSig) return; // değişmediyse yeniden çizme (odak ve seçim bozulmasın)
    state.mapSig = sig;
    if (!nodes.size) {
      ui.canvas.replaceChildren(node("p", "telsiz-bos", "Haritada gösterecek çağrı adı yok."));
      return;
    }
    const pos = place(nodes);
    const root = svg("svg", { viewBox: `0 0 ${MAP_W} ${MAP_H}`, class: "telsiz-svg", role: "group", "aria-label": "Telsiz haritası" });
    const lines = svg("g", {}, root);
    for (const edge of edges.values()) {
      const from = pos.get(edge.a);
      const to = pos.get(edge.b);
      if (!from || !to || edge.a === edge.b) continue;
      drawEdge(lines, edge, from, to, edges.has(`${edge.b}>${edge.a}`) ? 5 : 0);
    }
    for (const item of nodes.values()) {
      const [x, y] = pos.get(item.ad);
      const picked = state.filter === item.ad;
      const group = svg("g", { class: `telsiz-dugum${item.insan ? " insan" : ""}${picked ? " sec" : ""}`, tabindex: 0, role: "button", "aria-label": item.ad, "aria-pressed": picked ? "true" : "false" }, root);
      group.dataset.durum = item.durum;
      const title = svg("title", {}, group);
      title.textContent = item.rol ? `${item.ad}: ${item.rol}` : item.ad;
      if (item.insan) svg("rect", { x: x - NODE_R, y: y - NODE_R, width: NODE_R * 2, height: NODE_R * 2, rx: 9, class: "telsiz-sekil" }, group);
      else svg("circle", { cx: x, cy: y, r: NODE_R, class: "telsiz-sekil" }, group);
      const name = svg("text", { x, y: y + NODE_R + 14, class: "telsiz-dugum-ad", "text-anchor": "middle" }, group);
      name.textContent = item.ad.length > 16 ? `${item.ad.slice(0, 15)}…` : item.ad;
      if (item.bekleyen) {
        svg("circle", { cx: x + NODE_R - 3, cy: y - NODE_R + 3, r: 9, class: "telsiz-rozet" }, group);
        const count = svg("text", { x: x + NODE_R - 3, y: y - NODE_R + 7, class: "telsiz-rozet-yazi", "text-anchor": "middle" }, group);
        count.textContent = String(item.bekleyen);
      }
      const toggle = () => setFilter(state.filter === item.ad ? "" : item.ad);
      group.addEventListener("click", toggle);
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
    }
    ui.canvas.replaceChildren(root);
  }

  // ---- süzgeç ve görünüm ------------------------------------------------------------------------------
  function setFilter(name) {
    state.filter = name;
    state.mapSig = "";
    if (state.data) draw(state.data);
  }

  function renderView() {
    const map = state.view === "harita";
    ui.mapBox.hidden = !map;
    ui.mapBtn.setAttribute("aria-pressed", String(map));
    ui.listBtn.setAttribute("aria-pressed", String(!map));
  }

  function setView(view) {
    state.view = view;
    state.mapSig = "";
    try {
      window.localStorage.setItem(VIEW_KEY, view);
    } catch {
      // saklama kapalıysa yalnız bu oturumda geçerli
    }
    renderView();
    if (state.data) draw(state.data);
  }

  function draw(data) {
    state.data = data;
    const count = data.sayac || { acik: 0, takili: 0, kapanan: 0, senden: 0 };
    ui.summary.textContent = data.ozet || "";
    ui.open.textContent = String(count.acik);
    ui.stuck.textContent = String(count.takili);
    ui.stuckBox.classList.toggle("dikkat", count.takili > 0);
    ui.mine.textContent = String(count.senden || 0);
    ui.mineBox.classList.toggle("dikkat", (count.senden || 0) > 0);
    ui.closed.textContent = String(count.kapanan);
    const today = data.bugun || {};
    ui.todayAlerts.textContent = today.bildirim === false ? "Özet uyarı kapalı" : `Bugün ${today.uyari || 0} özet uyarı`;
    ui.todayRepeat.textContent = today.tekrar_acik ? `Otomatik tekrar bugün ${today.tekrar || 0}/${today.tekrar_sinir || 10}` : "Otomatik tekrar kapalı";
    const watch = today.nobetci || {};
    ui.todayWatch.textContent = watch.acik ? `Nöbetçi bugün ${watch.n || 0}/${watch.sinir || 20}` : "Nöbetçi kapalı";
    const fix = today.cozucu || {};
    ui.todayFix.textContent = fix.acik ? `Çözücü bugün ${fix.n || 0}/${fix.sinir || 5}` : "Çözücü kapalı";
    ui.off.hidden = Boolean(data.acik);
    const all = Array.isArray(data.mesajlar) ? data.mesajlar : [];
    const rows = state.filter ? all.filter((row) => row.kimden === state.filter || row.kime === state.filter) : all;
    ui.filterBar.hidden = !state.filter;
    ui.filterName.textContent = state.filter ? `Süzgeç: ${state.filter}` : "";
    fill(ui.list, rows.filter((row) => row.durum === "acik"), messageRow, "Açık mesaj yok.");
    fill(ui.pulse, Array.isArray(data.nabiz) ? data.nabiz : [], pulseRow, "Henüz kimse iz bırakmadı.");
    fill(ui.done, rows.filter((row) => row.durum !== "acik").slice(0, 12), messageRow, "Henüz kapanan yok.");
    if (state.view === "harita") drawMap(data);
  }

  async function load() {
    if (state.busy) return;
    state.busy = true;
    try {
      const response = await fetch("/api/telsiz");
      if (!response.ok) throw new Error(String(response.status));
      draw(await response.json());
    } catch {
      ui.summary.textContent = "Telsiz verisi okunamadı.";
    } finally {
      state.busy = false;
    }
  }

  function startPolling() {
    window.clearInterval(state.timer);
    state.timer = window.setInterval(() => {
      if (document.hidden) return; // sekme gizliyken sormaz
      load();
    }, POLL_MS);
  }

  function openPanel() {
    state.open = true;
    state.mapSig = "";
    ui.backdrop.hidden = false;
    ui.panel.classList.add("open");
    ui.panel.setAttribute("aria-hidden", "false");
    load();
    startPolling();
  }

  function closePanel() {
    state.open = false;
    window.clearInterval(state.timer);
    state.timer = 0;
    ui.panel.classList.remove("open");
    ui.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      if (!state.open) ui.backdrop.hidden = true;
    }, 180);
  }

  ui.mapBtn.addEventListener("click", () => setView("harita"));
  ui.listBtn.addEventListener("click", () => setView("liste"));
  ui.filterClear.addEventListener("click", () => setFilter(""));
  renderView();
  ui.button.addEventListener("click", openPanel);
  ui.close.addEventListener("click", closePanel);
  ui.backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.open) closePanel();
  });
})();
