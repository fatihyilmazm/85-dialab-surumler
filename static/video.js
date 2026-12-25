// 85 Dialab: Video (0.85.0, bağlantı ve sekme 0.89.0). Kullanıcı sohbet kutusundaki "🎞 Video"ya bir video dosyası verir; sayfa onu
// BU tarayıcıda açar, birkaç kare (JPEG) alır, sesi yerel ses tanımayla yazıya çevirmeyi dener ve yalnız kareleri ve yazıyı sunucuya yollar.
// Aynı yola iki kapı daha açıldı (ikisi de yalnız kullanıcının dokunuşuyla): "🖥 Sekmeden izlet" (kullanıcının seçtiği tarayıcı sekmesinden
// canlı kare ve ses) ve "⬇ Bağlantıdan izle" (YouTube, TikTok, Instagram bağlantısı Mac'e indirilir, dosya gibi işlenir ve silinir).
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
  const IZIN_BEKLE_SN = 150; // Mac'in izin penceresi için en çok bu kadar beklenir (yardımcı kendi 120 sn'sinde vazgeçer)
  const EKRAN_MAX_SN = 120; // sekme kaydı en çok bu kadar sürer (konuşma yazıya çevirme sınırıyla aynı)
  const EKRAN_ILK_ARALIK = 3; // sn; kare sayısı KARE_UST'ü aşınca aralık ikiye katlanır, kareler seyrelir
  const INDIR_BEKLE_MS = 1200;
  const INDIR_TOPLAM_MS = 6 * 60 * 1000;
  const VIDEO_SITELER = {
    "youtube.com": "youtube", "www.youtube.com": "youtube", "m.youtube.com": "youtube", "youtu.be": "youtube",
    "tiktok.com": "tiktok", "www.tiktok.com": "tiktok", "m.tiktok.com": "tiktok", "vm.tiktok.com": "tiktok", "vt.tiktok.com": "tiktok",
    "instagram.com": "instagram", "www.instagram.com": "instagram",
  };
  const SITE_AD = { youtube: "YouTube", tiktok: "TikTok", instagram: "Instagram" };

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

  // Mesaj metnindeki ilk desteklenen video bağlantısı ({url, site}) ya da null. Sunucu aynı denetimi daha katı yapar.
  function baglantiBul(metin) {
    const adaylar = String(metin || "").match(/https:\/\/[^\s<>"'`]+/g) || [];
    for (const aday of adaylar) {
      const temiz = aday.replace(/[.,;:!?)\]]+$/, "");
      try {
        const adres = new URL(temiz);
        const site = VIDEO_SITELER[adres.hostname.toLowerCase()];
        if (adres.protocol === "https:" && site && !adres.port && adres.pathname.length > 1) return { url: temiz, site };
      } catch {
        /* adres değil: sıradaki aday */
      }
    }
    return null;
  }

  // Canlı kayıtta kare sayısı KARE_UST'ü aşınca bir atlayarak yarıya iner (eski kareler eşit aralıkla kalır).
  function kareSeyrelt(kareler) {
    return kareler.filter((_, i) => i % 2 === 0);
  }

  // Mac'in konuşma tanıma izni: "tamam", "kapali" (kullanıcı Sistem Ayarları'ndan açar) ya da "sor" (henüz sorulmamış ya da bilinmiyor).
  function yetkiDurumu(yetki) {
    if (yetki === "authorized") return "tamam";
    if (yetki === "denied" || yetki === "restricted") return "kapali";
    return "sor";
  }

  // Yerel ses tanıma bu videoda kullanılabilir mi? Kullanılabilirse null, değilse {ses: "okunmadi", not} (sebep açıkça yazılır).
  // İzin henüz sorulmamışsa ve `sor` açıksa Mac'in KENDİ izin penceresi burada çıkar: kullanıcı videoyu bizzat seçti, yoksa "Ayarlar"a
  // gönderilen kişi çıkmaz sokakta kalıyordu. Kurulum (derleme, Xcode araçları) buradan istenmez; reddedilmiş izin yeniden sorulmaz.
  // `ort`: {istek, ilerle, bekle, mikrofon, sor}; testler sahte verir.
  async function sesHazirMi(ort) {
    const yok = (not) => ({ ses: "okunmadi", not });
    let durum = await ort.istek("/api/ses").catch(() => null);
    if (!durum || !durum.mac) return yok(t("yerel ses tanıma yalnız Mac'te çalışır"));
    if (!durum.kurulu) return yok(t("yerel ses tanıma kurulu değil (Ayarlar › Ses)"));
    if (ort.mikrofon()) return yok(t("mikrofon açıkken ses okunmadı"));
    let karar = yetkiDurumu(durum.yetki);
    if (karar === "sor" && ort.sor) {
      ort.ilerle(t("Mac'te çıkan pencerede Konuşma Tanıma için İzin Ver'e bas…"));
      try {
        durum = await ort.istek("/api/ses", { method: "POST", body: JSON.stringify({ islem: "izin" }) });
        for (let i = 0; i < IZIN_BEKLE_SN && durum.kuruluyor; i += 1) {
          await ort.bekle(1000);
          durum = await ort.istek("/api/ses");
        }
      } catch (hata) {
        return yok(String((hata && hata.message) || t("izin istenemedi")).slice(0, 200));
      }
      karar = yetkiDurumu(durum.yetki);
    }
    if (karar === "tamam") return null;
    if (karar === "kapali") {
      return yok(t("Mac'te Konuşma Tanıma izni kapalı (Sistem Ayarları › Gizlilik ve Güvenlik › Konuşma Tanıma'dan Terminal'e ya da 85 Dialab'a izin ver)"));
    }
    if (!ort.sor) return yok(t("konuşma tanıma izni henüz verilmemiş (🎞 Video ile bir dosya ekle, Mac izni sorar; ya da Ayarlar › Ses)"));
    return yok(String(durum.hata || t("konuşma tanıma izni verilmedi (Mac'te çıkan pencerede İzin Ver'e basılmadı ya da pencere çıkmadı)")).slice(0, 200));
  }

  window.VideoBak = { kareZamanlari, sureYaz, pcm16, parcala, dokumBirlestir, baglantiBul, kareSeyrelt, yetkiDurumu, sesHazirMi, KARE_ALT, KARE_UST, SES_MAX_SN };

  const $ = (selector) => document.querySelector(selector);
  const el = {
    ekle: $("#videoAttach"),
    girdi: $("#videoInput"),
    chip: $("#videoChip"),
    ad: $("#videoName"),
    olcu: $("#videoMeta"),
    kaldir: $("#videoRemove"),
    not: $("#videoNot"),
    ekran: $("#videoEkran"),
    link: $("#videoLink"),
    linkYazi: $("#videoLinkYazi"),
    indir: $("#videoIndir"),
    iptal: $("#videoIndirIptal"),
    araKaldir: $("#videoAracKaldir"),
    onay: $("#videoOnay"),
    onayYazi: $("#videoOnayYazi"),
    onayEvet: $("#videoOnayEvet"),
    onayHayir: $("#videoOnayHayir"),
    girdiKutu: $("#messageInput"),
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
    el.ekran.hidden = !(durum.uygun && navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia);
    linkGuncelle();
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

  // Oynayan ya da duran bir <video>'nun o anki karesi: uzun kenarı UZUN_KENAR olan JPEG (base64), olmazsa ""
  function kareCiz(video) {
    if (!video.videoWidth || !video.videoHeight) return "";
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
    return veri;
  }

  function kareAl(video, zaman) {
    return new Promise((resolve, reject) => {
      const zamanAsimi = setTimeout(() => reject(new Error(t("Videoda kare alınamadı."))), 10000);
      video.onseeked = () => {
        clearTimeout(zamanAsimi);
        const veri = kareCiz(video);
        veri ? resolve(veri) : reject(new Error(t("Videoda kare alınamadı.")));
      };
      video.currentTime = Math.min(zaman, Math.max(0, (video.duration || zaman) - 0.05));
    });
  }

  // ---- Ses: dosyanın sesini tarayıcıda çöz, 16 kHz'e indir, Mac'in yerel ses tanımasına ver ----

  // Sayfadaki gerçek bağımlılıklarla sesHazirMi. Dosya yolunda izin burada sorulur; canlı sekme yolunda sorulmaz (kayıt başlamış, pencereyi beklemez).
  function sesOnKosul(ilerle) {
    return sesHazirMi({
      istek: api,
      ilerle: ilerle || (() => {}),
      bekle,
      mikrofon: () => (typeof local !== "undefined" && local.active) || (typeof localVoice !== "undefined" && localVoice.calisiyor),
      sor: Boolean(ilerle),
    });
  }

  async function sesYaz(dosya, ilerle) {
    const yok = await sesOnKosul(ilerle);
    if (yok) return yok;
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

  function sesCumlesi(ses) {
    return ses.ses === "tamam" ? t("Konuşma da yazıldı.") : ses.ses === "yok" ? t("Videoda konuşma bulunamadı.") : t("Ses okunmadı: {0}.", ses.not);
  }

  async function videoEkle(dosya, ek = {}) {
    if (!dosya || mesgul) return;
    mesgul = true;
    kilit(true);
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
          islem: "ekle", ad: ek.ad || dosya.name, sure: video.duration, genislik: video.videoWidth, yukseklik: video.videoHeight,
          kareler, ses: ses.ses, ses_not: ses.not, konusma: ses.konusma || "", kesik: Boolean(ses.kesik), kaynak: ek.kaynak || "dosya",
        }),
      });
      ciz(durum);
      not(t("Video hazır: {0} kare. {1} Şimdi mesajını yaz; kareler o mesajla gider.", kareler.length, sesCumlesi(ses)));
    } catch (hata) {
      not(hata.message || t("Video eklenemedi."), true);
    } finally {
      if (acik) {
        acik.video.removeAttribute("src");
        acik.video.load();
        URL.revokeObjectURL(acik.adres);
      }
      mesgul = false;
      kilit(false);
      el.girdi.value = "";
    }
  }

  // Bir iş sürerken ekleme düğmeleri kapanır.
  function kilit(acik) {
    for (const dugme of [el.ekle, el.ekran, el.indir]) if (dugme) dugme.disabled = acik;
  }

  // ---- Sekmeden izlet: kullanıcının seçtiği tarayıcı sekmesinden canlı kare ve ses ----

  // Sekme sesini 16 kHz'e indirip anında yerel ses tanımaya verir (gerçek zamanda); dur() son yazıyı bekler ve sonucu döndürür.
  async function canliSes(akis) {
    if (!akis.getAudioTracks().length) {
      return { dur: async () => ({ ses: "okunmadi", not: t("sekme sesi paylaşılmadı (pencerede 'sekme sesini de paylaş'ı işaretle; Safari bunu veremez)") }) };
    }
    const yok = await sesOnKosul();
    if (yok) return { dur: async () => yok };
    const Baglam = window.AudioContext || window.webkitAudioContext;
    if (!Baglam) return { dur: async () => ({ ses: "okunmadi", not: t("bu tarayıcı sesi çözemiyor") }) };
    let baslangic;
    try {
      baslangic = await api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "baslat" }) });
    } catch {
      return { dur: async () => ({ ses: "okunmadi", not: t("yerel ses tanıma açılmadı") }) };
    }
    const baglam = new Baglam();
    if (baglam.state === "suspended") await baglam.resume().catch(() => {});
    const kaynak = baglam.createMediaStreamSource(new MediaStream(akis.getAudioTracks()));
    const islemci = baglam.createScriptProcessor(4096, 1, 1);
    const sessiz = baglam.createGain();
    sessiz.gain.value = 0; // işlemci bağlı olmazsa bazı tarayıcılar çalıştırmaz; sesi hoparlöre ikinci kez verme
    kaynak.connect(islemci);
    islemci.connect(sessiz);
    sessiz.connect(baglam.destination);
    const olaylar = [];
    let sonN = baslangic.son || 0;
    let sonYeni = Date.now();
    let olumcul = false;
    let tepe = 0;
    let konum = 0;
    let kuyruk = [];
    let bekleyen = 0;
    let gonderiyor = false;
    let acik = true;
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
    const bosalt = async () => {
      if (gonderiyor) return;
      gonderiyor = true;
      try {
        while (bekleyen > 0 && !olumcul) {
          const al = Math.min(bekleyen, 30000); // en çok 60 KB (sunucu sınırı 64 KB)
          const birlesik = new Float32Array(al);
          let yer = 0;
          while (yer < al) {
            const bas = kuyruk[0];
            const n = Math.min(bas.length, al - yer);
            birlesik.set(bas.subarray(0, n), yer);
            yer += n;
            if (n === bas.length) kuyruk.shift();
            else kuyruk[0] = bas.subarray(n);
          }
          bekleyen -= al;
          await api("/api/ses/veri", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: pcm16(birlesik) });
        }
      } catch {
        olumcul = true;
      } finally {
        gonderiyor = false;
      }
    };
    islemci.onaudioprocess = (olay) => {
      if (!acik) return;
      const girdi = olay.inputBuffer.getChannelData(0);
      for (let i = 0; i < girdi.length; i += 97) tepe = Math.max(tepe, Math.abs(girdi[i]));
      const oran = baglam.sampleRate / SES_ORNEK;
      const cikis = [];
      let yer = konum;
      while (yer + oran <= girdi.length) {
        const bas = Math.floor(yer);
        const son = Math.max(bas + 1, Math.min(girdi.length, Math.floor(yer + oran)));
        let toplam = 0;
        for (let j = bas; j < son; j += 1) toplam += girdi[j];
        cikis.push(toplam / (son - bas));
        yer += oran;
      }
      konum = Math.max(0, yer - girdi.length);
      if (!cikis.length) return;
      kuyruk.push(Float32Array.from(cikis));
      bekleyen += cikis.length;
      if (bekleyen >= SES_PARCA / 2) bosalt();
    };
    const zamanlayici = setInterval(() => topla().catch(() => { olumcul = true; }), 1500);
    return {
      dur: async () => {
        acik = false;
        clearInterval(zamanlayici);
        try {
          islemci.disconnect();
          kaynak.disconnect();
        } catch {
          /* zaten ayrılmış */
        }
        baglam.close().catch(() => {});
        try {
          await bosalt();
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
        if (tepe < 0.003) return { ses: "yok", not: "" };
        const yazi = dokumBirlestir(olaylar);
        if (!yazi) return olumcul ? { ses: "okunmadi", not: t("ses tanıma yarıda kesildi") } : { ses: "yok", not: "" };
        return { ses: "tamam", not: "", konusma: yazi };
      },
    };
  }

  let kayit = null; // sürüyorsa { dur() }: "Bitir"e basınca ya da süre dolunca kaydı bitirir

  async function ekranIzlet() {
    if (kayit) {
      kayit.dur();
      return;
    }
    if (mesgul) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
      not(t("Bu tarayıcı ekran paylaşımını desteklemiyor."), true);
      return;
    }
    let akis;
    try {
      // Yalnız sekme ve pencere önerilir (tüm ekran seçeneği gizlenir); sekme sesi istenir. Bilinmeyen seçenekleri tarayıcı yok sayar.
      akis = await navigator.mediaDevices.getDisplayMedia({
        video: { displaySurface: "browser" }, audio: true, selfBrowserSurface: "exclude", monitorTypeSurfaces: "exclude", systemAudio: "exclude",
      });
    } catch (hata) {
      not(hata && hata.name === "NotAllowedError" ? t("Paylaşım izni verilmedi.") : t("Ekran paylaşımı başlatılamadı."), true);
      return;
    }
    mesgul = true;
    kilit(true);
    el.ekran.disabled = false; // "Bitir" olarak kalır
    el.ekran.textContent = t("⏹ Bitir");
    const izle = document.createElement("video");
    izle.muted = true;
    izle.playsInline = true;
    izle.srcObject = akis;
    try {
      await izle.play();
      const ses = await canliSes(akis);
      let kareler = [];
      let aralik = EKRAN_ILK_ARALIK;
      let sonraki = 1;
      let gecen = 0;
      let bitirildi = false;
      const baslangic = Date.now();
      const kareYakala = () => {
        const veri = kareCiz(izle);
        if (!veri) return;
        kareler.push({ t: Math.round(gecen * 10) / 10, jpg: veri });
        if (kareler.length > KARE_UST) {
          kareler = kareSeyrelt(kareler);
          aralik *= 2;
        }
        sonraki = gecen + aralik;
      };
      await new Promise((tamam) => {
        const bitir = () => {
          if (bitirildi) return;
          bitirildi = true;
          clearInterval(sayac);
          tamam();
        };
        kayit = { dur: bitir };
        const sesNotu = akis.getAudioTracks().length ? t("sekme sesi var") : t("sekme sesi yok");
        const sayac = setInterval(() => {
          gecen = (Date.now() - baslangic) / 1000;
          if (gecen >= sonraki) kareYakala();
          not(t("Sekme kaydediliyor: {0} · {1} kare · {2}. Video bitince 'Bitir'e bas.", sureYaz(gecen), kareler.length, sesNotu));
          if (gecen >= EKRAN_MAX_SN) bitir();
        }, 500);
        akis.getVideoTracks()[0].addEventListener("ended", bitir);
      });
      gecen = (Date.now() - baslangic) / 1000;
      if (!kareler.length || gecen - kareler[kareler.length - 1].t >= 1) kareYakala();
      for (const iz of akis.getTracks()) iz.stop();
      if (!kareler.length) throw new Error(t("Sekmeden kare alınamadı (siyah ya da boş görünüyor)."));
      not(t("Konuşma yazıya çevriliyor…"));
      const sonuc = await ses.dur();
      not(t("Odaya veriliyor…"));
      const durum = await api("/api/video", {
        method: "POST",
        body: JSON.stringify({
          islem: "ekle", ad: t("Sekmeden izlenen video"), sure: gecen, genislik: izle.videoWidth, yukseklik: izle.videoHeight, kareler,
          ses: sonuc.ses, ses_not: sonuc.not, konusma: sonuc.konusma || "", kesik: gecen >= EKRAN_MAX_SN, kaynak: "ekran",
        }),
      });
      ciz(durum);
      not(t("Video hazır: {0} kare. {1} Şimdi mesajını yaz; kareler o mesajla gider.", kareler.length, sesCumlesi(sonuc)));
    } catch (hata) {
      for (const iz of akis.getTracks()) iz.stop();
      not(hata.message || t("Video eklenemedi."), true);
    } finally {
      kayit = null;
      izle.srcObject = null;
      mesgul = false;
      kilit(false);
      el.ekran.textContent = t("🖥 Sekmeden izlet");
    }
  }

  // ---- Bağlantıdan izle: YouTube, TikTok, Instagram bağlantısı (yt-dlp, yalnız kullanıcının dokunuşuyla) ----

  let aracDurum = null;

  async function aracYenile() {
    try {
      aracDurum = await api("/api/video/baglanti");
    } catch {
      aracDurum = null;
    }
    el.araKaldir.hidden = !(aracDurum && aracDurum.kurulu && aracDurum.durum === "bos");
    return aracDurum;
  }

  function linkGuncelle() {
    const bulunan = el.girdiKutu ? baglantiBul(el.girdiKutu.value) : null;
    const goster = Boolean(bulunan && son && son.uygun);
    const eski = !el.link.hidden;
    el.link.hidden = !goster;
    if (!goster) return;
    el.linkYazi.textContent = t("{0} bağlantısı var:", SITE_AD[bulunan.site]);
    if (!eski) aracYenile();
  }

  function onayIste() {
    return new Promise((tamam) => {
      el.onay.hidden = false;
      const kapat = (evet) => {
        el.onay.hidden = true;
        el.onayEvet.onclick = null;
        el.onayHayir.onclick = null;
        tamam(evet);
      };
      el.onayYazi.textContent = t("Bağlantıdaki videoyu indirmek için yt-dlp adlı açık kaynak program bu Mac'e kurulacak (github.com'dan, yaklaşık 40 MB, yalnız Dialab'ın klasörüne). Sitelerin kullanım kuralları indirmeyi kısıtlayabilir; yalnız senin verdiğin bağlantı, senin her dokunuşunda indirilir. Giriş bilgisi ya da çerez kullanılmaz: Instagram çoğu zaman giriş ister, o zaman 🖥 Sekmeden izlet kullanılır. Video bu bilgisayardan çıkmaz.");
      el.onayEvet.onclick = () => kapat(true);
      el.onayHayir.onclick = () => kapat(false);
    });
  }

  // Sunucuda bir iş (kur ya da indir) başlatır ve bitene kadar bekler; hata olursa sunucunun sade cümlesiyle fırlatır.
  async function aracIsi(govde) {
    let d = await api("/api/video/baglanti", { method: "POST", body: JSON.stringify({ ...govde, onay: true }) });
    const bitis = Date.now() + INDIR_TOPLAM_MS;
    while ((d.durum === "kuruluyor" || d.durum === "iniyor") && Date.now() < bitis) {
      await bekle(INDIR_BEKLE_MS);
      d = await api("/api/video/baglanti");
    }
    if (d.durum === "hata") throw new Error(d.mesaj || t("Video indirilemedi."));
    return d;
  }

  async function baglantidanIzle() {
    const bulunan = el.girdiKutu ? baglantiBul(el.girdiKutu.value) : null;
    if (!bulunan || mesgul) return;
    mesgul = true;
    kilit(true);
    el.iptal.hidden = false;
    try {
      let d = (await aracYenile()) || {};
      if (!d.destek) throw new Error(t("Bu bilgisayarda indirme aracı yok. 🖥 Sekmeden izlet'i kullan."));
      if (!d.kurulu) {
        if (!(await onayIste())) {
          not("");
          return;
        }
        not(t("yt-dlp kuruluyor…"));
        await aracIsi({ islem: "kur" });
      }
      not(t("{0} videosu indiriliyor… (en çok birkaç dakika)", SITE_AD[bulunan.site]));
      d = await aracIsi({ islem: "indir", url: bulunan.url });
      not(t("Video alınıyor…"));
      const yanit = await fetch("/api/video/indirilen");
      if (!yanit.ok) throw new Error(t("İndirilen video alınamadı."));
      const parca = await yanit.blob();
      const uzanti = parca.type === "video/webm" ? ".webm" : parca.type === "video/quicktime" ? ".mov" : ".mp4";
      const dosya = new File([parca], `${SITE_AD[bulunan.site]}${uzanti}`, { type: parca.type });
      api("/api/video/baglanti", { method: "POST", body: JSON.stringify({ islem: "temizle" }) }).catch(() => {});
      mesgul = false;
      await videoEkle(dosya, { kaynak: "baglanti", ad: t("{0} videosu", SITE_AD[bulunan.site]) });
    } catch (hata) {
      not(hata.message || t("Video indirilemedi."), true);
      api("/api/video/baglanti", { method: "POST", body: JSON.stringify({ islem: "temizle" }) }).catch(() => {});
    } finally {
      el.iptal.hidden = true;
      mesgul = false;
      kilit(false);
      aracYenile();
    }
  }

  el.ekle.addEventListener("click", () => el.girdi.click());
  el.ekran.addEventListener("click", ekranIzlet);
  el.indir.addEventListener("click", baglantidanIzle);
  el.iptal.addEventListener("click", () => {
    api("/api/video/baglanti", { method: "POST", body: JSON.stringify({ islem: "iptal" }) }).catch(() => {});
  });
  el.araKaldir.addEventListener("click", async () => {
    try {
      await api("/api/video/baglanti", { method: "POST", body: JSON.stringify({ islem: "kaldir", onay: true }) });
      not(t("yt-dlp kaldırıldı."));
    } catch (hata) {
      not(hata.message, true);
    }
    aracYenile();
  });
  if (el.girdiKutu) el.girdiKutu.addEventListener("input", linkGuncelle);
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
