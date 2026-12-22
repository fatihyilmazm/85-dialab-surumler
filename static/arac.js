// 85 Dialab: Araç köprüsü arayüzü (0.39.0): Blender gibi programlar için ortak ayar ekranı ve plan paneli.
// app.js'ten sonra yüklenir; onun api(), asSay(), refreshChat() işlevlerini kullanır. Katı CSP: satır içi betik ve stil yok.
// Yapay zekâ yanıtı yalnız textContent ile yazılır, hiçbir zaman HTML olarak. Program yalnız kullanıcı panelde
// "Çalıştır" dediğinde çalışır; bu işlev yapay zekâ çağrısı harcamaz. Yeni araç eklemek bu dosyayı değiştirmez:
// ekran sunucudaki katalogdan (GET /api/arac) kendiliğinden çizilir.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const PLAN_VAR = /```arac[ \t]*\n/i;
  const YOKLAMA_MS = 1500;

  const el = {
    liste: $("#aracListe"),
    panel: $("#aracPanel"),
    backdrop: $("#aracBackdrop"),
    kapat: $("#aracKapat"),
    baslik: $("#aracBaslik"),
    uyari: $("#aracUyari"),
    ozet: $("#aracOzet"),
    calistir: $("#aracCalistir"),
    vazgec: $("#aracVazgec"),
    durdur: $("#aracDurdur"),
    ilerleme: $("#aracIlerleme"),
    sonucKutu: $("#aracSonucKutu"),
    sonuc: $("#aracSonuc"),
    mesaj: $("#aracMesaj"),
  };
  if (!el.panel || !el.liste) return;

  let veri = { katalog: [], ayar: {}, konu: null };
  let bloklar = {};
  let planMetni = "";
  let isId = "";
  let yoklama = 0;

  function mesaj(text, error = false) {
    el.mesaj.textContent = text;
    el.mesaj.classList.toggle("error", error);
  }

  function ayarSay(text, error = false) {
    if (typeof asSay === "function") asSay(text, error);
  }

  function satirYap(baslik, ipucu, kontrol, etiket) {
    const row = document.createElement(etiket || "div");
    row.className = "as-row";
    const sol = document.createElement("div");
    const b = document.createElement("b");
    b.textContent = baslik;
    const small = document.createElement("small");
    small.textContent = ipucu;
    sol.append(b, small);
    row.append(sol, kontrol);
    return row;
  }

  function onayKutusu(ad, etiket) {
    const span = document.createElement("span");
    span.className = "check-line";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("aria-label", `${ad} ${etiket}`);
    span.append(input, ` ${etiket}`);
    return { span, input };
  }

  function blokKur(arac) {
    const kutu = document.createElement("div");
    kutu.className = "arac-blok";
    const baslik = document.createElement("h3");
    baslik.textContent = arac.ad;
    const meslek = document.createElement("small");
    meslek.className = "as-note";
    meslek.textContent = arac.meslek;
    const durum = document.createElement("small");
    durum.className = "as-note";
    kutu.append(baslik, meslek, durum);

    const acik = onayKutusu(arac.ad, "Açık");
    kutu.append(satirYap("Köprü", "Kapalıyken hiçbir odaya bu aracın tarifi girmez.", acik.span, "label"));
    const konu = onayKutusu(arac.ad, "Bu konuda");
    kutu.append(satirYap("Bu konuda kullan", "Açık konunun odalarındaki her çağrıya kısa bir tarif ve güncel durum girer.", konu.span, "label"));

    const klasorGiris = document.createElement("input");
    klasorGiris.className = "as-input";
    klasorGiris.type = "text";
    klasorGiris.maxLength = 300;
    klasorGiris.autocomplete = "off";
    klasorGiris.placeholder = "/Users/ad/Documents/Blender";
    klasorGiris.setAttribute("aria-label", `${arac.ad} klasörü`);
    const klasorKaydet = document.createElement("button");
    klasorKaydet.type = "button";
    klasorKaydet.className = "ghost-button small";
    klasorKaydet.textContent = "Kaydet";
    const klasorSag = document.createElement("span");
    klasorSag.className = "version-actions";
    klasorSag.append(klasorGiris, " ", klasorKaydet);
    kutu.append(satirYap("Çalışma klasörü", "Dosyaların bu klasörde olmalı. Orijinallerine yazılmaz; çıktılar bu klasörün içindeki Dialab_Cikti altına gider.", klasorSag));

    const oku = document.createElement("button");
    oku.type = "button";
    oku.className = "ghost-button small";
    oku.textContent = "Durumu oku";
    const okuSag = document.createElement("span");
    okuSag.className = "version-actions";
    okuSag.append(oku);
    const okuNot = document.createElement("small");
    okuNot.className = "as-note";
    const okuSol = satirYap("Bağlan ve oku", "", okuSag);
    okuSol.firstChild.append(okuNot);
    kutu.append(okuSol);

    acik.input.addEventListener("change", () => ayarYaz({ arac: arac.id, acik: acik.input.checked }));
    konu.input.addEventListener("change", () => ayarYaz({ arac: arac.id, bu_konu: konu.input.checked }));
    klasorKaydet.addEventListener("click", () => ayarYaz({ arac: arac.id, klasor: klasorGiris.value }));
    oku.addEventListener("click", () => durumOku(arac, oku, okuNot));
    return { kutu, durum, acik: acik.input, konu: konu.input, klasor: klasorGiris, arac };
  }

  function ciz() {
    for (const [id, blok] of Object.entries(bloklar)) {
      const a = veri.ayar[id] || {};
      blok.acik.checked = Boolean(a.acik);
      blok.konu.checked = Boolean(a.bu_konu);
      blok.konu.disabled = !a.acik;
      if (document.activeElement !== blok.klasor) blok.klasor.value = a.klasor || "";
      blok.durum.textContent = blok.arac.kurulu ? "Program bulundu." : "Program bu bilgisayarda bulunamadı.";
    }
  }

  function listeKur() {
    el.liste.replaceChildren();
    bloklar = {};
    for (const arac of veri.katalog) {
      const blok = blokKur(arac);
      bloklar[arac.id] = blok;
      el.liste.append(blok.kutu);
    }
    ciz();
  }

  async function yukle() {
    try {
      veri = await api("/api/arac");
      listeKur();
    } catch (error) {
      ayarSay(error.message, true);
    }
  }

  async function ayarYaz(body) {
    try {
      veri = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "ayar", ...body }) });
      ciz();
      ayarSay("Kaydedildi.");
    } catch (error) {
      ayarSay(error.message, true);
      yukle();
    }
  }

  async function durumOku(arac, dugme, not) {
    dugme.disabled = true;
    not.textContent = "Okunuyor…";
    try {
      const data = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "oku", arac: arac.id }) });
      const durum = data.durum || {};
      if (durum.hazir) {
        not.textContent = `Hazır: sürüm ${durum.surum || "?"}, ${(durum.dosyalar || []).length} dosya, ${(durum.modeller || []).length} model.`;
      } else {
        not.textContent = durum.hata || "Hazır değil.";
      }
    } catch (error) {
      not.textContent = error.message;
    } finally {
      dugme.disabled = false;
    }
  }

  // ---- plan paneli ----------------------------------------------------------------------------
  function paneliAc() {
    el.backdrop.hidden = false;
    el.panel.classList.add("open");
    el.panel.setAttribute("aria-hidden", "false");
  }

  function paneliKapat() {
    window.clearTimeout(yoklama);
    el.panel.classList.remove("open");
    el.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      el.backdrop.hidden = true;
    }, 180);
  }

  function listeyeYaz(list, lines) {
    list.replaceChildren();
    for (const line of lines) {
      const li = document.createElement("li");
      li.textContent = line;
      list.append(li);
    }
  }

  async function onizle(text) {
    planMetni = text;
    isId = "";
    window.clearTimeout(yoklama);
    el.baslik.textContent = "Araç planı";
    el.uyari.hidden = true;
    el.sonucKutu.hidden = true;
    el.ilerleme.hidden = true;
    el.durdur.hidden = true;
    el.calistir.hidden = false;
    el.calistir.disabled = true;
    listeyeYaz(el.ozet, ["Plan okunuyor…"]);
    mesaj("");
    paneliAc();
    try {
      const data = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "onizle", metin: text }) });
      el.baslik.textContent = data.ad || "Araç planı";
      listeyeYaz(el.ozet, data.ozet || []);
      if (data.uyari) {
        el.uyari.textContent = data.uyari;
        el.uyari.hidden = false;
      }
      el.calistir.disabled = false;
    } catch (error) {
      listeyeYaz(el.ozet, []);
      mesaj(error.message, true);
      el.calistir.hidden = true;
    }
  }

  async function yokla() {
    try {
      const is = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "is", is: isId }) });
      if (is.durum === "calisiyor") {
        el.ilerleme.hidden = false;
        el.ilerleme.textContent = `Çalışıyor: adım ${is.adim || 1}/${is.toplam}`;
        yoklama = window.setTimeout(yokla, YOKLAMA_MS);
        return;
      }
      el.ilerleme.hidden = true;
      el.durdur.hidden = true;
      listeyeYaz(el.sonuc, is.ozet || []);
      el.sonucKutu.hidden = false;
      const iyi = is.durum === "bitti";
      mesaj(iyi ? "Tamamlandı." : is.durum === "durduruldu" ? "Durduruldu." : "Bazı adımlar yapılamadı; ayrıntı aşağıda.", !iyi);
      if (typeof refreshChat === "function") refreshChat();
    } catch (error) {
      el.durdur.hidden = true;
      mesaj(error.message, true);
    }
  }

  async function calistir() {
    el.calistir.disabled = true;
    mesaj("Başlatılıyor…");
    try {
      const data = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "uygula", metin: planMetni, onay: true }) });
      isId = data.is;
      el.calistir.hidden = true;
      el.durdur.hidden = false;
      el.durdur.disabled = false;
      mesaj("");
      yokla();
    } catch (error) {
      mesaj(error.message, true);
      el.calistir.disabled = false;
    }
  }

  async function durdur() {
    el.durdur.disabled = true;
    try {
      await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "durdur", is: isId }) });
    } catch (error) {
      mesaj(error.message, true);
    }
  }

  // ---- yanıtın altındaki düğme ----------------------------------------------------------------
  window.aracMesajEylemleri = (message, meta) => {
    if (!meta || !message || message.actor === "fatih" || typeof message.text !== "string") return;
    if (!PLAN_VAR.test(message.text) || !Object.values(veri.ayar || {}).some((a) => a && a.acik)) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "take-clean";
    button.textContent = "▶ Araç planını çalıştır";
    button.title = "Yanıttaki araç planını gösterir; sen onaylarsa program çalışır.";
    button.addEventListener("click", () => onizle(message.text));
    meta.append(button);
  };

  window.aracAyarYukle = yukle;

  el.kapat.addEventListener("click", paneliKapat);
  el.vazgec.addEventListener("click", paneliKapat);
  el.backdrop.addEventListener("click", paneliKapat);
  el.calistir.addEventListener("click", calistir);
  el.durdur.addEventListener("click", durdur);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && el.panel.classList.contains("open")) paneliKapat();
  });

  yukle();
})();
