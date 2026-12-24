// 85 Dialab: Telsiz ekranı. Projeler arası telsiz mesajlarının canlı durumu: açık mesajlar (kimden kime, durum rengi,
// geçen süre, hangi basamakta), kimin son izi ne zaman ve tek cümlelik özet.
// Yalnız bakmak içindir: GET /api/telsiz okur, hiçbir şey yazmaz, başlatmaz, onaylamaz ve model çağırmaz.
// Panel açıkken ve sekme görünürken 3 sn'de bir yenilenir. Katı CSP: satır içi stil yok; bütün metin textContent ile yazılır.
(() => {
  "use strict";

  const ui = {
    button: document.querySelector("#telsizButton"),
    panel: document.querySelector("#telsizPanel"),
    backdrop: document.querySelector("#telsizBackdrop"),
    close: document.querySelector("#closeTelsiz"),
    summary: document.querySelector("#telsizOzet"),
    open: document.querySelector("#telsizSayacAcik"),
    stuck: document.querySelector("#telsizSayacTakili"),
    stuckBox: document.querySelector("#telsizSayacTakiliKutu"),
    closed: document.querySelector("#telsizSayacKapanan"),
    off: document.querySelector("#telsizKapali"),
    list: document.querySelector("#telsizListe"),
    pulse: document.querySelector("#telsizNabiz"),
    done: document.querySelector("#telsizKapanan"),
  };
  if (!ui.button || !ui.panel) return;

  const POLL_MS = 3000;
  const state = { open: false, timer: 0, busy: false };

  // Durum rengi: data-durum özniteliği (bosta, bilgi, ilgileniyor, bekliyor, yanit, tikandi); renkler styles.css'te.
  const LABEL = {
    bosta: "Boşta",
    bilgi: "Bilgi geldi",
    ilgileniyor: "İlgileniyor",
    bekliyor: "Bekliyor",
    yanit: "Yanıt verdi",
    tikandi: "Tıkandı",
  };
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
    return item;
  }

  function pulseRow(row) {
    const item = node("li", "telsiz-satir nabiz");
    item.dataset.durum = row.durum;
    const top = node("div", "telsiz-ust");
    top.append(chip(row.durum));
    top.append(node("b", "telsiz-yol", row.ad));
    top.append(node("span", "telsiz-sure", row.gecen === null ? "Henüz iz yok" : `${span(row.gecen)} önce`));
    item.append(top);
    if (row.bekleyen) item.append(node("p", "telsiz-not", `${row.bekleyen} mesaj bekliyor`));
    return item;
  }

  function fill(list, rows, build, empty) {
    list.replaceChildren(...(rows.length ? rows.map(build) : [node("li", "telsiz-bos", empty)]));
  }

  function draw(data) {
    const count = data.sayac || { acik: 0, takili: 0, kapanan: 0 };
    ui.summary.textContent = data.ozet || "";
    ui.open.textContent = String(count.acik);
    ui.stuck.textContent = String(count.takili);
    ui.stuckBox.classList.toggle("dikkat", count.takili > 0);
    ui.closed.textContent = String(count.kapanan);
    ui.off.hidden = Boolean(data.acik);
    const rows = Array.isArray(data.mesajlar) ? data.mesajlar : [];
    fill(ui.list, rows.filter((row) => row.durum === "acik"), messageRow, "Açık mesaj yok.");
    fill(ui.pulse, Array.isArray(data.nabiz) ? data.nabiz : [], pulseRow, "Henüz kimse iz bırakmadı.");
    fill(ui.done, rows.filter((row) => row.durum !== "acik").slice(0, 12), messageRow, "Henüz kapanan yok.");
  }

  async function load() {
    if (state.busy) return;
    state.busy = true;
    try {
      const response = await fetch("/api/telsiz");
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.json();
      draw(data);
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

  ui.button.addEventListener("click", openPanel);
  ui.close.addEventListener("click", closePanel);
  ui.backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && state.open) closePanel();
  });
})();
