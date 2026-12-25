// 85 Dialab: Başka yapay zekâlar (0.91.0). Ayarlar › Başka yapay zekâlar: bu Mac'te çalışan yerel model (Ollama) ve anahtarla çalışan
// bulut yapay zekâlar (Gemini API, Groq, DeepSeek). Hiçbiri model çağırmaz: yalnız durum okur, anahtar yazar, Ollama'yı açar, hazır listeden
// model indirir. app.js'ten sonra yüklenir; onun api(), asSay() işlevlerini kullanır. Katı CSP: satır içi betik ve stil yok.
// Anahtar sunucuya yazılır ve kutu hemen boşaltılır; sunucu anahtarı hiçbir zaman geri göndermez (yalnız var/yok).
// Ollama'yı açmak ve model indirmek yalnız düğmeye dokununca (`onay: true`) olur; model adı yalnız sunucudaki hazır listeden seçilir.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const YOKLAMA_MS = 1500;
  const SIRA = ["gemini_api", "groq", "deepseek"];
  const el = {
    durum: $("#yzOllamaDurum"),
    indir: $("#yzOllamaIndir"),
    ac: $("#yzOllamaAc"),
    bak: $("#yzOllamaBak"),
    liste: $("#yzModelListe"),
    indirKutu: $("#yzIndirKutu"),
    indirNot: $("#yzIndirNot"),
    cubuk: $("#yzIndirCubuk"),
    iptal: $("#yzIndirIptal"),
    yedek: $("#yzYerelYedek"),
    api: $("#yzApiListe"),
    mesaj: $("#yzMesaj"),
  };
  if (!el.liste || !el.api) return;

  let veri = null;
  let yoklama = 0;
  let listeImza = "";
  const bloklar = {};

  function say(text, error = false) {
    if (typeof asSay === "function") asSay(text, error);
    el.mesaj.textContent = text;
    el.mesaj.classList.toggle("error", error);
  }

  function t(text, ...values) {
    return typeof DIL !== "undefined" && DIL.t ? DIL.t(text, ...values) : text.replace(/\{(\d+)\}/g, (_, i) => values[Number(i)]);
  }

  function gb(bytes) {
    return (Number(bytes) / 1e9).toFixed(1);
  }

  async function istek(govde) {
    return api("/api/yz", { method: "POST", body: JSON.stringify(govde) });
  }

  async function yap(govde, tamam) {
    try {
      veri = await istek(govde);
      ciz();
      const metin = typeof tamam === "function" ? tamam(veri) : tamam ? t(tamam) : veri.mesaj ? t(veri.mesaj) : "";
      say(metin);
      return true;
    } catch (error) {
      say(error.message, true);
      return false;
    }
  }

  function dugme(yazi, sinif = "ghost-button small") {
    const button = document.createElement("button");
    button.type = "button";
    button.className = sinif;
    button.textContent = yazi;
    return button;
  }

  function satir(baslik, ipucu, kontrol) {
    const row = document.createElement("div");
    row.className = "as-row";
    const sol = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = baslik;
    const small = document.createElement("small");
    small.textContent = ipucu;
    sol.append(b, small);
    row.append(sol, kontrol);
    return { row, small, b };
  }

  // ---- Yerel model ---------------------------------------------------------------------------------------------------------------
  function yerelDurumYaz(y) {
    const parcalar = [];
    if (!y.kurulu && !y.calisiyor) parcalar.push(t("Ollama bu Mac'te bulunamadı. Önce programı indirip kur, sonra buradan aç."));
    else if (!y.calisiyor) parcalar.push(t("Ollama kurulu ama kapalı. \"Ollama'yı aç\"a bas."));
    else if (!y.modeller.length) parcalar.push(t("Ollama açık. Henüz model yok; aşağıdan birini indir."));
    else parcalar.push(t("Hazır. Kullanılan model: {0}.", y.secili || y.modeller[0]));
    if (y.ram_gb) parcalar.push(t("Bu Mac'in belleği {0} GB, boş disk {1} GB.", y.ram_gb, y.disk_gb == null ? "?" : y.disk_gb));
    el.durum.textContent = parcalar.join(" ");
    el.ac.disabled = !y.kurulu || y.calisiyor;
  }

  function modelSatiri(y, m) {
    const inmis = y.modeller.includes(m.id);
    const sag = document.createElement("span");
    sag.className = "version-actions";
    const bilgi = t("{0} GB · en az {1} GB bellek. {2}", m.gb, m.ram, t(m.not));
    const oneri = y.oneri && y.oneri.id === m.id ? t("Önerilen") + " · " : "";
    const buyuk = y.ram_gb && m.ram > y.ram_gb ? " " + t("Bu Mac'in belleği için büyük; yavaş çalışır.") : "";
    const baslik = `${m.ad} (${m.id})`;
    if (inmis) {
      const kullan = dugme(y.secili === m.id ? t("Kullanılıyor") : t("Bunu kullan"));
      kullan.disabled = y.secili === m.id;
      kullan.addEventListener("click", () => yap({ islem: "model", model: m.id }));
      sag.append(kullan);
    } else {
      const al = dugme(t("İndir ({0} GB)", m.gb));
      al.disabled = !y.calisiyor || Boolean(y.indir.calisiyor);
      al.addEventListener("click", () => yap({ islem: "indir", model: m.id, onay: true }, "İndirme başladı."));
      sag.append(al);
    }
    return satir(baslik, oneri + bilgi + buyuk, sag).row;
  }

  function yerelCiz(y) {
    yerelDurumYaz(y);
    const imza = JSON.stringify([y.modeller, y.secili, y.calisiyor, y.indir.calisiyor, y.oneri && y.oneri.id, y.ram_gb, y.disk_gb]);
    if (imza !== listeImza) {
      listeImza = imza;
      el.liste.replaceChildren();
      for (const m of y.katalog) el.liste.append(modelSatiri(y, m));
      const bilinen = new Set(y.katalog.map((m) => m.id));
      for (const ad of y.modeller.filter((x) => !bilinen.has(x))) {
        const kullan = dugme(y.secili === ad ? t("Kullanılıyor") : t("Bunu kullan"));
        kullan.disabled = y.secili === ad;
        kullan.addEventListener("click", () => yap({ islem: "model", model: ad }));
        el.liste.append(satir(ad, t("Bu Mac'te zaten yüklü."), kullan).row);
      }
    }
    const i = y.indir;
    const goster = Boolean(i.calisiyor || i.hata || i.bitti);
    el.indirKutu.hidden = !goster;
    if (goster) {
      if (i.hata) el.indirNot.textContent = t("İndirme durdu: {0}", i.hata);
      else if (i.bitti) el.indirNot.textContent = t("{0} indirildi.", i.model);
      else if (i.toplam) el.indirNot.textContent = t("{0} indiriliyor: {1} / {2} GB ({3}%)", i.model, gb(i.tamam), gb(i.toplam), Math.round((i.tamam / i.toplam) * 100));
      else el.indirNot.textContent = t("{0} hazırlanıyor…", i.model);
      el.cubuk.hidden = !i.calisiyor;
      el.cubuk.value = i.toplam ? Math.round((i.tamam / i.toplam) * 100) : 0;
      el.iptal.hidden = !i.calisiyor;
    }
    el.yedek.checked = Boolean(y.yedek);
  }

  // ---- Bulut yapay zekâlar --------------------------------------------------------------------------------------------------------
  function bulutBlokYap(id, a) {
    const kutu = document.createElement("div");
    kutu.className = "as-col-block";
    const baslik = document.createElement("h4");
    baslik.textContent = a.ad;
    const durum = document.createElement("p");
    durum.className = "field-hint";
    const veriNotu = document.createElement("p");
    veriNotu.className = "field-hint";
    veriNotu.textContent = t(a.veri);
    const link = document.createElement("a");
    link.className = "ghost-button small";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = t("Anahtarı buradan al");
    if (typeof a.sayfa === "string" && a.sayfa.startsWith("https://")) link.href = a.sayfa;
    else link.hidden = true;

    const giris = document.createElement("input");
    giris.className = "as-input";
    giris.type = "password";
    giris.maxLength = 300;
    giris.autocomplete = "off";
    giris.spellcheck = false;
    giris.setAttribute("aria-label", t("{0} anahtarı", a.ad));
    const kaydet = dugme(t("Kaydet"));
    const sil = dugme(t("Sil"));
    const dene = dugme(t("Anahtarı dene"));
    const sag = document.createElement("span");
    sag.className = "version-actions";
    sag.append(giris, " ", kaydet, " ", sil, " ", dene);
    const anahtar = satir(t("Anahtar"), t("Yalnız bu Mac'te durur; ekranda geri gösterilmez. Anahtarı denemek çağrı sayılmaz ve para harcamaz."), sag);

    const tavan = document.createElement("input");
    tavan.className = "as-input";
    tavan.type = "number";
    tavan.min = "1";
    tavan.max = String(a.tavan_max);
    tavan.step = "1";
    tavan.setAttribute("aria-label", t("{0} günlük istek tavanı", a.ad));
    const tavanKaydet = dugme(t("Kaydet"));
    const tavanSag = document.createElement("span");
    tavanSag.className = "version-actions";
    tavanSag.append(tavan, " ", tavanKaydet);
    const tavanSatir = satir(t("Günlük istek tavanı"), "", tavanSag);

    kaydet.addEventListener("click", async () => {
      if (await yap({ islem: "anahtar", motor: id, deger: giris.value }, giris.value.trim() ? "Anahtar kaydedildi." : "Anahtar silindi.")) giris.value = "";
    });
    sil.addEventListener("click", async () => {
      if (await yap({ islem: "anahtar", motor: id, deger: "" }, "Anahtar silindi.")) giris.value = "";
    });
    dene.addEventListener("click", () => yap({ islem: "dene", motor: id }, () => t("{0} anahtarı geçerli.", a.ad)));
    tavanKaydet.addEventListener("click", () => yap({ islem: "tavan", motor: id, deger: Number(tavan.value) }, "Tavan kaydedildi."));

    kutu.append(baslik, durum, veriNotu, link, anahtar.row, tavanSatir.row);
    return { kutu, durum, tavan, tavanNot: tavanSatir.small, sil, dene };
  }

  function bulutCiz(api_) {
    for (const id of SIRA) {
      const a = api_[id];
      if (!a) continue;
      if (!bloklar[id]) {
        bloklar[id] = bulutBlokYap(id, a);
        el.api.append(bloklar[id].kutu);
      }
      const b = bloklar[id];
      b.durum.textContent = a.anahtar ? t("Anahtar kayıtlı.") : t("Anahtar girilmemiş: bu yapay zekâya hiçbir şey gitmez.");
      b.tavanNot.textContent = t("Bugün {0}/{1} istek gitti. Tavana varınca o gün başka istek gitmez.", a.bugun, a.tavan);
      if (document.activeElement !== b.tavan) b.tavan.value = String(a.tavan);
      b.sil.disabled = !a.anahtar;
      b.dene.disabled = !a.anahtar;
    }
  }

  function ciz() {
    if (!veri) return;
    yerelCiz(veri.yerel);
    bulutCiz(veri.api);
    // İndirme sürerken durumu sık yokla; bitince dur.
    clearTimeout(yoklama);
    if (veri.yerel.indir.calisiyor && $("[data-sec='yz']") && !$("[data-sec='yz']").hidden) yoklama = setTimeout(yenile, YOKLAMA_MS);
  }

  async function yenile() {
    try {
      veri = await api("/api/yz");
      ciz();
    } catch (error) {
      say(error.message, true);
    }
  }

  el.ac.addEventListener("click", () => yap({ islem: "ac", onay: true }, "Ollama açılıyor…"));
  el.bak.addEventListener("click", () => yap({ islem: "bak" }));
  el.iptal.addEventListener("click", () => yap({ islem: "iptal" }, "İndirme durduruluyor…"));
  el.yedek.addEventListener("change", async () => {
    const acik = el.yedek.checked;
    if (!(await yap({ islem: "yedek", deger: acik }))) el.yedek.checked = !acik;
  });

  window.yzAyarYukle = yenile;
})();
