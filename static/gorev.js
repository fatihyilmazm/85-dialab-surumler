// 85 Dialab: Claude köprüsü gelen kutusu arayüzü (0.36.0, onaysız çalışma 0.37.0).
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
    ayar: $("#gorevAyar"),
    hepsi: $("#gorevHepsi"),
    gunluk: $("#gorevGunluk"),
    gunlukKaydet: $("#gorevGunlukKaydet"),
    otoDurum: $("#gorevOtoDurum"),
    uyUrl: $("#gorevUyandirUrl"),
    uyJeton: $("#gorevUyandirJeton"),
    uyKaydet: $("#gorevUyandirKaydet"),
    uyDene: $("#gorevUyandirDene"),
    uyDurum: $("#gorevUyandirDurum"),
  };
  if (!el.bar || !el.panel || !el.sablon) return;

  const TUR = { gorev: "Görev", oda_ac: "Oda aç", proje_ac: "Proje aç" };
  const YOKLAMA_MS = 2000;
  const ISIK_YENILE = 15; // her 15 yoklamada (30 sn) bağlı projeler ve son çalışma yeniden okunur; ücretsiz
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
    q(".gorev-oto-not").textContent = item.oto_not || "";
    q(".gorev-oto-not").hidden = !item.oto_not;
    const yanit = q(".gorev-yanit");
    yanit.checked = Boolean(item.yanit);
    q(".gorev-yanit-satir").hidden = item.islem !== "gorev";
    const gonder = q(".gorev-gonder");
    const reddet = q(".gorev-reddet");
    gonder.textContent = dugmeYazisi(item);
    if (item.sirada) {  // onayı verildi, çalışan iş bitince kendiliğinden gidecek: yeniden basmaya gerek yok, Reddet açık kalır
      gonder.textContent = "Sırada";
      gonder.disabled = true;
    }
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
      const sirada = veri.gorevler.some((g) => g.id === item.id && g.sirada);
      if (sirada) mesaj("Sıraya alındı. Çalışan iş bitince kendiliğinden gönderilir; yanıt köprü klasörüne yazılır.");
      else mesaj(item.islem === "gorev" ? "Gönderildi. Ekip çalışıyor; yanıt bitince köprü klasörüne yazılır." : "Tamam, açıldı.");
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
    el.yonet.disabled = false;
    el.ayar.checked = Boolean(veri.ayar);
    el.ayar.disabled = false;
    if (el.hepsi) {
      el.hepsi.checked = Boolean(veri.oto && veri.oto.hepsi);
      el.hepsi.disabled = false;
    }
    el.baglar.replaceChildren();
    otoCiz();
    if (!veri.klasor) {
      // Klasör seçtirmeyiz: bir proje bağlanınca Dialab köprü klasörünü kendisi kurar.
      const not = document.createElement("small");
      not.textContent = "Köprü klasörü, ilk projeyi bağlayınca kendiliğinden kurulur.";
      el.baglar.append(not);
    }
    for (const proje of veri.projeler) {
      const satir = document.createElement("div");
      satir.className = "gorev-proje";
      const etiket = document.createElement("label");
      etiket.className = "check-line";
      const kutu = document.createElement("input");
      kutu.type = "checkbox";
      kutu.className = "gorev-bagli";
      kutu.checked = Boolean(proje.bagli);
      kutu.dataset.id = proje.id;
      kutu.setAttribute("aria-label", proje.ad);
      etiket.append(kutu, document.createTextNode(` ${proje.ad}`));
      const otoEtiket = document.createElement("label");
      otoEtiket.className = "check-line gorev-oto-etiket";
      const otoKutu = document.createElement("input");
      otoKutu.type = "checkbox";
      otoKutu.className = "gorev-oto";
      otoKutu.checked = Boolean(proje.bagli && proje.oto);
      otoKutu.disabled = !proje.bagli;
      otoKutu.dataset.id = proje.id;
      const otoYazi = document.createElement("span");
      otoYazi.textContent = "Onaysız";
      if (proje.gelistirme) otoEtiket.title = "Geliştirme odası uygulamayı ve kodu yönetir. Açarsan Claude'dan gelen görev kartsız başlar; kodun yazılması ve yayını yine Geliştirici'nin testlerinden ve denetiminden geçer.";
      otoEtiket.append(otoKutu, otoYazi);
      const sohbetEtiket = document.createElement("label");
      sohbetEtiket.className = "check-line gorev-oto-etiket";
      sohbetEtiket.title = "Açıkken her tur sonunda köprüye kısa bir özet düşer ve Claude son mesajları isteyebilir. Belgeler gitmez.";
      const sohbetKutu = document.createElement("input");
      sohbetKutu.type = "checkbox";
      sohbetKutu.className = "gorev-sohbet";
      sohbetKutu.checked = Boolean(proje.bagli && proje.sohbet);
      sohbetKutu.disabled = !proje.bagli;
      sohbetKutu.dataset.id = proje.id;
      const sohbetYazi = document.createElement("span");
      sohbetYazi.textContent = "Sohbeti paylaş";
      sohbetEtiket.append(sohbetKutu, sohbetYazi);
      const aynaEtiket = document.createElement("label");
      aynaEtiket.className = "check-line gorev-oto-etiket";
      aynaEtiket.title = "Açıkken bağlı Claude projesi konuşmasının kısa halini bu projenin odasına yazabilir. Model çağrılmaz, çağrı harcanmaz.";
      const aynaKutu = document.createElement("input");
      aynaKutu.type = "checkbox";
      aynaKutu.className = "gorev-ayna";
      aynaKutu.checked = Boolean(proje.bagli && proje.ayna);
      aynaKutu.disabled = !proje.bagli;
      aynaKutu.dataset.id = proje.id;
      const aynaYazi = document.createElement("span");
      aynaYazi.textContent = "Eş oda";
      aynaEtiket.append(aynaKutu, aynaYazi);
      kutu.addEventListener("change", () => {
        otoKutu.disabled = !kutu.checked;
        sohbetKutu.disabled = !kutu.checked;
        aynaKutu.disabled = !kutu.checked;
        if (!kutu.checked) {
          otoKutu.checked = false;
          sohbetKutu.checked = false;
          aynaKutu.checked = false;
        }
        baglarKaydet();
      });
      otoKutu.addEventListener("change", baglarKaydet);
      sohbetKutu.addEventListener("change", baglarKaydet);
      aynaKutu.addEventListener("change", baglarKaydet);
      satir.append(etiket, otoEtiket, sohbetEtiket, aynaEtiket);
      el.baglar.append(satir);
    }
  }

  // Günlük sınır ve bugünkü harcama (Ayarlar): onaysız çalışan görevler hep burada sayılır.
  function otoCiz() {
    if (!el.gunluk) return;
    const oto = veri.oto || { projeler: [], gunluk: 200, bugun: { cagri: 0, say: 0 } };
    if (document.activeElement !== el.gunluk) el.gunluk.value = String(oto.gunluk);
    const bugun = oto.bugun || { cagri: 0, say: 0 };
    if (!oto.projeler.length || oto.gunluk === 0) {
      el.otoDurum.textContent = "Onaysız çalışma kapalı.";
    } else {
      el.otoDurum.textContent = `Bugün onaysız: ${bugun.say} görev, ${bugun.cagri} çağrı (günlük sınır ${oto.gunluk}).`;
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
    const konular = [...el.baglar.querySelectorAll("input.gorev-bagli")].filter((k) => k.checked).map((k) => k.dataset.id);
    const oto = [...el.baglar.querySelectorAll("input.gorev-oto")].filter((k) => k.checked && konular.includes(k.dataset.id)).map((k) => k.dataset.id);
    const sohbet = [...el.baglar.querySelectorAll("input.gorev-sohbet")].filter((k) => k.checked && konular.includes(k.dataset.id)).map((k) => k.dataset.id);
    const ayna = [...el.baglar.querySelectorAll("input.gorev-ayna")].filter((k) => k.checked && konular.includes(k.dataset.id)).map((k) => k.dataset.id);
    const govde = { islem: "baglar", konular, oto, sohbet, ayna, yonet: el.yonet.checked, ayar: el.ayar.checked };
    if (el.hepsi) govde.hepsi = el.hepsi.checked;
    if (el.gunluk && el.gunluk.value !== "") {
      const gunluk = Number(el.gunluk.value);
      if (!Number.isInteger(gunluk) || gunluk < 0 || gunluk > 500) {
        ayarSay("Günlük sınır 0 ile 500 arasında bir sayı olsun.", true);
        return;
      }
      govde.gunluk = gunluk;
    }
    try {
      const once = veri.klasor;
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify(govde) });
      listeCiz();
      baglarCiz();
      kopruOlayi(once);
      ayarSay("Kaydedildi.");
    } catch (error) {
      ayarSay(error.message, true);
      yukle();
    }
  }

  // ---- sohbetin altındaki "Bağla" menüsü: Claude mu Codex mi → projeler → bağla ve talimatı kopyala; durum ışığı -------------
  const bg = {
    dugme: $("#baglaButton"),
    isik: $("#baglaDurum"),
    kutu: $("#baglaBox"),
    not: $("#baglaNot"),
    adim: $("#baglaAdim"),
    claude: $("#baglaClaude"),
    codex: $("#baglaCodex"),
    projeler: $("#baglaProjeler"),
    liste: $("#baglaListe"),
    onay: $("#baglaOnay"),
    paylas: $("#baglaPaylas"),
    geri: $("#baglaVazgec"),
    kapat: $("#baglaKapat"),
    metin: $("#baglaMetin"),
  };
  let bgKim = null;
  let kesBekleyen = null;

  function aktifKonu() {
    return typeof topicsState === "object" && topicsState && topicsState.aktif ? topicsState.aktif.konu : null;
  }

  function zamanYazisi(saniye) {
    const tag = typeof DIL === "object" && DIL && typeof DIL.tag === "function" ? DIL.tag() : "tr-TR";
    return new Date(saniye * 1000).toLocaleString(tag, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  function sonYazisi(proje) {
    return proje.son ? `Son çalışma: ${zamanYazisi(proje.son.t)}` : "Henüz çalışmadı";
  }

  // Düğmenin yanındaki küçük ışık: bu proje bağlı mı, son ne zaman çalıştı. Şef ve Geliştirme odasında görünmez.
  function isikCiz() {
    if (!bg.isik) return;
    const proje = veri.projeler.find((p) => p.id === aktifKonu());
    bg.isik.hidden = !proje || !veri.klasor;
    if (bg.isik.hidden) return;
    bg.isik.classList.toggle("on", proje.bagli);
    const yazi = proje.bagli ? (proje.son ? `Bu proje bağlı. Son çalışma: ${zamanYazisi(proje.son.t)}` : "Bu proje bağlı. Henüz çalışmadı.") : "Bu proje bağlı değil.";
    bg.isik.title = yazi;
    bg.isik.setAttribute("aria-label", yazi);
  }

  async function isikYenile() {
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "liste" }) });
      isikCiz();
    } catch {
      /* sunucu yeniden başlıyor olabilir */
    }
  }

  function baglaCiz() {
    isikCiz();
    const secilebilir = veri.projeler.length > 0;
    let kapali = false;
    if (!secilebilir) {
      bg.not.textContent = "Bağlanabilecek proje yok: Şef uygulamayı yönettiği için bağlanmaz.";
      kapali = true;
    }
    bg.claude.disabled = kapali;
    bg.codex.disabled = kapali;
  }

  function baglaAdimaDon() {
    bgKim = null;
    kesBekleyen = null;
    bg.projeler.hidden = true;
    bg.adim.hidden = false;
    bg.metin.hidden = true;
  }

  function satirKur(proje, aktif) {
    const satir = document.createElement("label");
    satir.className = "bagla-satir";
    const kutu = document.createElement("input");
    kutu.type = "checkbox";
    kutu.dataset.id = proje.id;
    kutu.checked = proje.bagli || proje.id === aktif;
    kutu.disabled = proje.bagli;
    const isik = document.createElement("span");
    isik.className = "bagla-isik" + (proje.bagli ? " on" : "");
    const ad = document.createElement("span");
    ad.className = "bagla-ad";
    ad.textContent = proje.ad;
    const son = document.createElement("small");
    son.className = "bagla-son";
    son.textContent = proje.bagli ? sonYazisi(proje) + (proje.sohbet ? " · sohbet paylaşılıyor" : "") : "Bağlı değil";
    satir.append(kutu, isik, ad, son);
    if (proje.bagli) {
      const kes = document.createElement("button");
      kes.type = "button";
      kes.className = "ghost-button small bagla-kes";
      kes.textContent = "Bağlantıyı kes";
      kes.addEventListener("click", (event) => {
        event.preventDefault();
        baglaKes(proje.id, kes);
      });
      satir.append(kes);
    }
    return satir;
  }

  function listeKur() {
    const aktif = aktifKonu();
    bg.liste.replaceChildren(...veri.projeler.map((p) => satirKur(p, aktif)));
  }

  async function baglaAc() {
    const acik = bg.kutu.hidden;
    bg.kutu.hidden = !acik;
    bg.dugme.setAttribute("aria-expanded", String(acik));
    if (!acik) return;
    baglaAdimaDon();
    await yukle();
    baglaCiz();
  }

  function baglaSec(kim) {
    bgKim = kim;
    bg.not.textContent = "";
    listeKur();
    bg.adim.hidden = true;
    bg.projeler.hidden = false;
  }

  async function baglaYap() {
    const secili = [...bg.liste.querySelectorAll("input[type=checkbox]")].filter((k) => k.checked).map((k) => k.dataset.id);
    if (!secili.length) {
      bg.not.textContent = "En az bir proje seç.";
      return;
    }
    bg.onay.disabled = true;
    try {
      const govde = { islem: "bagla", konular: secili, kim: bgKim, ac: true };
      if (bg.paylas.checked) govde.sohbet = true;
      const once = veri.klasor;
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify(govde) });
      listeCiz();
      baglarCiz();
      kopruOlayi(once);
      let kopyalandi = false;
      try {
        await navigator.clipboard.writeText(veri.talimat);
        kopyalandi = true;
      } catch {
        kopyalandi = false;
      }
      const kim = bgKim;
      bg.metin.value = veri.talimat;
      listeKur();
      baglaCiz();
      if (kopyalandi) {
        bg.metin.hidden = true;
        bg.not.textContent = kim === "codex" ? "Bağlandı. Talimat kopyalandı: bağlamak istediğin Codex projesine yapıştır." : "Bağlandı. Talimat kopyalandı: bağlamak istediğin Claude projesine yapıştır.";
      } else {
        bg.metin.hidden = false;
        bg.not.textContent = "Bağlandı. Talimat kopyalanamadı: aşağıdakini seçip kopyala (⌘C), sonra projene yapıştır.";
        bg.metin.select();
      }
    } catch (error) {
      bg.not.textContent = error.message;
    } finally {
      bg.onay.disabled = false;
    }
  }

  // Kesmek tek tıkla olmaz: ilk tıkta düğme "Emin misin? Kes" olur, ikinci tıkta keser.
  async function baglaKes(id, dugme) {
    if (kesBekleyen !== id) {
      kesBekleyen = id;
      dugme.textContent = "Emin misin? Kes";
      return;
    }
    dugme.disabled = true;
    try {
      veri = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "bagla", konular: [id], ac: false }) });
      kesBekleyen = null;
      listeCiz();
      baglarCiz();
      listeKur();
      baglaCiz();
      bg.metin.hidden = true;
      bg.not.textContent = "Bağlantı kaldırıldı.";
    } catch (error) {
      bg.not.textContent = error.message;
      dugme.disabled = false;
    }
  }

  // Ayarlar'daki genel bağlama: hiçbir projeyi bağlamaz, yalnız talimatı kopyalar.
  const genel = { claude: $("#genelBaglaClaude"), codex: $("#genelBaglaCodex"), not: $("#genelBaglaNot"), metin: $("#genelBaglaMetin") };

  // Köprü klasörü bir düğmeye basılınca kendiliğinden kurulmuş olabilir: ekranları ve Ayarlar'daki klasör kutusunu yenile.
  function kopruOlayi(once) {
    if (veri.klasor !== once) document.dispatchEvent(new CustomEvent("dialab-kopru"));
  }

  function kopruDegisti(sonuc) {
    if (!sonuc || typeof sonuc.klasor !== "string" || sonuc.klasor === veri.klasor) return;
    const once = veri.klasor;
    veri = { ...veri, klasor: sonuc.klasor };
    baglarCiz();
    isikCiz();
    kopruOlayi(once);
  }

  async function kopruTazele() {
    const once = veri.klasor;
    await yukle();
    kopruOlayi(once);
  }

  async function genelBagla(kim) {
    genel.metin.hidden = true;
    genel.not.textContent = "";
    try {
      const sonuc = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "talimat", kim }) });
      kopruDegisti(sonuc);
      try {
        await navigator.clipboard.writeText(sonuc.talimat);
        genel.not.textContent = kim === "codex" ? "Talimat kopyalandı: Codex projene yapıştır." : "Talimat kopyalandı: Claude projene yapıştır.";
      } catch {
        genel.not.textContent = "Talimat kopyalanamadı: aşağıdakini seçip kopyala (⌘C), sonra projene yapıştır.";
        genel.metin.textContent = sonuc.talimat;
        genel.metin.hidden = false;
      }
    } catch (error) {
      genel.not.textContent = error.message;
    }
  }

  // Ayarlar'daki "Araç olarak bağla": MCP kurulum metnini kopyalar; başka bir programın ayarına dokunmaz.
  const mcp = {
    claude: $("#mcpClaude"), codex: $("#mcpCodex"), masaustu: $("#mcpMasaustu"), not: $("#mcpNot"), metin: $("#mcpMetin"),
    ekle: $("#mcpEkle"), onay: $("#mcpOnay"), vazgec: $("#mcpVazgec"),
  };
  const MCP_NOT = {
    claude: "Claude Code komutu kopyalandı: Terminal'e yapıştırıp Enter'a bas.",
    codex: "Codex ayarı kopyalandı: ~/.codex/config.toml dosyasının sonuna ekle, sonra Codex'i yeniden aç.",
    masaustu: "Claude Desktop ayarı kopyalandı: Ayarlar › Geliştirici › Yapılandırmayı düzenle dosyasına ekle (dosyada mcpServers varsa yalnız dialab girişini içine koy), sonra Claude Desktop'ı yeniden aç.",
  };

  async function mcpKopyala(tur) {
    if (mcp.ekle) mcpEkleKapat();
    mcp.metin.hidden = true;
    mcp.not.textContent = "";
    try {
      const sonuc = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "mcp" }) });
      kopruTazele();
      const metin = sonuc.mcp[tur];
      try {
        await navigator.clipboard.writeText(metin);
        mcp.not.textContent = MCP_NOT[tur];
      } catch {
        mcp.not.textContent = "Kopyalanamadı: aşağıdakini seçip kopyala (⌘C).";
        mcp.metin.textContent = metin;
        mcp.metin.hidden = false;
      }
    } catch (error) {
      mcp.not.textContent = error.message;
    }
  }

  // "Claude Code'a ekle": önce yalnız çalışacak komutu gösterir (hiçbir şey çalışmaz); "Onayla ve ekle"ye basınca onay: true gider.
  function mcpEkleKapat() {
    mcp.onay.hidden = true;
    mcp.vazgec.hidden = true;
    mcp.ekle.hidden = false;
  }

  async function mcpEkleOnizle() {
    mcp.metin.hidden = true;
    mcp.not.textContent = "";
    try {
      const sonuc = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "mcp_ekle" }) });
      if (!sonuc.claude) {
        mcp.not.textContent = "Claude Code bulunamadı. Önce Claude Code'u kur, sonra bir daha dene.";
        return;
      }
      const baslik = "Claude Code'a şu komut çalıştırılacak. Onaylarsan yalnız bu komut çalışır; başka bir şeye dokunulmaz.";
      mcp.not.textContent = sonuc.uyari ? baslik + " " + sonuc.uyari : baslik;
      mcp.metin.textContent = sonuc.onizleme;
      mcp.metin.hidden = false;
      mcp.ekle.hidden = true;
      mcp.onay.hidden = false;
      mcp.vazgec.hidden = false;
    } catch (error) {
      mcp.not.textContent = error.message;
    }
  }

  async function mcpEkleOnayla() {
    mcp.onay.disabled = true;
    try {
      const sonuc = await api("/api/gelen", { method: "POST", body: JSON.stringify({ islem: "mcp_ekle", onay: true }) });
      mcp.not.textContent = sonuc.sonuc || "";
      kopruTazele();
    } catch (error) {
      mcp.not.textContent = error.message;
    } finally {
      mcp.metin.hidden = true;
      mcpEkleKapat();
      mcp.onay.disabled = false;
    }
  }

  function mcpEkleVazgec() {
    mcp.metin.hidden = true;
    mcp.not.textContent = "";
    mcpEkleKapat();
  }

  // ---- kenar çubuğu uyarısı: birkaç saniyede bir sayıya bakar (ücretsiz) -------------------------------
  let yoklaSayi = 0;
  async function yokla() {
    if (document.hidden) return;
    isikCiz();
    if (yoklaSayi++ % ISIK_YENILE === 0) isikYenile();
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
  if (el.ayar) el.ayar.addEventListener("change", baglarKaydet);
  if (el.hepsi) el.hepsi.addEventListener("change", baglarKaydet);
  if (bg.dugme) {
    bg.dugme.addEventListener("click", baglaAc);
    bg.claude.addEventListener("click", () => baglaSec("claude"));
    bg.codex.addEventListener("click", () => baglaSec("codex"));
    bg.onay.addEventListener("click", baglaYap);
    bg.geri.addEventListener("click", () => {
      baglaAdimaDon();
      baglaCiz();
    });
    bg.kapat.addEventListener("click", () => {
      bg.kutu.hidden = true;
      bg.dugme.setAttribute("aria-expanded", "false");
    });
  }
  if (genel.claude) genel.claude.addEventListener("click", () => genelBagla("claude"));
  if (genel.codex) genel.codex.addEventListener("click", () => genelBagla("codex"));
  for (const tur of ["claude", "codex", "masaustu"]) if (mcp[tur]) mcp[tur].addEventListener("click", () => mcpKopyala(tur));
  if (mcp.ekle) mcp.ekle.addEventListener("click", mcpEkleOnizle);
  if (mcp.onay) mcp.onay.addEventListener("click", mcpEkleOnayla);
  if (mcp.vazgec) mcp.vazgec.addEventListener("click", mcpEkleVazgec);
  if (el.gunlukKaydet) el.gunlukKaydet.addEventListener("click", baglarKaydet);
  if (el.uyKaydet) el.uyKaydet.addEventListener("click", uyandirKaydet);
  if (el.uyDene) el.uyDene.addEventListener("click", uyandirDene);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panelAcik()) paneliKapat();
  });
  window.setInterval(yokla, YOKLAMA_MS);
  yokla();
})();
