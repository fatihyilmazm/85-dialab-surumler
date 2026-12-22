// 85 Dialab: Claude köprüsü gelen kutusu arayüzü (0.36.0).
// app.js'ten sonra yüklenir; onun api(), refreshStatus(), refreshChat(), loadAll() işlevlerini kullanır.
// Claude'dan gelen metin yalnız textContent ile yazılır, hiçbir zaman HTML olarak. Yapay zekâ çağrısı yalnız
// kullanıcı kartta "Gönder" dediğinde başlar; kart göndermeden önce en çok kaç çağrı harcayacağını yazar.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const el = {
    bar: $("#gorevBar"),
    yazi: $("#gorevText"),
    ac: $("#gorevAc"),
    panel: $("#gorevPanel"),
    arka: $("#gorevBackdrop"),
    kapat: $("#gorevKapat"),
    liste: $("#gorevListe"),
    bos: $("#gorevBos"),
    mesaj: $("#gorevMesaj"),
    sablon: $("#gorevKart"),
    baglar: $("#gorevBaglar"),
    yonet: $("#gorevYonet"),
    uyUrl: $("#gorevUyandirUrl"),
    uyJeton: $("#gorevUyandirJeton"),
    uyKaydet: $("#gorevUyandirKaydet"),
    uyDene: $("#gorevUyandirDene"),
    uyDurum: $("#gorevUyandirDurum"),
  };
  if (!el.bar || !el.panel || !el.sablon) return;

  const TUR = { gorev: "Görev", oda_ac: "Oda aç", proje_ac: "Proje aç" };
  const YOKLAMA_MS = 2000;
  let say = 0;
  let veri = { gorevler: [], projeler: [], yonet: false, klasor: "" };

  function mesaj(text, error = false) {
    el.mesaj.textContent = text;
    el.mesaj.classList.toggle("error", error);
  }

  function ayarSay(text, error = false) {
    if (typeof asSay === "function") asSay(text, error);
  }

  function panelAcik() {
    return el.panel.classList.contains("open");
  }

  function barCiz() {
    el.bar.hidden = say === 0;
    el.yazi.textContent = say ? `Claude'dan bekleyen iş: ${say}` : "";
  }

  // ---- kartlar ---------------------------------------------------------------------------------
  function hedefYazisi(item) {
    if (item.islem === "proje_ac") return `Yeni proje: ${item.proje_ad}`;
    if (item.islem === "oda_ac") {
      return `Proje: ${item.proje_ad} · Yeni oda: ${item.oda_ad}` + (item.ust_ad ? ` · Üst oda: ${item.ust_ad}` : "");
    }
    return `Proje: ${item.proje_ad} · Oda: ${item.oda_ad}`;
  }

  function kimeYazisi(item) {
    if (item.islem !== "gorev") return "";
    if (!item.kime) return "Kime: odadaki ekip (yönetici kimin konuşacağını seçer)";
    return item.kime_var ? `Kime: ${item.kime}` : `“${item.kime}” bu odada yok; görev odadaki ekibe gider.`;
  }

  function maliyetYazisi(item) {
    if (item.islem !== "gorev") return "Yapay zekâ çağrısı harcamaz.";
    const tahmin = item.tahmin || {};
    if (typeof tahmin.en_cok !== "number") return "Çağrı sayısı hesaplanamadı.";
    return `En çok ${tahmin.en_cok} çağrı harcar.`;
  }

  function dugmeYazisi(item) {
    if (item.islem === "proje_ac") return "Projeyi aç";
    if (item.islem === "oda_ac") return "Odayı aç";
    const tahmin = item.tahmin || {};
    return typeof tahmin.en_cok === "number" ? `Gönder · en çok ${tahmin.en_cok} çağrı` : "Gönder";
  }

  function kartCiz(item) {
    const kart = el.sablon.content.firstElementChild.cloneNode(true);
    const q = (selector) => kart.querySelector(selector);
    q(".gorev-baslik").textContent = item.baslik;
    q(".gorev-tur").textContent = TUR[item.islem] || item.islem;
    q(".gorev-hedef").textContent = hedefYazisi(item);
    const kime = kimeYazisi(item);
    q(".gorev-kime").textContent = kime;
    q(".gorev-kime").hidden = !kime;
    q(".gorev-metin").textContent = item.metin || "";
    q(".gorev-metin").hidden = !item.metin;
    q(".gorev-maliyet").textContent = maliyetYazisi(item);
    const yanit = q(".gorev-yanit");
    yanit.checked = Boolean(item.yanit);
    q(".gorev-yanit-satir").hidden = item.islem !== "gorev";
    const gonder = q(".gorev-gonder");
    const reddet = q(".gorev-reddet");
    gonder.textContent = dugmeYazisi(item);
    gonder.addEventListener("click", () => onayla(item, yanit.checked, [gonder, reddet]));
    reddet.addEventListener("click", () => reddetIs(item, [gonder, reddet]));
    return kart;
  }

  function listeCiz() {
    el.liste.replaceChildren(...veri.gorevler.map(kartCiz));
    el.bos.hidden = veri.gorevler.length > 0;
    say = veri.gorevler.length;
    barCiz();
  }

  async function yukle() {
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "liste" }) });
      listeCiz();
      baglarCiz();
      uyandirCiz();
    } catch (error) {
      mesaj(error.message, true);
    }
  }

  async function onayla(item, yanit, dugmeler) {
    dugmeler.forEach((d) => (d.disabled = true));
    mesaj("");
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "onayla", id: item.id, ozet: item.ozet, yanit }) });
      listeCiz();
      baglarCiz();
      mesaj(item.islem === "gorev" ? "Gönderildi. Ekip çalışıyor; yanıt bitince köprü klasörüne yazılır." : "Tamam, açıldı.");
      if (typeof refreshStatus === "function") await refreshStatus();
      if (typeof refreshChat === "function") await refreshChat();
      if (item.islem !== "gorev" && typeof loadAll === "function") await loadAll();
    } catch (error) {
      mesaj(error.message, true);
      dugmeler.forEach((d) => (d.disabled = false));
      yukle();
    }
  }

  async function reddetIs(item, dugmeler) {
    dugmeler.forEach((d) => (d.disabled = true));
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "reddet", id: item.id }) });
      listeCiz();
      mesaj("Reddedildi; Claude nedenini köprü klasöründe görür.");
    } catch (error) {
      mesaj(error.message, true);
      dugmeler.forEach((d) => (d.disabled = false));
      yukle();
    }
  }

  // ---- panel -----------------------------------------------------------------------------------
  function paneliAc() {
    el.arka.hidden = false;
    el.panel.classList.add("open");
    el.panel.setAttribute("aria-hidden", "false");
    mesaj("");
    yukle();
  }

  function paneliKapat() {
    el.panel.classList.remove("open");
    el.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      el.arka.hidden = true;
    }, 180);
  }

  // ---- Ayarlar: hangi projeler Claude'a bağlı ----------------------------------------------------
  function baglarCiz() {
    if (!el.baglar) return;
    el.yonet.checked = Boolean(veri.yonet);
    el.yonet.disabled = !veri.klasor;
    el.baglar.replaceChildren();
    if (!veri.klasor) {
      const not = document.createElement("small");
      not.textContent = "Önce rapor köprüsü klasörünü seç.";
      el.baglar.append(not);
      return;
    }
    for (const proje of veri.projeler) {
      const etiket = document.createElement("label");
      etiket.className = "check-line";
      const kutu = document.createElement("input");
      kutu.type = "checkbox";
      kutu.checked = Boolean(proje.bagli);
      kutu.dataset.id = proje.id;
      kutu.setAttribute("aria-label", proje.ad);
      kutu.addEventListener("change", baglarKaydet);
      etiket.append(kutu, document.createTextNode(` ${proje.ad}`));
      el.baglar.append(etiket);
    }
  }

  function uyandirCiz() {
    const uyandir = veri.uyandir || { kurulu: false, sonuc: "" };
    el.uyUrl.placeholder = uyandir.kurulu ? "Kayıtlı (güvenlik için gösterilmez)" : "https://api.anthropic.com/v1/claude_code/routines/trig_…/fire";
    el.uyDene.disabled = !uyandir.kurulu;
    el.uyDurum.textContent = (uyandir.kurulu ? "Kurulu. " : "Kurulu değil. ") + (uyandir.sonuc || "");
  }

  async function uyandirKaydet() {
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "uyandir", url: el.uyUrl.value, jeton: el.uyJeton.value }) });
      el.uyUrl.value = "";
      el.uyJeton.value = ""; // jeton ekranda ve sayfada kalmasın
      uyandirCiz();
      ayarSay(veri.uyandir.kurulu ? "Kaydedildi." : "Uyandırma kapatıldı.");
    } catch (error) {
      ayarSay(error.message, true);
    }
  }

  async function uyandirDene() {
    el.uyDene.disabled = true;
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "uyandir_dene" }) });
      uyandirCiz();
    } catch (error) {
      ayarSay(error.message, true);
    } finally {
      el.uyDene.disabled = false;
    }
  }

  async function baglarKaydet() {
    const konular = [...el.baglar.querySelectorAll("input[type=checkbox]")].filter((k) => k.checked).map((k) => k.dataset.id);
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "baglar", konular, yonet: el.yonet.checked }) });
      listeCiz();
      baglarCiz();
      ayarSay("Kaydedildi.");
    } catch (error) {
      ayarSay(error.message, true);
      yukle();
    }
  }

  // ---- kenar çubuğu uyarısı: birkaç saniyede bir sayıya bakar (ücretsiz) -------------------------------
  async function yokla() {
    if (document.hidden) return;
    try {
      const durum = await api("/api/gelen");
      if (durum.say !== say) {
        say = durum.say;
        barCiz();
        if (panelAcik()) yukle();
      }
    } catch {
      /* sunucu yeniden başlıyor olabilir: sessizce geç */
    }
  }

  window.gorevAyarYukle = yukle;
  el.ac.addEventListener("click", paneliAc);
  el.kapat.addEventListener("click", paneliKapat);
  el.arka.addEventListener("click", paneliKapat);
  if (el.yonet) el.yonet.addEventListener("change", baglarKaydet);
  if (el.uyKaydet) el.uyKaydet.addEventListener("click", uyandirKaydet);
  if (el.uyDene) el.uyDene.addEventListener("click", uyandirDene);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panelAcik()) paneliKapat();
  });
  window.setInterval(yokla, YOKLAMA_MS);
  yokla();
})();
