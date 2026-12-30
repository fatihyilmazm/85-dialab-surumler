// 85 Dialab: Bugün (85 Home'un hatırlatma listesi, 0.122.0, ilk aşama). Beş örnek kayıtla denenir: her kayıt vaktinde BİR kez gösterilir,
// "Yaptım" ve "Ertele" çalışır, ilaç ile KDV örneği "Yaptım" denene kadar listede kalır. Hatırlatmayı Mac bildirimi olarak sunucu gönderir
// (bildirimde kayıt adı, ayrıntı ve tutar yazmaz); bu sayfa yalnız listeyi gösterir ve düğmeleri sunucuya iletir.
// Veri yalnız bu Mac'tedir (GET/POST /api/bugun); model çağrısı, internet ve dış hesap YOK. Hiçbir şey silinmez: örnekler arşive taşınır.
// Katı CSP: satır içi stil ve betik yok, bütün metin textContent ile yazılır. Liste yalnız 85 Home katı açıkken ve sekme görünürken yoklanır.
(() => {
  "use strict";

  const panel = document.querySelector("#housePanel");
  const floor = document.querySelector("#houseKat-home");
  if (!panel || !floor || !document.querySelector("#bugunKutu")) return;

  const ui = {
    sample: document.querySelector("#bugunOrnek"),
    archive: document.querySelector("#bugunOrnekArsiv"),
    error: document.querySelector("#bugunHata"),
    empty: document.querySelector("#bugunBos"),
    list: document.querySelector("#bugunListe"),
  };
  const POLL_MS = 15000;
  const STATUS = { simdi: "Şimdi", gecti: "Geçti", yapildi: "Yapıldı" };
  const state = { data: null, key: "", timer: 0, busy: false };

  function node(name, className, text) {
    const item = document.createElement(name);
    if (className) item.className = className;
    if (text !== undefined && text !== null) item.textContent = text;
    return item;
  }

  // Saat gibi çevrilmeyecek metin.
  function plain(name, className, text) {
    const item = node(name, className, text);
    item.setAttribute("data-dil", "yok");
    return item;
  }

  async function call(path, options) {
    const response = await fetch(path, options);
    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }
    if (!response.ok) throw new Error(data.error || `İstek başarısız (${response.status}).`);
    return data;
  }

  const post = (body) => call("/api/bugun", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  function showError(message) {
    ui.error.hidden = !message;
    ui.error.textContent = message || "";
  }

  // ---- Çizim ------------------------------------------------------------------------------------------------------------
  function button(label, className, action) {
    const item = node("button", className, label);
    item.type = "button";
    item.addEventListener("click", action);
    return item;
  }

  // Örnek kayıtların adı ve ayrıntısı uygulamanın kendi sabit metnidir (çevrilir); kullanıcının yazacağı kayıtlar çevrilmez.
  function text(row, name, className, value) {
    return row.ornek ? node(name, className, value) : plain(name, className, value);
  }

  function rowNode(row) {
    const box = node("div", `bugun-satir bugun-${row.durum}`);
    const top = node("div", "bugun-ust");
    top.append(plain("span", "bugun-saat", row.saat), text(row, "strong", "bugun-baslik", row.baslik));
    if (row.ornek) top.append(node("span", "fis-rozet", "Örnek"));
    if (STATUS[row.durum]) top.append(node("span", `fis-rozet bugun-${row.durum}-rozet`, STATUS[row.durum]));
    if (row.ertelendi && row.durum !== "yapildi") top.append(node("span", "fis-rozet", "Ertelendi"));
    box.append(top);
    if (row.ayrinti) box.append(text(row, "p", "bugun-ayrinti", row.ayrinti));
    if (row.kalici && row.durum !== "yapildi") box.append(node("p", "bugun-kalici", "Yaptım diyene kadar kalır"));
    const actions = node("div", "bugun-islem");
    if (row.durum === "yapildi") {
      actions.append(button("Geri al", "ghost-button small", () => act({ islem: "geri", id: row.id })));
    } else {
      actions.append(button("Yaptım", "primary-button bugun-yaptim", () => act({ islem: "yaptim", id: row.id })));
      if (row.durum === "simdi" || row.durum === "gecti") {
        actions.append(
          button("10 dk ertele", "ghost-button small", () => act({ islem: "ertele", id: row.id, dakika: 10 })),
          button("1 saat ertele", "ghost-button small", () => act({ islem: "ertele", id: row.id, dakika: 60 })),
        );
      }
    }
    box.append(actions);
    return box;
  }

  function render() {
    const data = state.data;
    if (!data) return;
    ui.list.replaceChildren(...data.liste.map(rowNode));
    ui.empty.hidden = data.liste.length > 0;
    ui.sample.hidden = data.ornek_var;
    ui.archive.hidden = !data.ornek_var;
  }

  // ---- Yükleme ve işlemler ----------------------------------------------------------------------------------------------
  function accept(data, force) {
    const key = JSON.stringify(data);
    state.data = data;
    showError("");
    if (force || key !== state.key) {
      state.key = key;
      render();
    }
  }

  async function load() {
    if (state.busy) return;
    try {
      accept(await call("/api/bugun"), false);
    } catch (error) {
      showError(error.message);
    }
  }

  async function act(body) {
    if (state.busy) return;
    state.busy = true;
    try {
      accept(await post(body), true);
    } catch (error) {
      showError(error.message);
    } finally {
      state.busy = false;
    }
  }

  // ---- Bağlama: yalnız kat açıkken ve sekme görünürken yoklar -----------------------------------------------------------
  function visible() {
    return panel.getAttribute("aria-hidden") === "false" && !floor.hidden && document.visibilityState === "visible";
  }

  function sync() {
    const now = visible();
    if (now && !state.timer) {
      load();
      state.timer = window.setInterval(load, POLL_MS);
    } else if (!now && state.timer) {
      window.clearInterval(state.timer);
      state.timer = 0;
    }
  }

  ui.sample.addEventListener("click", () => act({ islem: "ornek" }));
  ui.archive.addEventListener("click", () => act({ islem: "ornek_arsivle" }));
  window.addEventListener("dil", () => {
    if (state.data) render();
  });
  document.addEventListener("visibilitychange", sync);
  new MutationObserver(sync).observe(panel, { attributes: true, attributeFilter: ["aria-hidden"] });
  new MutationObserver(sync).observe(floor, { attributes: true, attributeFilter: ["hidden"] });
  sync();
})();
