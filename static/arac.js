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
  const CALISTIR_YAZI = "Çalıştır";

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
    kutu.append(baslik, meslek);
    const apiBilgi = arac.api || null;
    let kullanim = null;
    if (apiBilgi) {
      const net = document.createElement("small");
      net.className = "as-note";
      net.textContent = "İnternete çıkar, her istek ücretlidir.";
      kullanim = document.createElement("small");
      kullanim.className = "as-note";
      kutu.append(net, durum, kullanim);
    } else {
      kutu.append(durum);
    }

    // 0.74.1: klasör yolu yazmadan, iki kutu işaretlemeden bağlanır; mesajda adı geçince de kendiliğinden bağlanır.
    const klasorlu = arac.uc === "komut" || arac.uc === "dosya" || arac.uc === "eklenti";
    let oto = null;
    if (klasorlu) {
      const hazirla = dugmeYap("Hazırla ve bu projede aç");
      const hazirlaSag = document.createElement("span");
      hazirlaSag.className = "version-actions";
      hazirlaSag.append(hazirla);
      kutu.append(satirYap("Kolay bağlantı", "Ev klasöründe düz bir çalışma klasörü kurar, aracı açar ve bu projeye işaretler. Başka bir şey yapman gerekmez.", hazirlaSag));
      hazirla.addEventListener("click", () => ayarYaz({ arac: arac.id, hazirla: true }));
      oto = onayKutusu(arac.ad, "Gerektiğinde kendiliğinden bağla");
      kutu.append(satirYap("Kendiliğinden bağla", "Bir mesajda bu aracın adı geçince araç o proje için kendiliğinden bağlanır. Program yine yalnız senin onayınla çalışır.", oto.span, "label"));
    }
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

    const ek = apiBilgi ? apiSatirlari(kutu, arac, apiBilgi) : {};
    if (arac.uc === "eklenti") {
      const paket = dugmeYap("Paketi hazırla");
      const paketSag = document.createElement("span");
      paketSag.className = "version-actions";
      paketSag.append(paket);
      const paketNot = document.createElement("small");
      paketNot.className = "as-note";
      const paketSol = satirYap("Premiere eklentisi", "Premiere'i kapat, hazırlanan .ccx dosyasına çift tıkla, Creative Cloud'da Install'a bas. Sonra Premiere'de Window > UXP Plugins > Dialab panelini aç ve açık bırak.", paketSag);
      paketSol.firstChild.append(paketNot);
      kutu.append(paketSol);
      paket.addEventListener("click", () => paketHazirla(paket, paketNot));
    }

    // Elle kapatan, aracın mesajda adı geçince yeniden açılmasını istemez.
    acik.input.addEventListener("change", () => ayarYaz(acik.input.checked ? { arac: arac.id, acik: true } : { arac: arac.id, acik: false, oto: false }));
    if (oto) oto.input.addEventListener("change", () => ayarYaz({ arac: arac.id, oto: oto.input.checked }));
    konu.input.addEventListener("change", () => ayarYaz({ arac: arac.id, bu_konu: konu.input.checked }));
    klasorKaydet.addEventListener("click", () => ayarYaz({ arac: arac.id, klasor: klasorGiris.value }));
    oku.addEventListener("click", () => durumOku(arac, oku, okuNot));
    return { kutu, durum, kullanim, acik: acik.input, konu: konu.input, oto: oto && oto.input, klasor: klasorGiris, arac, ...ek };
  }

  function dugmeYap(yazi) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost-button small";
    button.textContent = yazi;
    return button;
  }

  function sayiGirisi(ad, enAz, enCok, adim) {
    const giris = document.createElement("input");
    giris.className = "as-input";
    giris.type = "number";
    giris.min = String(enAz);
    giris.max = String(enCok);
    giris.step = String(adim);
    giris.autocomplete = "off";
    giris.setAttribute("aria-label", ad);
    return giris;
  }

  // API araçları (Higgsfield, Magnific): anahtar kutuları, günlük tavan ve tahmini ücret. Anahtar sunucuya yazılır ve kutu hemen boşaltılır;
  // sunucu anahtarı hiçbir zaman geri göndermez (yalnız var/yok).
  function apiSatirlari(kutu, arac, bilgi) {
    const anahtarlar = {};
    for (const alan of bilgi.alanlar) {
      const giris = document.createElement("input");
      giris.className = "as-input";
      giris.type = "password";
      giris.maxLength = 300;
      giris.autocomplete = "off";
      giris.spellcheck = false;
      giris.setAttribute("aria-label", `${arac.ad} ${alan.etiket}`);
      const kaydet = dugmeYap("Kaydet");
      const sil = dugmeYap("Sil");
      const sag = document.createElement("span");
      sag.className = "version-actions";
      sag.append(giris, " ", kaydet, " ", sil);
      kutu.append(satirYap(alan.etiket, "Yalnız bu bilgisayarda durur; ekranda geri gösterilmez.", sag));
      kaydet.addEventListener("click", async () => {
        if (await anahtarYaz(arac.id, alan.ad, giris.value)) giris.value = "";
      });
      sil.addEventListener("click", async () => {
        if (await anahtarYaz(arac.id, alan.ad, "")) giris.value = "";
      });
      anahtarlar[alan.ad] = giris;
    }
    const tavan = sayiGirisi(`${arac.ad} günlük istek tavanı`, 0, 200, 1);
    const tavanKaydet = dugmeYap("Kaydet");
    const tavanSag = document.createElement("span");
    tavanSag.className = "version-actions";
    tavanSag.append(tavan, " ", tavanKaydet);
    kutu.append(satirYap("Günlük istek tavanı", "Bir günde bu araca en çok bu kadar ücretli istek gider. 0 yazarsan hiç istek gitmez.", tavanSag));
    tavanKaydet.addEventListener("click", () => ayarYaz({ arac: arac.id, tavan: Number(tavan.value) }));
    const ucret = sayiGirisi(`${arac.ad} istek başına tahmini ücret`, 0, 1000, 0.01);
    const ucretKaydet = dugmeYap("Kaydet");
    const ucretSag = document.createElement("span");
    ucretSag.className = "version-actions";
    ucretSag.append(ucret, " ", ucretKaydet);
    kutu.append(satirYap("İstek başına tahmini ücret", "Dolar. Bilmiyorsan 0 bırak. Onay ekranında istek sayısıyla çarpılıp gösterilir; kesin tutar aracın hesabında görünür.", ucretSag));
    ucretKaydet.addEventListener("click", () => ayarYaz({ arac: arac.id, ucret: Number((ucret.value || "0").replace(",", ".")) }));
    return { anahtarlar, tavan, ucret };
  }

  async function anahtarYaz(id, alan, deger) {
    try {
      veri = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "anahtar", arac: id, alan, deger }) });
      ciz();
      ayarSay("Kaydedildi.");
      return true;
    } catch (error) {
      ayarSay(error.message, true);
      return false;
    }
  }

  function ciz() {
    for (const [id, blok] of Object.entries(bloklar)) {
      const a = veri.ayar[id] || {};
      blok.acik.checked = Boolean(a.acik);
      blok.konu.checked = Boolean(a.bu_konu);
      blok.konu.disabled = !a.acik;
      if (blok.oto) blok.oto.checked = a.oto !== false;
      if (document.activeElement !== blok.klasor) blok.klasor.value = a.klasor || "";
      const guncel = veri.katalog.find((k) => k.id === id) || blok.arac;
      if (blok.arac.api) {
        blok.durum.textContent = guncel.kurulu ? "Anahtar kayıtlı." : "Anahtar girilmemiş.";
        blok.kullanim.textContent = `Bugün ${a.bugun || 0}/${a.tavan} istek.`;
        if (document.activeElement !== blok.tavan) blok.tavan.value = String(a.tavan ?? "");
        if (document.activeElement !== blok.ucret) blok.ucret.value = String(a.ucret ?? 0);
      } else if (blok.arac.uc === "dosya") {
        blok.durum.textContent = "Program gerekmez; Dialab dosyayı kendisi yazar.";
      } else if (blok.arac.uc === "eklenti") {
        blok.durum.textContent = "Premiere'in içindeki Dialab eklentisi gerekir (aşağıdan paketi hazırla).";
      } else {
        blok.durum.textContent = guncel.kurulu ? "Program bulundu." : "Program bu bilgisayarda bulunamadı.";
      }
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
      if (durum.hazir && arac.api) {
        not.textContent = `Hazır: bugün ${durum.bugun || 0}/${durum.tavan} istek.`;
      } else if (durum.hazir && arac.uc === "dosya") {
        not.textContent = `Hazır: ${(durum.dosyalar || []).length} video okundu.`;
      } else if (durum.hazir && arac.uc === "eklenti") {
        not.textContent = durum.proje ? `Bağlı: açık proje ${durum.proje}.` : "Bağlı: Premiere'de açık proje yok.";
      } else if (durum.hazir) {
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

  async function paketHazirla(dugme, not) {
    dugme.disabled = true;
    not.textContent = "Hazırlanıyor…";
    try {
      const data = await api("/api/arac", { method: "POST", body: JSON.stringify({ islem: "premiere_paket" }) });
      not.textContent = `Hazır: ${data.paket.yol} (çalışma klasörünün içinde).`;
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
      el.calistir.textContent = data.ucretli ? "Onayla ve çalıştır (ücretli)" : CALISTIR_YAZI;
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

  // ---- Bilgisayar işleri: iş klasörünü yalnız kullanıcı seçer (boş = kapalı) ----
  const bilgisayar = {
    klasor: $("#bilgisayarKlasor"),
    durum: $("#bilgisayarDurum"),
    kaydet: $("#bilgisayarKaydet"),
    hazir: $("#bilgisayarHazir"),
    kapat: $("#bilgisayarKapat"),
    motor: $("#bilgisayarMotor"),
    gpt: $("#bilgisayarGpt"),
  };
  let bilgisayarKayitli = "";

  function gptSatiri(data) {
    const gpt = data.gpt || {};
    if (data.motor !== "gpt") return "Claude yapar. GPT seçersen ChatGPT hakkından düşer.";
    if (!gpt.kurulu) return "GPT için Codex kurulu değil: Yapay zekâ bağlantıları'ndan bağla.";
    if (gpt.giris === "girissiz") return "GPT girişi yok: Yapay zekâ bağlantıları'ndan giriş yap.";
    if (gpt.limit) return "GPT'nin hakkı dolu; açılınca yeniden iste. İş Claude'a geçmez.";
    return "GPT seçili: Codex kurulu. Her işten önce klasör sınırı denenir; kurulamazsa iş başlamaz.";
  }

  function bilgisayarCiz(data) {
    bilgisayarKayitli = data.klasor || "";
    bilgisayar.klasor.value = bilgisayarKayitli;
    bilgisayar.kapat.disabled = !data.klasor;
    bilgisayar.motor.value = data.motor === "gpt" ? "gpt" : "claude";
    bilgisayar.gpt.textContent = gptSatiri(data);
    bilgisayar.durum.textContent = data.sorun || (data.klasor ? "Açık. Şef'e işi söyle." : "Kapalı. Bir klasör seç.");
  }

  async function bilgisayarIstek(body) {
    if (!bilgisayar.klasor) return;
    try {
      bilgisayarCiz(await api("/api/bilgisayar", body ? { method: "POST", body: JSON.stringify(body) } : undefined));
      if (body) ayarSay("Kaydedildi.");
    } catch (error) {
      ayarSay(error.message, true);
    }
  }

  if (bilgisayar.klasor) {
    bilgisayar.kaydet.addEventListener("click", () => bilgisayarIstek({ islem: "ayar", klasor: bilgisayar.klasor.value, motor: bilgisayar.motor.value }));
    bilgisayar.motor.addEventListener("change", () => bilgisayarIstek({ islem: "ayar", klasor: bilgisayarKayitli, motor: bilgisayar.motor.value }));
    bilgisayar.hazir.addEventListener("click", () => bilgisayarIstek({ islem: "kur" }));
    bilgisayar.kapat.addEventListener("click", () => bilgisayarIstek({ islem: "kapat" }));
  }

  window.aracAyarYukle = () => {
    yukle();
    bilgisayarIstek();
  };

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
