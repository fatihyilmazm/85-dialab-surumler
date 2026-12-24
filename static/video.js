// 85 Dialab: Video (0.85.0). Kullanıcı sohbet kutusundaki "🎞 Video"ya bir video dosyası verir; sayfa onu BU tarayıcıda açar,
// birkaç kare (JPEG) alır, sesi yerel ses tanımayla yazıya çevirmeyi dener ve yalnız kareleri ve yazıyı sunucuya yollar.
// Video dosyasının kendisi hiçbir yere gitmez. Kareler bir sonraki mesajda Claude ve ChatGPT'ye görüntü olarak, yazı herkese metin olarak gider.
// Model çağrısı ve internet yok. Katı CSP: satır içi betik ve stil yok (video yalnız `media-src blob:` ile yerel dosyadan açılır).
// app.js'ten sonra yüklenir; onun api() ve localVoice, local değişkenlerini kullanır. Ses okunamazsa bunu açıkça söyler, zorlamaz.
(() => {
  "use strict";

  const KARE_ALT = 4;
  const KARE_UST = 10;
  const UZUN_KENAR = 640; // kareler bu piksele küçültülür (görüntü sayısı değil, boyutu belirler)
  const KALITELER = [0.72, 0.55, 0.4];
  const KARE_BAYT = 280 * 1024; // sunucunun sınırı 300 KB
  const SES_MAX_SN = 120; // en çok ilk iki dakikanın konuşması yazıya çevrilir
  const SES_DOSYA_MAX = 400 * 1024 * 1024; // bundan büyük dosyanın sesi çözülmez (bellek)
  const SES_ORNEK = 16000;
  const SES_PARCA = 16000; // 1 sn'lik parça = 32000 bayt (sunucunun sınırı 64 KB)
  const SES_BEKLEME_MS = 250; // gerçek zamanın 4 katı hız: Apple'ın tanıması yetişsin
  const SES_SON_BEKLEME_MS = 4500;
  const SES_TOPLAM_SON_MS = 25000;
  const DOKUM_MAX = 6000;

  const t = (key, ...vals) => (window.DIL ? window.DIL.t(key, ...vals) : key.replace(/\{(\d+)\}/g, (_, i) => String(vals[Number(i)])));

  // ---- Saf yardımcılar (testler bunları doğrudan çağırır) ----

  function kareZamanlari(sure) {
    if (!Number.isFinite(sure) || sure <= 0) return [0];
    const adet = Math.min(KARE_UST, Math.max(KARE_ALT, Math.round(sure / 3)));
    const out = [];
    for (let i = 0; i < adet; i += 1) out.push(Math.round(((i + 0.5) / adet) * sure * 100) / 100);
    return out;
  }

  function sureYaz(saniye) {
    const toplam = Math.max(0, Math.round(Number(saniye) || 0));
    return `${Math.floor(toplam / 60)}:${String(toplam % 60).padStart(2, "0")}`;
  }

  // Float32 (-1..1) örnekleri 16 bit, küçük-endian bayta çevirir (Mac'in ses tanıma yardımcısı bunu bekler).
  function pcm16(ornekler) {
    const out = new Int16Array(ornekler.length);
    for (let i = 0; i < ornekler.length; i += 1) {
      const v = Math.max(-1, Math.min(1, ornekler[i]));
      out[i] = v < 0 ? Math.round(v * 32768) : Math.round(v * 32767);
    }
    return new Uint8Array(out.buffer);
  }

  function parcala(bayt, parcaOrnek) {
    const boy = parcaOrnek * 2;
    const out = [];
    for (let at = 0; at < bayt.length; at += boy) out.push(bayt.subarray(at, Math.min(bayt.length, at + boy)));
    return out;
  }

  // Yerel ses tanımanın olaylarından yazı çıkarır. "kismi": bir istekte o ana kadarki TÜM yazı (öncekinin yerine geçer);
  // "kesin": o isteğin sonu (yazıya eklenir, yenisi başlar). Yazı birden kısalırsa (tanıma baştan başladı) önceki parça korunur.
  function dokumBirlestir(olaylar) {
    const bitmis = [];
    let akan = "";
    for (const olay of olaylar || []) {
      const metin = typeof olay.m === "string" ? olay.m.trim() : "";
      if (olay.t === "kesin") {
        if (metin) bitmis.push(metin);
        akan = "";
      } else if (olay.t === "kismi" && metin) {
        if (akan && metin.length < akan.length * 0.6 && !akan.startsWith(metin)) bitmis.push(akan);
        akan = metin;
      }
    }
    if (akan) bitmis.push(akan);
    return bitmis.join(" ").replace(/\s+/g, " ").trim().slice(0, DOKUM_MAX);
  }

  window.VideoBak = { kareZamanlari, sureYaz, pcm16, parcala, dokumBirlestir, KARE_ALT, KARE_UST, SES_MAX_SN };

  const $ = (selector) => document.querySelector(selector);
  const el = {
    ekle: $("#videoAttach"),
    girdi: $("#videoInput"),
    chip: $("#videoChip"),
    ad: $("#videoName"),
    olcu: $("#videoMeta"),
    kaldir: $("#videoRemove"),
    not: $("#videoNot"),
  };
  if (!el.ekle || !el.girdi) return; // sayfa yok (testler): yalnız yukarıdaki yardımcılar kullanılır

  let mesgul = false;
  let son = null;

  const bekle = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function not(metin, hata = false) {
    el.not.hidden = !metin;
    el.not.textContent = metin || "";
    el.not.classList.toggle("error", Boolean(hata));
  }

  function ciz(durum) {
    son = durum;
    el.ekle.hidden = !durum.uygun;
    const var_ = Boolean(durum.uygun && durum.var);
    el.chip.hidden = !var_;
    el.ekle.textContent = var_ ? t("🎞 Videoyu değiştir") : t("🎞 Video");
    if (!var_) {
      el.ad.textContent = "";
      el.olcu.textContent = "";
      return;
    }
    const ses = durum.ses === "tamam" ? t("ses yazıldı") : durum.ses === "yok" ? t("konuşma yok") : t("ses okunmadı");
    el.ad.textContent = durum.ad;
    el.ad.title = durum.ad;
    el.olcu.textContent = t("{0} · {1} kare · {2}", sureYaz(durum.sure), durum.kare, ses);
    el.chip.title = t("Bir sonraki mesajda {0} bu kareleri görür; yazı herkese gider. Mesajdan sonra silinir.", (durum.gorecek || []).join(" ve "));
  }

  async function yenile() {
    if (mesgul || document.visibilityState === "hidden") return;
    try {
      ciz(await api("/api/video"));
    } catch {
      /* sunucu yanıt vermedi: eski görünüm kalır */
    }
  }

  // ---- Kareler ----

  function videoAc(dosya) {
    return new Promise((resolve, reject) => {
      const video = document.createElement("video");
      const adres = URL.createObjectURL(dosya);
      const bitir = (hata) => {
        clearTimeout(zaman);
        if (hata) {
          URL.revokeObjectURL(adres);
          reject(hata);
        } else {
          resolve({ video, adres });
        }
      };
      const zaman = setTimeout(() => bitir(new Error(t("Video açılamadı (çok uzun sürdü)."))), 20000);
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.onerror = () => bitir(new Error(t("Bu video tarayıcıda açılmadı. .mp4 (H.264) ya da .mov dene.")));
      video.onloadeddata = () => bitir(null);
      video.src = adres;
    });
  }

  function kareAl(video, zaman) {
    return new Promise((resolve, reject) => {
      const zamanAsimi = setTimeout(() => reject(new Error(t("Videoda kare alınamadı."))), 10000);
      video.onseeked = () => {
        clearTimeout(zamanAsimi);
        const olcek = Math.min(1, UZUN_KENAR / Math.max(video.videoWidth, video.videoHeight, 1));
        const tuval = document.createElement("canvas");
        tuval.width = Math.max(1, Math.round(video.videoWidth * olcek));
        tuval.height = Math.max(1, Math.round(video.videoHeight * olcek));
        tuval.getContext("2d").drawImage(video, 0, 0, tuval.width, tuval.height);
        let veri = "";
        for (const kalite of KALITELER) {
          veri = tuval.toDataURL("image/jpeg", kalite).split(",")[1] || "";
          if (veri.length * 0.75 <= KARE_BAYT) break;
        }
        veri ? resolve(veri) : reject(new Error(t("Videoda kare alınamadı.")));
      };
      video.currentTime = Math.min(zaman, Math.max(0, (video.duration || zaman) - 0.05));
    });
  }

  // ---- Ses: dosyanın sesini tarayıcıda çöz, 16 kHz'e indir, Mac'in yerel ses tanımasına ver ----

  async function sesYaz(dosya, ilerle) {
    const durum = await api("/api/ses").catch(() => null);
    if (!durum || !durum.mac) return { ses: "okunmadi", not: t("yerel ses tanıma yalnız Mac'te çalışır") };
    if (!durum.kurulu) return { ses: "okunmadi", not: t("yerel ses tanıma kurulu değil (Ayarlar › Ses)") };
    if (durum.yetki !== "authorized") return { ses: "okunmadi", not: t("konuşma tanıma izni verilmemiş (Ayarlar › Ses)") };
    if ((typeof local !== "undefined" && local.active) || (typeof localVoice !== "undefined" && localVoice.calisiyor)) {
      return { ses: "okunmadi", not: t("mikrofon açıkken ses okunmadı") };
    }
    if (dosya.size > SES_DOSYA_MAX) return { ses: "okunmadi", not: t("dosya çok büyük, ses çözülmedi") };
    const Baglam = window.AudioContext || window.webkitAudioContext;
    const Cevrimdisi = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!Baglam || !Cevrimdisi) return { ses: "okunmadi", not: t("bu tarayıcı sesi çözemiyor") };

    ilerle(t("Videonun sesi çözülüyor…"));
    let ornekler;
    let sure;
    const baglam = new Baglam();
    try {
      const tampon = await dosya.arrayBuffer();
      const ses = await new Promise((resolve, reject) => baglam.decodeAudioData(tampon, resolve, reject));
      sure = ses.duration;
      const uzunluk = Math.max(1, Math.ceil(Math.min(sure, SES_MAX_SN) * SES_ORNEK));
      const hedef = new Cevrimdisi(1, uzunluk, SES_ORNEK);
      const kaynak = hedef.createBufferSource();
      kaynak.buffer = ses;
      kaynak.connect(hedef.destination);
      kaynak.start(0);
      ornekler = (await hedef.startRendering()).getChannelData(0);
    } catch {
      return { ses: "okunmadi", not: t("videonun sesi çözülemedi (ses olmayabilir)") };
    } finally {
      baglam.close().catch(() => {});
    }
    let tepe = 0;
    for (let i = 0; i < ornekler.length; i += 97) tepe = Math.max(tepe, Math.abs(ornekler[i]));
    if (tepe < 0.003) return { ses: "yok", not: "" };

    const parcalar = parcala(pcm16(ornekler), SES_PARCA);
    let baslangic;
    try {
      baslangic = await api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "baslat" }) });
    } catch (error) {
      return { ses: "okunmadi", not: t("yerel ses tanıma açılmadı") };
    }
    const olaylar = [];
    let sonN = baslangic.son || 0;
    let sonYeni = Date.now();
    let olumcul = false;
    const topla = async () => {
      const veri = await api(`/api/ses/olay?son=${sonN}`);
      for (const olay of veri.olaylar || []) {
        sonN = Math.max(sonN, olay.n);
        if (olay.t === "kismi" || olay.t === "kesin") {
          olaylar.push(olay);
          sonYeni = Date.now();
        } else if (olay.olumcul) {
          olumcul = true;
        }
      }
    };
    try {
      for (let i = 0; i < parcalar.length && !olumcul; i += 1) {
        await api("/api/ses/veri", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: parcalar[i] });
        ilerle(t("Konuşma yazıya çevriliyor… {0}/{1}", i + 1, parcalar.length));
        await bekle(SES_BEKLEME_MS);
        if (i % 4 === 3) await topla();
      }
      const bitis = Date.now() + SES_TOPLAM_SON_MS;
      sonYeni = Date.now();
      while (!olumcul && Date.now() < bitis && Date.now() - sonYeni < SES_SON_BEKLEME_MS) {
        await bekle(500);
        await topla();
      }
    } catch {
      olumcul = true;
    } finally {
      api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "dur" }) }).catch(() => {});
    }
    const yazi = dokumBirlestir(olaylar);
    if (!yazi) return olumcul ? { ses: "okunmadi", not: t("ses tanıma yarıda kesildi") } : { ses: "yok", not: "" };
    return { ses: "tamam", not: "", konusma: yazi, kesik: sure > SES_MAX_SN };
  }

  // ---- Akış ----

  async function videoEkle(dosya) {
    if (!dosya || mesgul) return;
    mesgul = true;
    el.ekle.disabled = true;
    not(t("Video açılıyor…"));
    let acik = null;
    try {
      acik = await videoAc(dosya);
      const { video } = acik;
      const zamanlar = kareZamanlari(video.duration);
      const kareler = [];
      for (let i = 0; i < zamanlar.length; i += 1) {
        not(t("Kareler alınıyor… {0}/{1}", i + 1, zamanlar.length));
        kareler.push({ t: zamanlar[i], jpg: await kareAl(video, zamanlar[i]) });
      }
      const ses = await sesYaz(dosya, (metin) => not(metin));
      not(t("Odaya veriliyor…"));
      const durum = await api("/api/video", {
        method: "POST",
        body: JSON.stringify({
          islem: "ekle", ad: dosya.name, sure: video.duration, genislik: video.videoWidth, yukseklik: video.videoHeight,
          kareler, ses: ses.ses, ses_not: ses.not, konusma: ses.konusma || "", kesik: Boolean(ses.kesik),
        }),
      });
      ciz(durum);
      const sesCumle = ses.ses === "tamam" ? t("Konuşma da yazıldı.") : ses.ses === "yok" ? t("Videoda konuşma bulunamadı.") : t("Ses okunmadı: {0}.", ses.not);
      not(t("Video hazır: {0} kare. {1} Şimdi mesajını yaz; kareler o mesajla gider.", kareler.length, sesCumle));
    } catch (hata) {
      not(hata.message || t("Video eklenemedi."), true);
    } finally {
      if (acik) {
        acik.video.removeAttribute("src");
        acik.video.load();
        URL.revokeObjectURL(acik.adres);
      }
      mesgul = false;
      el.ekle.disabled = false;
      el.girdi.value = "";
    }
  }

  el.ekle.addEventListener("click", () => el.girdi.click());
  el.girdi.addEventListener("change", () => videoEkle(el.girdi.files[0]));
  el.kaldir.addEventListener("click", async () => {
    try {
      ciz(await api("/api/video", { method: "POST", body: JSON.stringify({ islem: "sil" }) }));
      not("");
    } catch (hata) {
      not(hata.message, true);
    }
  });
  const gonderForm = $("#composer");
  if (gonderForm) gonderForm.addEventListener("submit", () => setTimeout(yenile, 1500));
  document.addEventListener("visibilitychange", yenile);
  setInterval(yenile, 5000);
  yenile();
})();
