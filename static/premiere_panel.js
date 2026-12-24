// Dialab Köprüsü: Premiere Pro içinde çalışan UXP paneli (Dialab, Ayarlar › Araçlar'dan .ccx olarak kurar).
// Görevi iki şey: (1) açık projenin kısa durumunu klasöre yazmak, (2) Dialab'ın kullanıcı onayıyla bıraktığı
// planı sabit işlemlerle uygulamak. Plan metni kod olarak ÇALIŞTIRILMAZ; yalnız aşağıdaki işlemler vardır.
// Hiçbir şeyi silmez, kaydetmez, kapatmaz; var olan bir sırayı bozmaz (işaret ve içe aktarma geri alınır: Cmd+Z).
// Renk (0.2.0): Lumetri Color ayarı YALNIZ sıranın kopyasında yazılır; asıl sıranın klibine dokunulmaz.
// Color Lab motoru, Dialab'sız (0.6.0, kullanıcı 24 Ara'da sesle istedi: "Dialab üzerinden yapmasın, sadece motor üzerinden yapsın"): Mac'te motor
// arka planda çalışıyorsa panel onunla `motor/` klasörü üzerinden DOĞRUDAN konuşur (kareyi verir, değerleri alır, Lumetri'ye kendisi yazar).
// Sohbet (0.3.0): panelde Color Lab ekibiyle yazışma. Dialab ile yine yalnız klasör vardır: istekler sohbet_gelen/ içine dosya olarak
// bırakılır, Dialab'ın yazdığı sohbet.json okunur. Plan onayı da burada verilir ama yalnız plan KİMLİĞİ gider; plan metni gitmez.
"use strict";

const EKLENTI_SURUM = "0.6.4";
const SINIR = {plan_bayt: 262144, klip: 400, isaret: 100, adim: 50, metin: 200, dosya: 50, kopya: 100, zincir_klip: 12, zincir_bilesen: 12, node: 30, nod_sira: 100};
const NODE_RE = /^[0-9A-Za-zÇĞİÖŞÜçğıöşü _.\-]+$/;
const MEDYA_UZANTI = [".mp4", ".mov", ".m4v", ".mp3", ".wav", ".aif", ".aiff", ".m4a", ".png", ".jpg", ".jpeg"];
// Renk verilecek klibin dosyası bunlardan biri olmalı (resim, yazı, grafik ve ayar katmanı atlanır).
const VIDEO_UZANTI = [".mp4", ".mov", ".m4v", ".mxf", ".avi", ".mkv", ".mts", ".m2ts", ".mpg", ".mpeg", ".r3d", ".braw", ".ari"];
// Lumetri Color: alan -> [parametre indeksi, Premiere'deki ad, en az, en çok]. Python'daki konular.ARAC_PREMIERE_RENK ile AYNI (test denetler).
const RENK_ALANLAR = {
  pozlama: [19, "Exposure", -5, 5],
  kontrast: [20, "Contrast", -100, 100],
  parlak: [21, "Highlights", -100, 100],
  golge: [22, "Shadows", -100, 100],
  beyazlar: [23, "Whites", -100, 100],
  siyahlar: [24, "Blacks", -100, 100],
  sicaklik: [14, "Temperature", -100, 100],
  tint: [15, "Tint", -100, 100],
  doygunluk: [16, "Saturation", 0, 200],
  canlilik: [42, "Vibrance", -100, 100],
  soluk: [40, "Faded Film", 0, 100],
};
const RENK_SIRA = Object.keys(RENK_ALANLAR);
const KARE_UZUN_KENAR = 480;
const DURUM_ARALIK_MS = 5000;
const PLAN_ARALIK_MS = 1500;

let ppro = null;
let fs = null;
let os = null;
let SON_IS = "-";
let KLASOR = null;
let CALISIYOR = false;
let SON_DURUM_SURESI = 0;

// 24 saatlik saat (Türkçe): toLocaleTimeString Premiere'de 12 saatlik "1:03:33 AM" veriyordu.
function saatMetni(d) {
  const iki = (n) => String(n).padStart(2, "0");
  return iki(d.getHours()) + ":" + iki(d.getMinutes()) + ":" + iki(d.getSeconds());
}

function ekrana(kimlik, metin) {
  try {
    const oge = document.getElementById(kimlik);
    if (oge) oge.textContent = metin;
  } catch (e) { /* panel kapalıysa önemli değil */ }
}

function modulleriYukle() {
  if (ppro && fs && os) return;
  ppro = require("premierepro");
  fs = require("fs");
  os = require("os");
}

function klasorYolu() {
  if (KLASOR) return KLASOR;
  KLASOR = os.homedir() + "/Library/Application Support/Yazı Odası/premiere";
  return KLASOR;
}

async function varMi(yol) {
  try { await fs.lstat(yol); return true; } catch (e) { return false; }
}

async function klasorHazirla() {
  const kok = klasorYolu();
  for (const alt of ["", "/gelen", "/giden", "/sohbet_gelen", "/motor", "/motor/gelen", "/motor/giden", "/motor/uyandir"]) {
    if (!(await varMi(kok + alt))) {
      try { await fs.mkdir(kok + alt, {recursive: true}); } catch (e) { /* üst klasör yoksa Dialab henüz kurulmamış */ }
    }
  }
}

async function jsonYaz(yol, nesne) {
  const metin = JSON.stringify(nesne);
  const gecici = yol + ".tmp";
  await fs.writeFile(gecici, metin, {encoding: "utf-8"});
  try {
    await fs.rename(gecici, yol);
  } catch (e) {
    await fs.writeFile(yol, metin, {encoding: "utf-8"});
    try { await fs.unlink(gecici); } catch (e2) { /* sorun değil */ }
  }
}

function sn(zaman) {
  try {
    const v = zaman && typeof zaman.seconds === "number" ? zaman.seconds : Number(zaman);
    return Number.isFinite(v) ? Math.round(v * 1000) / 1000 : null;
  } catch (e) { return null; }
}

function kisalt(metin, uzunluk) {
  const s = String(metin == null ? "" : metin);
  return s.length > uzunluk ? s.slice(0, uzunluk) : s;
}

async function isaretleriOku(sira) {
  const sonuc = [];
  try {
    const kutu = await ppro.Markers.getMarkers(sira);
    const liste = (kutu && kutu.getMarkers()) || [];
    for (const m of liste.slice(0, SINIR.isaret)) {
      sonuc.push({ad: kisalt(m.getName(), SINIR.metin), sn: sn(m.getStart()), renk: m.getColorIndex()});
    }
  } catch (e) { /* işaret okunamadı */ }
  return sonuc;
}

// Klibin efekt zinciri (yalnız okuma): hangi efektler var, Premiere'nin yeni Color Mode renk adımları da burada görünüyor mu diye bakmak için.
async function zinciriOku(klip) {
  const adlar = [];
  try {
    const zincir = await klip.getComponentChain();
    const n = zincir.getComponentCount();
    for (let i = 0; i < Math.min(n, SINIR.zincir_bilesen); i++) {
      let ad = "?";
      try { ad = kisalt(await zincir.getComponentAtIndex(i).getDisplayName(), 60); } catch (e) { ad = "?"; }
      adlar.push(ad);
    }
    if (n > SINIR.zincir_bilesen) adlar.push("(+" + (n - SINIR.zincir_bilesen) + ")");
  } catch (e) { /* zincir okunamadı */ }
  return adlar;
}

async function klipleriOku(sira) {
  const klipler = [];
  let kesildi = false;
  let videoIz = 0;
  let sesIz = 0;
  let sesKlip = 0;
  try {
    videoIz = await sira.getVideoTrackCount();
    for (let i = 0; i < videoIz; i++) {
      const iz = await sira.getVideoTrack(i);
      const ogeler = (await iz.getTrackItems(ppro.Constants.TrackItemType.CLIP, false)) || [];
      for (const o of ogeler) {
        if (klipler.length >= SINIR.klip) { kesildi = true; break; }
        const bu = {
          iz: i + 1,
          ad: kisalt(await o.getName(), SINIR.metin),
          bas: sn(await o.getStartTime()),
          son: sn(await o.getEndTime()),
        };
        if (klipler.length < SINIR.zincir_klip) bu.zincir = await zinciriOku(o);
        klipler.push(bu);
      }
    }
  } catch (e) { /* video izleri okunamadı */ }
  try {
    sesIz = await sira.getAudioTrackCount();
    for (let i = 0; i < sesIz; i++) {
      const iz = await sira.getAudioTrack(i);
      const ogeler = (await iz.getTrackItems(ppro.Constants.TrackItemType.CLIP, false)) || [];
      sesKlip += ogeler.length;
    }
  } catch (e) { /* ses izleri okunamadı */ }
  return {video_iz: videoIz, ses_iz: sesIz, ses_klip: sesKlip, klipler: klipler, kesildi: kesildi};
}

// Dialab'ın yaptığı renk kopyaları (proje yeniden açılsa da kimlikleri durur): renk bu sıralarda doğrudan çalışır.
function siraAnahtari(s) {
  return s && s.guid ? String(s.guid) : "ad:" + (s ? s.name : "");
}

async function kopyalariOku() {
  try {
    const liste = JSON.parse(await fs.readFile(klasorYolu() + "/kopyalar.json", {encoding: "utf-8"}));
    return Array.isArray(liste) ? liste.filter((k) => k && typeof k.guid === "string").slice(-SINIR.kopya) : [];
  } catch (e) { return []; }
}

async function kopyayiKaydet(sira) {
  const liste = await kopyalariOku();
  liste.push({guid: siraAnahtari(sira), ad: kisalt(sira.name, SINIR.metin)});
  await jsonYaz(klasorYolu() + "/kopyalar.json", liste.slice(-SINIR.kopya));
}

async function durumOku() {
  const t0 = Date.now();
  const proje = await ppro.Project.getActiveProject();
  const durum = {surum: 1, eklenti: EKLENTI_SURUM, zaman: Date.now(), proje: null, siralar: [], son_is: SON_IS};
  if (!proje) return durum;
  durum.proje = kisalt(proje.name, SINIR.metin);
  let aktif = null;
  try { aktif = await proje.getActiveSequence(); } catch (e) { aktif = null; }
  const siralar = (await proje.getSequences()) || [];
  const kopyaKimlikleri = new Set((await kopyalariOku()).map((k) => k.guid));
  let kopyaKlip = 0;
  for (const s of siralar.slice(0, 40)) {
    const bu = {ad: kisalt(s.name, SINIR.metin), aktif: !!(aktif && aktif.guid && s.guid && String(aktif.guid) === String(s.guid))};
    if (kopyaKimlikleri.has(siraAnahtari(s))) bu.kopya = true;
    try { bu.sure = sn(await s.getEndTime()); } catch (e) { bu.sure = null; }
    if (bu.aktif) { try { bu.oynatma = sn(await s.getPlayerPosition()); } catch (e) { /* oynatma çizgisi okunamadı: durumda yok */ } }
    bu.isaretler = await isaretleriOku(s);
    if (bu.aktif || (bu.kopya && kopyaKlip < 3)) {  // renk kopyalarının klipleri de görünür (en çok üçü)
      if (!bu.aktif) kopyaKlip++;
      Object.assign(bu, await klipleriOku(s));
    }
    durum.siralar.push(bu);
  }
  SON_DURUM_SURESI = Date.now() - t0;
  return durum;
}

async function durumYaz() {
  let durum;
  try {
    durum = await durumOku();
  } catch (e) {
    durum = {surum: 1, eklenti: EKLENTI_SURUM, zaman: Date.now(), proje: null, siralar: [], hata: kisalt(e && e.message ? e.message : e, 300)};
  }
  await jsonYaz(klasorYolu() + "/durum.json", durum);
  const aktifSira = (durum.siralar || []).find((s) => s && s.aktif);
  const siraYazi = aktifSira ? " · Sıra: " + kisalt(aktifSira.ad, 24) + (Array.isArray(aktifSira.klipler) ? " (" + aktifSira.klipler.length + " klip)" : "") : "";
  ekrana("durum", durum.hata ? "Hata: " + durum.hata : (durum.proje ? "Bağlı: " + durum.proje + siraYazi : "Bağlı. Açık proje yok."));
}

// ---- plan doğrulama (Dialab da doğrular; burada ikinci kapı) ----------------------------------------

function sayi(v, alt, ust) {
  return typeof v === "number" && Number.isFinite(v) && v >= alt && v <= ust;
}

function guvenliYol(yol) {
  if (typeof yol !== "string" || yol.length === 0 || yol.length > 1000) return false;
  if (yol.charAt(0) !== "/" || yol.indexOf("\0") >= 0) return false;
  if (yol.split("/").indexOf("..") >= 0) return false;
  const kucuk = yol.toLowerCase();
  return MEDYA_UZANTI.some((u) => kucuk.endsWith(u));
}

function adimDogrula(adim) {
  if (!adim || typeof adim !== "object") return "adım nesne değil";
  if (adim.islem === "isaret") {
    if (typeof adim.sira !== "string" || adim.sira.length > SINIR.metin) return "isaret: sira yok";
    if (!sayi(adim.zaman, 0, 86400)) return "isaret: zaman geçersiz";
    if (typeof adim.ad !== "string" || adim.ad.length === 0 || adim.ad.length > SINIR.metin) return "isaret: ad geçersiz";
    if (adim.sure !== undefined && !sayi(adim.sure, 0, 86400)) return "isaret: sure geçersiz";
    if (adim.renk !== undefined && !(Number.isInteger(adim.renk) && adim.renk >= 0 && adim.renk <= 7)) return "isaret: renk 0-7 olmalı";
    if (adim.not !== undefined && (typeof adim.not !== "string" || adim.not.length > 1000)) return "isaret: not geçersiz";
    return null;
  }
  if (adim.islem === "ice_aktar") {
    if (!Array.isArray(adim.dosyalar) || adim.dosyalar.length === 0 || adim.dosyalar.length > SINIR.dosya) return "ice_aktar: dosyalar geçersiz";
    for (const y of adim.dosyalar) if (!guvenliYol(y)) return "ice_aktar: güvenli olmayan yol";
    return null;
  }
  if (adim.islem === "renk") return renkAdimiDogrula(adim);
  return "bilinmeyen işlem";
}

function renkAdimiDogrula(adim) {
  if (typeof adim.sira !== "string" || adim.sira.length === 0 || adim.sira.length > SINIR.metin) return "renk: sira yok";
  if (!Number.isInteger(adim.iz) || adim.iz < 1 || adim.iz > 50) return "renk: iz 1-50 olmalı";
  if (!sayi(adim.bas, 0, 86400)) return "renk: bas geçersiz";
  const izinli = ["islem", "sira", "iz", "bas", "olc", "node"].concat(RENK_SIRA);
  if (adim.node !== undefined && (typeof adim.node !== "string" || adim.node.length === 0 || adim.node.length > SINIR.node || !NODE_RE.test(adim.node))) return "renk: node geçersiz";
  for (const k of Object.keys(adim)) if (izinli.indexOf(k) < 0) return "renk: bilinmeyen alan " + k;
  let ayar = 0;
  for (const ad of RENK_SIRA) {
    if (adim[ad] === undefined) continue;
    if (!sayi(adim[ad], RENK_ALANLAR[ad][2], RENK_ALANLAR[ad][3])) return "renk: " + ad + " geçersiz";
    ayar++;
  }
  if (adim.olc !== undefined && typeof adim.olc !== "boolean") return "renk: olc true ya da false olmalı";
  if (ayar === 0 && adim.olc !== true) return "renk: ne ayar ne ölçüm var";
  return null;
}

// Kare çıktısı yalnız Dialab'ın çıktı klasörünün (Dialab_Cikti) içinde bir alt klasöre yazılır.
function guvenliKlasor(yol) {
  if (typeof yol !== "string" || yol.length === 0 || yol.length > 1000) return false;
  if (yol.charAt(0) !== "/" || yol.indexOf("\0") >= 0 || yol.indexOf("\\") >= 0) return false;
  const parcalar = yol.split("/");
  if (parcalar.indexOf("..") >= 0 || parcalar.indexOf(".") >= 0) return false;
  const i = parcalar.indexOf("Dialab_Cikti");
  return i >= 0 && i < parcalar.length - 1 && parcalar[parcalar.length - 1].length > 0;
}

function planDogrula(plan) {
  if (!plan || typeof plan !== "object") return "plan nesne değil";
  if (typeof plan.id !== "string" || !/^[A-Za-z0-9._-]{1,80}$/.test(plan.id)) return "plan kimliği geçersiz";
  if (!Array.isArray(plan.adimlar) || plan.adimlar.length === 0 || plan.adimlar.length > SINIR.adim) return "adım sayısı geçersiz";
  for (let i = 0; i < plan.adimlar.length; i++) {
    const h = adimDogrula(plan.adimlar[i]);
    if (h) return (i + 1) + ". adım: " + h;
  }
  if (plan.cikti !== undefined && !guvenliKlasor(plan.cikti)) return "çıktı klasörü güvenli değil";
  if (plan.cikti === undefined && plan.adimlar.some((a) => a.islem === "renk" && a.olc === true)) return "ölçüm için çıktı klasörü yok";
  return null;
}

// ---- işlemler ---------------------------------------------------------------------------------------

async function siraBul(proje, ad) {
  if (ad === "aktif") return await proje.getActiveSequence();
  const hepsi = (await proje.getSequences()) || [];
  for (const s of hepsi) if (s.name === ad) return s;
  return null;
}

// Premiere'de değişiklik: kilitli erişim içinde tek işlem (Premiere böyle ister); eylemler geri çağırmanın İÇİNDE kurulur.
function islemYap(proje, ad, eylemKur) {
  return new Promise((coz, red) => {
    const zamanAsimi = setTimeout(() => red(new Error("Premiere kilitli erişim vermedi.")), 15000);
    const calis = () => {
      try {
        coz(proje.executeTransaction((ca) => { eylemKur(ca); }, ad));
      } catch (e) {
        red(e);
      } finally {
        clearTimeout(zamanAsimi);
      }
    };
    try {
      if (typeof proje.lockedAccess === "function") proje.lockedAccess(calis);
      else calis();
    } catch (e) {
      clearTimeout(zamanAsimi);
      red(e);
    }
  });
}

// Premiere'in hata iletisi kısa ("script object is no longer valid"): hangi aşamada olduğunu başına yaz.
async function asama(ad, is) {
  try {
    return await is();
  } catch (e) {
    throw new Error(ad + ": " + (e && e.message ? e.message : e));
  }
}

function isaretTuru() {
  return (ppro.Marker && ppro.Marker.MARKER_TYPE_COMMENT) || "Comment";
}

async function isaretKoy(proje, adim) {
  const sira = await asama("sıra", () => siraBul(proje, adim.sira));
  if (!sira) return {tamam: false, not: "Sıra bulunamadı: " + adim.sira};
  const kutu = await asama("işaret listesi", () => ppro.Markers.getMarkers(sira));
  const ok = await asama("işaret ekleme", () => islemYap(proje, "Dialab: işaret", (ca) => {
    const bas = ppro.TickTime.createWithSeconds(adim.zaman);
    const sure = ppro.TickTime.createWithSeconds(adim.sure || 0);
    ca.addAction(kutu.createAddMarkerAction(adim.ad, isaretTuru(), bas, sure, adim.not || ""));
  }));
  if (!ok) return {tamam: false, not: "Premiere işareti kabul etmedi."};
  let renkNotu = "";
  if (adim.renk !== undefined) {
    try {
      const yeni = await ppro.Markers.getMarkers(sira);
      const aday = (yeni.getMarkers() || []).filter((m) => m.getName() === adim.ad && Math.abs(sn(m.getStart()) - adim.zaman) < 0.02);
      if (aday.length > 0) {
        const m = aday[aday.length - 1];
        await islemYap(proje, "Dialab: işaret rengi", (ca) => { ca.addAction(m.createSetColorByIndexAction(adim.renk)); });
      } else {
        renkNotu = " (renk ayarlanamadı)";
      }
    } catch (e) { renkNotu = " (renk ayarlanamadı: " + kisalt(e && e.message ? e.message : e, 80) + ")"; }
  }
  return {tamam: true, not: "İşaret konuldu: " + adim.ad + " @ " + adim.zaman + " sn" + renkNotu};
}

async function dialabKutusu(proje) {
  const kok = await asama("proje kökü", () => proje.getRootItem());
  const ogeler = (await asama("klasör listesi", () => kok.getItems())) || [];
  for (const o of ogeler) if (o.name === "Dialab" && o.type === ppro.Constants.ProjectItemType.BIN) return o;
  await asama("klasör oluşturma", () => islemYap(proje, "Dialab: klasör", (ca) => { ca.addAction(kok.createBinAction("Dialab", true)); }));
  const yeni = (await kok.getItems()) || [];
  for (const o of yeni) if (o.name === "Dialab" && o.type === ppro.Constants.ProjectItemType.BIN) return o;
  return null;
}

async function iceAktar(proje, adim) {
  const kutu = await dialabKutusu(proje);
  const ok = await asama("içe aktarma", () => proje.importFiles(adim.dosyalar, true, kutu || undefined));
  return {tamam: !!ok, not: ok ? adim.dosyalar.length + " dosya içe aktarıldı (Project panelinde Dialab klasörü)." : "Premiere içe aktarmayı kabul etmedi."};
}


// ---- renk (0.2.0): Lumetri Color, YALNIZ sıranın kopyasında -----------------------------------------------

function degerMetni(v) {
  return String(Math.round(v * 1000) / 1000);
}

// Gerçek Premiere'de getStartValue bir Keyframe verir ve Keyframe.value de {value: sayı} sarmalayıcısıdır (gerçekte denendi, 0.52.0 bunu atlayıp "NaN" gösterdi).
function sayiAc(v) {
  let o = v;
  for (let i = 0; i < 3 && o && typeof o === "object" && "value" in o; i++) o = o.value;
  return typeof o === "number" && Number.isFinite(o) ? o : null;
}

// Sırayı kopyalar (createCloneAction): yeni sıra, işlemden önceki listede olmayandır. Kopya kimliği kalıcı kaydedilir.
async function siraKopyala(proje, kaynak) {
  const once = new Set(((await proje.getSequences()) || []).map(siraAnahtari));
  await islemYap(proje, "Dialab: sıra kopyası", (ca) => { ca.addAction(kaynak.createCloneAction()); });
  const yeniler = ((await proje.getSequences()) || []).filter((x) => !once.has(siraAnahtari(x)));
  if (yeniler.length === 0) return null;
  const kopya = yeniler[yeniler.length - 1];
  await kopyayiKaydet(kopya);
  return kopya;
}

async function klipBul(sira, iz, bas) {
  const izSayisi = await sira.getVideoTrackCount();
  if (iz > izSayisi) return {hata: "V" + iz + " izi yok (sırada " + izSayisi + " video izi var)."};
  const izNesnesi = await sira.getVideoTrack(iz - 1);
  const ogeler = (await izNesnesi.getTrackItems(ppro.Constants.TrackItemType.CLIP, false)) || [];
  for (const o of ogeler) {
    const b = sn(await o.getStartTime());
    if (b !== null && Math.abs(b - bas) < 0.06) return {klip: o, bas: b, son: sn(await o.getEndTime())};
  }
  return {hata: "V" + iz + " izinde " + bas + " sn'de başlayan klip yok."};
}

// Renk yalnız medya dosyası olan video kliplere verilir: yazı, grafik, ayar katmanı, iç içe sıra ve resim atlanır.
async function atlamaNedeni(klip) {
  try {
    if (await klip.isAdjustmentLayer()) return "ayar katmanı";
    const pi = await klip.getProjectItem();
    const cp = ppro.ClipProjectItem.cast(pi);
    if ((await cp.getContentType()) !== ppro.Constants.ContentType.MEDIA) return "medya değil (iç içe sıra ya da grafik)";
    const yol = String((await cp.getMediaFilePath()) || "");
    if (!yol) return "medya dosyası yok (yazı ya da grafik olabilir)";
    const kucuk = yol.toLowerCase();
    if (!VIDEO_UZANTI.some((u) => kucuk.endsWith(u))) return "video dosyası değil (" + kisalt(kucuk.slice(kucuk.lastIndexOf(".")), 12) + ")";
    return null;
  } catch (e) {
    return "klip türü okunamadı";
  }
}

async function lumetriBul(proje, klip) {
  const zincir = await klip.getComponentChain();
  const ara = async () => {
    const n = zincir.getComponentCount();
    for (let i = 0; i < n; i++) {
      const c = zincir.getComponentAtIndex(i);
      if ((await c.getMatchName()) === "AE.ADBE Lumetri") return c;
    }
    return null;
  };
  const var_ = await ara();
  if (var_) return var_;
  const yeni = await asama("Lumetri oluşturma", () => ppro.VideoFilterFactory.createComponent("AE.ADBE Lumetri"));
  await asama("Lumetri ekleme", () => islemYap(proje, "Dialab: Lumetri", (ca) => { ca.addAction(zincir.createAppendComponentAction(yeni)); }));
  return await ara();
}

// Node katmanları (0.3.0): her (klip, node adı) çifti kendi Lumetri katmanıdır. Premiere bileşene ad vermeye izin vermez, bu yüzden
// hangi katman hangi node'dur diye zincir sırası (indeks) nodlar.json'da tutulur. Kayıttaki yer artık bir Lumetri değilse
// (kullanıcı katmanı silmiş ya da yerini değiştirmiş) ona dokunulmaz, yeni katman eklenir.
async function nodKayitlariOku() {
  try {
    const nesne = JSON.parse(await fs.readFile(klasorYolu() + "/nodlar.json", {encoding: "utf-8"}));
    return nesne && typeof nesne === "object" && !Array.isArray(nesne) ? nesne : {};
  } catch (e) { return {}; }
}

async function nodKayitYaz(kayit) {
  const anahtarlar = Object.keys(kayit);
  for (const a of anahtarlar.slice(0, Math.max(0, anahtarlar.length - SINIR.nod_sira))) delete kayit[a];
  await jsonYaz(klasorYolu() + "/nodlar.json", kayit);
}

async function lumetriMi(zincir, indeks) {
  if (!Number.isInteger(indeks) || indeks < 0 || indeks >= zincir.getComponentCount()) return null;
  const c = zincir.getComponentAtIndex(indeks);
  return (await c.getMatchName()) === "AE.ADBE Lumetri" ? c : null;
}

async function nodBul(proje, hedef, klip, bas, adim) {
  const kayit = await nodKayitlariOku();
  const siraKaydi = (kayit[siraAnahtari(hedef)] = kayit[siraAnahtari(hedef)] || {});
  const klipKaydi = (siraKaydi[adim.iz + "@" + bas] = siraKaydi[adim.iz + "@" + bas] || {});
  const zincir = await klip.getComponentChain();
  const var_ = await lumetriMi(zincir, klipKaydi[adim.node]);
  if (var_) return var_;
  const yeni = await asama("Lumetri oluşturma", () => ppro.VideoFilterFactory.createComponent("AE.ADBE Lumetri"));
  await asama("node katmanı ekleme", () => islemYap(proje, "Dialab: node katmanı", (ca) => { ca.addAction(zincir.createAppendComponentAction(yeni)); }));
  const sonIndeks = zincir.getComponentCount() - 1;
  const eklenen = await lumetriMi(zincir, sonIndeks);
  if (!eklenen) throw new Error("node katmanı eklendi ama zincirde bulunamadı");
  klipKaydi[adim.node] = sonIndeks;
  await nodKayitYaz(kayit);
  return eklenen;
}

async function kareAl(sira, saniye, ad, cikti) {
  let w = KARE_UZUN_KENAR;
  let h = Math.round(KARE_UZUN_KENAR * 9 / 16);
  try {
    const r = await sira.getFrameSize();
    if (r && r.width > 0 && r.height > 0) {
      const oran = KARE_UZUN_KENAR / Math.max(r.width, r.height);
      w = Math.max(16, Math.round(r.width * oran));
      h = Math.max(16, Math.round(r.height * oran));
    }
  } catch (e) { /* varsayılan boyut */ }
  const ok = await asama("kare dışa aktarma", () => ppro.Exporter.exportSequenceFrame(sira, ppro.TickTime.createWithSeconds(saniye), ad, cikti, w, h));
  if (!ok) throw new Error("kare dışa aktarma: Premiere kareyi vermedi.");
  let boyut = 0;
  try { boyut = (await fs.lstat(cikti + "/" + ad)).size; } catch (e) { boyut = 0; }
  if (!(boyut > 0)) throw new Error("kare dışa aktarma: dosya oluşmadı.");
  return ad;
}

async function renkUygula(proje, adim, no, baglam) {
  const degerler = RENK_SIRA.filter((a) => adim[a] !== undefined).map((a) => [a, adim[a]]);
  const kaynak = await asama("sıra", () => siraBul(proje, adim.sira));
  if (!kaynak) return {tamam: false, not: "Sıra bulunamadı: " + adim.sira};
  if (adim.olc && !baglam.cikti) return {tamam: false, not: "Ölçüm için çıktı klasörü yok."};
  const ilk = await asama("klip", () => klipBul(kaynak, adim.iz, adim.bas));
  if (ilk.hata) return {tamam: false, not: ilk.hata};
  const ad = kisalt(await ilk.klip.getName(), 60);
  const etiket = "V" + adim.iz + " " + ad + " @" + ilk.bas + " sn";
  if (degerler.length > 0) {
    const neden = await atlamaNedeni(ilk.klip);
    if (neden) return {tamam: true, atlandi: true, not: "Atlandı: " + etiket + ": " + neden};
  }
  // Hedef sıra: renk verilecekse HER ZAMAN bir kopya (Dialab'ın kendi kopyası ya da bu planda yapılan); yalnız ölçüyorsak kaynağın kendisi.
  let hedef = kaynak;
  let yeniKopya = false;
  if (degerler.length > 0) {
    const anahtar = siraAnahtari(kaynak);
    const kopyalar = await kopyalariOku();
    if (kopyalar.some((k) => k.guid === anahtar)) {
      hedef = kaynak;
    } else if (baglam.kopyalar.has(anahtar)) {
      hedef = baglam.kopyalar.get(anahtar);
    } else {
      hedef = await asama("sıra kopyası", () => siraKopyala(proje, kaynak));
      if (!hedef) return {tamam: false, not: "Premiere sıra kopyasını vermedi."};
      baglam.kopyalar.set(anahtar, hedef);
      yeniKopya = true;
    }
  }
  const bulunan = hedef === kaynak ? ilk : await asama("kopyada klip", () => klipBul(hedef, adim.iz, adim.bas));
  if (bulunan.hata) return {tamam: false, not: "Kopyada: " + bulunan.hata};
  const kayit = {tamam: true, kare: undefined, kopya: degerler.length > 0 ? kisalt(hedef.name, 100) : undefined};
  const kareler = {};
  const orta = Math.round(((bulunan.bas + bulunan.son) / 2) * 1000) / 1000;
  if (adim.olc && degerler.length > 0) kareler.once = await kareAl(hedef, orta, "kare_" + no + "_once.png", baglam.cikti);
  const uyarilar = [];
  if (degerler.length > 0) {
    const lumetri = await asama("Lumetri", () => (adim.node ? nodBul(proje, hedef, bulunan.klip, bulunan.bas, adim) : lumetriBul(proje, bulunan.klip)));
    if (!lumetri) return {tamam: false, not: "Lumetri Color bulunamadı."};
    for (const [alan] of degerler) {
      const p = lumetri.getParam(RENK_ALANLAR[alan][0]);
      if (!p || p.displayName !== RENK_ALANLAR[alan][1]) {
        return {tamam: false, not: "Lumetri parametresi beklenen yerde değil (" + alan + ": " + RENK_ALANLAR[alan][1] + "). Premiere sürümü farklı olabilir; hiçbir şey yazılmadı."};
      }
    }
    await asama("değer yazma", () => islemYap(proje, "Dialab: renk", (ca) => {
      for (const [alan, deger] of degerler) {
        const p = lumetri.getParam(RENK_ALANLAR[alan][0]);
        ca.addAction(p.createSetValueAction(p.createKeyframe(deger)));
      }
    }));
    for (const [alan, deger] of degerler) {
      let okunan = null;
      try {
        okunan = sayiAc(await lumetri.getParam(RENK_ALANLAR[alan][0]).getStartValue());
      } catch (e) { okunan = null; }
      if (okunan === null) uyarilar.push(alan + " yazıldı ama geri okunamadı");
      else if (Math.abs(okunan - deger) > 0.02) uyarilar.push(alan + " yazıldı ama okunan değer " + degerMetni(okunan));
    }
  }
  if (adim.olc) kareler.sonra = await kareAl(hedef, orta, "kare_" + no + ".png", baglam.cikti);
  if (adim.olc) kayit.kare = kareler;
  const yazilan = degerler.map(([a, d]) => a + " " + degerMetni(d)).join(", ");
  kayit.not = etiket + (adim.node && degerler.length > 0 ? " [node " + adim.node + "]" : "") + (yazilan ? ": " + yazilan : ": ölçüldü")
    + (kayit.kopya ? " (kopya: " + kayit.kopya + (yeniKopya ? ", yeni" : "") + ")" : "")
    + (uyarilar.length ? " [" + uyarilar.join("; ") + "]" : "");
  return kayit;
}

async function planiUygula(plan) {
  const sonuc = {surum: 1, id: plan.id, tamam: true, adimlar: [], zaman: Date.now()};
  const proje = await ppro.Project.getActiveProject();
  if (!proje) {
    sonuc.tamam = false;
    sonuc.hata = "Premiere'de açık proje yok.";
    return sonuc;
  }
  const baglam = {kopyalar: new Map(), cikti: plan.cikti || null};
  for (let sira = 0; sira < plan.adimlar.length; sira++) {
    const adim = plan.adimlar[sira];
    let kayit;
    try {
      if (adim.islem === "isaret") kayit = await isaretKoy(proje, adim);
      else if (adim.islem === "ice_aktar") kayit = await iceAktar(proje, adim);
      else if (adim.islem === "renk") kayit = await renkUygula(proje, adim, sira + 1, baglam);
      else kayit = {tamam: false, not: "bilinmeyen işlem"};
    } catch (e) {
      kayit = {tamam: false, not: kisalt(e && e.message ? e.message : e, 300)};
    }
    const girdi = {islem: adim.islem, tamam: kayit.tamam, not: kayit.not};
    if (kayit.atlandi) girdi.atlandi = true;
    if (kayit.kare) girdi.kare = kayit.kare;
    if (kayit.kopya) girdi.kopya = kayit.kopya;
    sonuc.adimlar.push(girdi);
    if (!kayit.tamam) {
      sonuc.tamam = false;
      break;
    }
  }
  return sonuc;
}

async function planlariIsle() {
  if (CALISIYOR) return;
  CALISIYOR = true;
  try {
    const gelen = klasorYolu() + "/gelen";
    let adlar = [];
    try { adlar = await fs.readdir(gelen); } catch (e) { adlar = []; }
    adlar = adlar.filter((a) => a.endsWith(".json")).sort();
    for (const ad of adlar.slice(0, 5)) {
      const yol = gelen + "/" + ad;
      let plan = null;
      let hata = null;
      try {
        const st = await fs.lstat(yol);
        if (st && st.size > SINIR.plan_bayt) throw new Error("Plan çok büyük.");
        plan = JSON.parse(await fs.readFile(yol, {encoding: "utf-8"}));
        hata = planDogrula(plan);
      } catch (e) {
        hata = "Plan okunamadı: " + kisalt(e && e.message ? e.message : e, 200);
      }
      try { await fs.unlink(yol); } catch (e) { /* silinemezse bir sonraki turda tekrar denenir */ }
      const kimlik = plan && typeof plan.id === "string" && /^[A-Za-z0-9._-]{1,80}$/.test(plan.id) ? plan.id : ad.replace(/\.json$/, "").replace(/[^A-Za-z0-9._-]/g, "_").slice(0, 80);
      let sonuc;
      if (hata) {
        sonuc = {surum: 1, id: kimlik, tamam: false, adimlar: [], hata: hata, zaman: Date.now()};
      } else {
        ekrana("son", "Çalışıyor: " + plan.adimlar.length + " adım");
        sonuc = await planiUygula(plan);
      }
      SON_IS = (sonuc.tamam ? "Tamam" : "Hata") + " (" + saatMetni(new Date()) + ")";
      ekrana("son", "Son iş: " + SON_IS);
      await jsonYaz(klasorYolu() + "/giden/" + kimlik + ".json", sonuc);
    }
  } finally {
    CALISIYOR = false;
  }
}

// ---- node listesi ve "Rengi oluştur" (0.4.0) ---------------------------------------------------------------
// Color Lab'ın DaVinci'deki node sırası (Color Lab notu, 23 Ara). Her node Premiere'de AYRI bir Lumetri katmanı olur; Lumetri karşılığı
// olmayanlar (alanlar boş) yalnız gösterilir. Panel plan YAZMAZ ve değeri kendisi uygulamaz: istenen değerler ve Güç ekibe mesaj olur.
// "Hemen uygula" açıksa (0.4.9, kullanıcı istedi; varsayılan açık) isteğe `hemen: true` konur: Dialab planı kendi sınırlarıyla (küçük değerler,
// tek klip, yalnız renk) denetler, uygunsa Onayla beklemeden uygular, değilse plan yine "Onayla"ya düşer. Ek model çağrısı yok.
const NODLAR = [
  {ad: "01 CST IN", alanlar: []},
  {ad: "02 DENGE", alanlar: ["pozlama", "sicaklik", "tint"]},
  {ad: "03 ELLE", alanlar: ["soluk"]},
  {ad: "04 DRT", alanlar: []},
  {ad: "05 KONTRAST", alanlar: ["kontrast", "parlak", "golge", "beyazlar", "siyahlar"]},
  {ad: "06 DOYGUNLUK", alanlar: ["doygunluk", "canlilik"]},
  {ad: "07 RENK AYRIMI", alanlar: []},
  {ad: "08 RENK TONU", alanlar: []},
  {ad: "09 GLOW", alanlar: []},
  {ad: "10 GREN", alanlar: []},
  {ad: "11 PARLAKLIK", alanlar: []},
];
const ALAN_ETIKET = {
  pozlama: "Pozlama", sicaklik: "Sıcaklık", tint: "Tint", soluk: "Soluk", kontrast: "Kontrast", parlak: "Parlak",
  golge: "Gölge", beyazlar: "Beyazlar", siyahlar: "Siyahlar", doygunluk: "Doygunluk", canlilik: "Canlılık",
};
let NOD_SECILI = "02 DENGE";
const NOD_DEGER = {};  // node adı → {alan: yazılan metin}
let NOD_UYGULANAN = new Set();
let NOD_UYGULANAN_IMZA = "";

function nodSec(ad) {
  if (!NODLAR.some((n) => n.ad === ad)) return;
  NOD_SECILI = ad;
  nodCiz();
}

function nodDetayCiz() {
  const kap = oge("nod-detay");
  if (!kap) return;
  bosalt(kap);
  const n = NODLAR.find((x) => x.ad === NOD_SECILI);
  if (!n) return;
  const baslik = document.createElement("div");
  baslik.className = "ad";
  baslik.textContent = n.ad;
  kap.appendChild(baslik);
  if (n.alanlar.length === 0) {
    const d = document.createElement("div");
    d.className = "soluk";
    d.textContent = "Bu node'un Premiere'de (Lumetri'de) karşılığı yok. Ekip bunu öneri olarak yazar, planda uygulanmaz.";
    kap.appendChild(d);
    return;
  }
  for (const alan of n.alanlar) {
    const satir = document.createElement("div");
    satir.className = "alan";
    const etiket = document.createElement("span");
    etiket.textContent = ALAN_ETIKET[alan];
    satir.appendChild(etiket);
    const kutu = document.createElement("input");
    kutu.type = "text";
    kutu.placeholder = RENK_ALANLAR[alan][2] + " .. " + RENK_ALANLAR[alan][3] + " (boş: ekip)";  // aralık kutuda, etiket kısa: satır tek satır kalır
    kutu.value = (NOD_DEGER[n.ad] && NOD_DEGER[n.ad][alan]) || "";
    const yaz = () => { (NOD_DEGER[n.ad] = NOD_DEGER[n.ad] || {})[alan] = String(kutu.value || ""); };
    kutu.addEventListener("input", yaz);
    kutu.addEventListener("change", yaz);
    satir.appendChild(kutu);
    kap.appendChild(satir);
  }
}

function nodCiz() {
  const liste = oge("nod-liste");
  if (liste) {
    bosalt(liste);
    for (const n of NODLAR) {
      const d = document.createElement("div");
      d.className = "nod" + (n.ad === NOD_SECILI ? " secili" : "") + (n.alanlar.length === 0 ? " bos" : "");
      d.textContent = (NOD_UYGULANAN.has(n.ad) ? "✓ " : "") + n.ad + (n.alanlar.length === 0 ? " · Lumetri'de yok" : "");
      d.addEventListener("click", () => nodSec(n.ad));
      liste.appendChild(d);
    }
  }
  nodDetayCiz();
}

// ✓: nodlar.json'da (bu eklentinin kendi kaydı) o adla bir katman yazılmış.
async function nodYenile() {
  const kayit = await nodKayitlariOku();
  const set = new Set();
  for (const sira of Object.values(kayit)) {
    if (!sira || typeof sira !== "object") continue;
    for (const klip of Object.values(sira)) {
      if (klip && typeof klip === "object") for (const ad of Object.keys(klip)) set.add(ad);
    }
  }
  const imza = Array.from(set).sort().join("|");
  if (imza !== NOD_UYGULANAN_IMZA) {
    NOD_UYGULANAN = set;
    NOD_UYGULANAN_IMZA = imza;
    nodCiz();
  }
}

// Panelde yazılanların doğrulanmış hâli (Güç, Kamera, node alanları). Hata varsa Error fırlatır (hiçbir şey gönderilmez).
function renkGirdisi() {
  const gucKutu = oge("guc");
  const gucHam = String((gucKutu && gucKutu.value) || "").trim();
  const guc = gucHam === "" ? 100 : (/^\d{1,3}$/.test(gucHam) ? Number(gucHam) : NaN);
  if (!(guc >= 0 && guc <= 100)) throw new Error("Güç 0 ile 100 arasında bir sayı olmalı.");
  const kameraKutu = oge("kamera");
  const kamera = String((kameraKutu && kameraKutu.value) || "").trim();
  if (kamera.length > 40 || /[\u0000-\u001f`]/.test(kamera)) throw new Error("Kamera: en çok 40 karakter, tek satır, ` işareti olmadan.");
  const elle = {};
  const istenen = [];
  for (const n of NODLAR) {
    const parcalar = [];
    for (const alan of n.alanlar) {
      const ham = String(((NOD_DEGER[n.ad] || {})[alan]) || "").trim().replace(",", ".");
      if (ham === "") continue;
      const deger = Number(ham);
      const [, , alt, ust] = RENK_ALANLAR[alan];
      if (!Number.isFinite(deger)) throw new Error(n.ad + " · " + ALAN_ETIKET[alan] + ": sayı yaz.");
      if (deger < alt || deger > ust) throw new Error(n.ad + " · " + ALAN_ETIKET[alan] + ": " + alt + " ile " + ust + " arasında olmalı.");
      parcalar.push(alan + "=" + deger);
      (elle[n.ad] = elle[n.ad] || {})[alan] = deger;
    }
    if (parcalar.length > 0) istenen.push(n.ad + ": " + parcalar.join(", "));
  }
  return {guc: guc, kamera: kamera, elle: elle, istenen: istenen};
}

// Yazılan değerlerden ve Güç'ten ekibe giden tek mesaj (Color Lab motoru ayarlı değilse ekip yazar). Hata varsa Error fırlatır.
function renkMesaji(secim) {
  const {guc, kamera, istenen} = renkGirdisi();
  const notKutu = oge("yaz");
  const not = String((notKutu && notKutu.value) || "").trim();
  const karsiliklar = NODLAR.filter((n) => n.alanlar.length > 0).map((n) => n.ad + " (" + n.alanlar.join(", ") + ")").join("; ");
  const kameraNotu = kamera
    ? " Kamera: " + kamera + ". Lumetri giriş dönüşümü yapmaz: klip log ise değerleri bu girişe göre seç."
    : " Kamera: belirtilmedi (klibin log mu Rec.709 mu olduğu bilinmiyor): değerleri küçük tut, açıklamada kamera belirsiz de.";
  const metin = "[Premiere paneli] Rengi oluştur. Güç: %" + guc + "." + kameraNotu
    + (istenen.length > 0 ? " İstediğim değerler (aralığın dışına çıkma): " + istenen.join(" | ") + "." : " Değerleri sen seç.")
    + (not ? " Not: " + not.replace(/[\s.!?]+$/, "") + "." : "")
    + (secim && secim.length > 0 ? " Planda YALNIZ şu node'lar: " + secim.join(", ") + " (başka node yazma)." : "")
    + " Node sırası: " + NODLAR.map((n) => n.ad).join(", ") + ". Premiere'de karşılığı olanlar (alan adları plandaki gibi): " + karsiliklar + ". Karşılığı olmayanları plana koyma, açıklamada öner."
    + " Planı yanıtının SONUNA ```arac bloğu olarak yaz (Premiere aracı, renk işlemi, olc: true). Hedef klip notumda yazıyorsa o, yazmıyorsa aktif sıranın ilk klibi."
    + " DURUM'da bir renk kopyası varsa planda sıra olarak o kopyanın adını yaz (aynı node adları aynı katmanları günceller, yeni kopya açılmaz); yoksa asıl sırayı yaz."
    + " Her node ayrı Lumetri katmanı, node adı aynen \"02 DENGE\" gibi."
    + (guc < 100 ? " Güç %" + guc + ": değerleri tam gücün %" + guc + "'ine ölçekle, planda ölçeklenmiş son değerleri yaz." : "")
    + " Kısa tut.";
  if (metin.length > SOHBET_MESAJ_MAX) throw new Error("Not çok uzun; kısalt.");
  return metin;
}

// Color Lab motoru (0.5.2): aynı istekle yapılandırılmış seçimler de gider (Kamera, Yoğunluk, işaretli node'lar, elle yazılan değerler, motorun modeli,
// oynatma çizgisinin saniyesi). Dialab motor ayarlıysa rengi motora yaptırır, değilse bu nesneyi yok sayıp metni ekibe verir. Plan metni gitmez.
async function oynatmaOku() {
  try {
    const proje = await ppro.Project.getActiveProject();
    const sira = proje ? await proje.getActiveSequence() : null;
    const t = sira ? sn(await sira.getPlayerPosition()) : null;
    return t !== null && t >= 0 ? t : null;
  } catch (e) { return null; }
}

async function renkNesnesi(secim) {
  const g = renkGirdisi();
  return {kamera: g.kamera, yogunluk: g.guc, sadece: Array.isArray(secim) ? secim : [], elle: g.elle, model: MOTOR_MODEL, oynatma: await oynatmaOku()};
}

let MOTOR_MODEL = true;  // motorun kendi Claude çağrısı (klip başına en çok 2); kapalıysa yalnız ölçüm ve kurallar, çağrı yok
function motorModelYaz() {
  yazi("motor-model", "Motor modeli: " + (MOTOR_MODEL ? "açık" : "kapalı"));
}

let HEMEN = true;  // "Hemen uygula" (0.4.9): açılışta açık; Dialab küçük olmayan planı yine Onayla'ya bırakır
function hemenYaz() {
  yazi("hemen", "Hemen uygula: " + (HEMEN ? "açık" : "kapalı"));
}

// Resolve'daki Color Lab penceresindeki "ya da sadece istediğini ekle" (0.5.0): işaretlenen gruplar ilgili node'lara çevrilir, istek yine
// tek mesajdır (ek çağrı yok). Stil/Look ve CST Premiere'de karşılıksız olduğu için seçenek yok.
const SECENEKLER = [["sec-denge", "02 DENGE"], ["sec-isik", "05 KONTRAST"], ["sec-doygunluk", "06 DOYGUNLUK"]];

async function secilenleriEkle() {
  const secim = SECENEKLER.filter(([kimlik]) => { const o = oge(kimlik); return !!(o && o.checked); }).map(([, ad]) => ad);
  if (secim.length === 0) { yazi("hata", "En az birini işaretle: Beyaz ayarı, Işık ya da Doygunluk."); return; }
  await renkOlustur(secim);
}

// Gerçek Premiere'de (0.5.2) Kamera listesi ilk açılışta boş görünüyordu: ilk seçenek ("Belirsiz") açıkça seçilir.
function kameraHazirla() {
  const o = oge("kamera");
  if (!o) return;
  try { o.selectedIndex = 0; } catch (e) { /* liste seçimi desteklenmiyorsa varsayılan görünüm kalır */ }
}

function gucYaz() {
  const o = oge("guc");
  yazi("guc-deger", o ? String(o.value) : "");
}

async function renkOlustur(secim) {
  if (await motorDurumTazele()) {  // motor çalışıyor: Dialab'a hiç uğramadan (0.6.0)
    await motorRenkOlustur(secim);
    return;
  }
  if (await motorKuruluMu()) {  // 0.6.1: bu Mac'te motor kurulu ama uyuyor ya da kapalı: uyandır; Dialab ekibine (kredi) DÜŞME
    await motorRenkOlustur(secim, true);
    return;
  }
  let metin = "";
  let renk = null;
  try {
    metin = renkMesaji(Array.isArray(secim) ? secim : null);
    renk = await renkNesnesi(secim);
  } catch (e) { yazi("hata", e && e.message ? e.message : String(e)); return; }
  await sohbetIstegi("mesaj", {metin: metin, plan_iste: true, hemen: HEMEN, renk: renk});
  const notKutu = oge("yaz");
  if (notKutu) notKutu.value = "";
  yazi("hata", "");
  kapat("gonder", true);
  kapat("rengi-olustur", true);  // Dialab "ekip yazıyor" deyince zaten kapalı kalır; çift gönderme olmasın
  kapat("secilenleri-ekle", true);
  sekmeSec("sohbet");  // ekip burada yazar
}

// ---- Color Lab motoru, Dialab'sız (0.6.0) -------------------------------------------------------------------------
// Mac'te Color Lab motoru küçük bir arka plan süreci olarak (premiere_cli.py --izle) çalışır ve her 2 sn'de `motor/durum.json` yazar. Panel:
// (1) oynatma çizgisindeki klibi bulur, (2) karesini kendi dışa aktarır, (3) isteği `motor/gelen/<id>.json` olarak bırakır, (4) motorun
// `motor/giden/<id>.json` yanıtını doğrular, (5) değerleri Lumetri'ye (yalnız sıranın kopyasına) kendisi yazar. Dialab bu yolda YOKTUR:
// ne açık olması gerekir ne model çağrısı yapar. Plan yine "Hemen uygula" sınırlarının içindeyse hemen uygulanır, dışındaysa panelde Onayla bekler.
// Motorun iç kuralları (eşleme, stil, ders defteri) bu dosyaya ve depoya girmez; buraya yalnız sayılar gelir.
const MOTOR_NODLAR = {
  "02 DENGE": ["pozlama", "sicaklik", "tint"],
  "03 ELLE": ["soluk"],
  "05 KONTRAST": ["kontrast", "parlak", "golge", "beyazlar", "siyahlar"],
  "06 DOYGUNLUK": ["doygunluk", "canlilik"],
};
// Aktif sıra renk kopyasıysa karede klibin eski rengi de vardır: motor ham kareyi ölçsün diye ölçümden önce yalnız bu dört node tarafsıza döner.
const MOTOR_SIFIR = {
  "02 DENGE": {pozlama: 0, sicaklik: 0, tint: 0},
  "03 ELLE": {soluk: 0},
  "05 KONTRAST": {kontrast: 0, parlak: 0, golge: 0, beyazlar: 0, siyahlar: 0},
  "06 DOYGUNLUK": {doygunluk: 100, canlilik: 0},
};
// "Hemen uygula" sınırları: Python'daki konular.ARAC_PREMIERE_HEMEN ile AYNI (test denetler). Sınırı gevşetmek AGENTS.md "Dur ve sor" listesindedir.
const HEMEN_SINIR = {
  pozlama: [-1, 1], sicaklik: [-20, 20], tint: [-20, 20],
  kontrast: [-20, 20], parlak: [-20, 20], golge: [-20, 20], beyazlar: [-20, 20], siyahlar: [-20, 20],
  doygunluk: [80, 120], canlilik: [-20, 20], soluk: [0, 20],
};
const HEMEN_ADIM = 12;
const MOTOR_ESKI_MS = 8000;       // nabız bu kadar tazeyse motor çalışıyor sayılır
const MOTOR_OLU_MS = 30000;       // yanıt beklerken nabız bu kadar durursa motor kapanmış sayılır
const MOTOR_PLAN_OMUR_MS = 30 * 60 * 1000;
const MOTOR_UYANDIR_EN_COK = 5;         // motor/uyandir/ içinde en çok bu kadar dosya kalır
const MOTOR = {canli: false, surum: "", akis: false, asama: "", hata: "", sonuc: [], bekleyen: null, bekle_ms: 90000, bekle_model_ms: 240000, yoklama_ms: 400,
  uyanma_ms: 30000, uyandir_aralik_ms: 30000, kuruldu: false, son_uyandirma: 0, sifirlandi: false};  // uyandir_aralik_ms: ardışık uyandırma dosyaları arasında en az bu kadar

function motorYol(alt) {
  return klasorYolu() + "/motor" + alt;
}

function motorBekle(ms) {
  return new Promise((coz) => setTimeout(coz, ms));
}

async function motorNabzOku() {
  try {
    const metin = await fs.readFile(motorYol("/durum.json"), {encoding: "utf-8"});
    if (typeof metin !== "string" || metin.length > 20000) return null;
    const o = JSON.parse(metin);
    if (!o || typeof o !== "object" || o.motor !== "premiere_cli" || typeof o.zaman !== "number" || !Number.isFinite(o.zaman)) return null;
    return {yas: Math.abs(Date.now() - o.zaman), surum: typeof o.motor_surum === "string" ? kisalt(o.motor_surum, 20) : ""};
  } catch (e) { return null; }
}

async function motorDurumTazele() {
  const nabiz = await motorNabzOku();
  MOTOR.canli = !!(nabiz && nabiz.yas < MOTOR_ESKI_MS);
  MOTOR.surum = MOTOR.canli ? nabiz.surum : "";
  if (MOTOR.canli && !MOTOR.kuruldu) {  // motor bu Mac'te bir kez göründü: işaret bırak (yardımcı kapanınca durum.json silinebilir)
    MOTOR.kuruldu = true;
    try { await jsonYaz(motorYol("/kuruldu.json"), {surum: 1, zaman: Date.now()}); } catch (e) { /* işaret yazılamazsa bu açılışta yine bilinir */ }
  }
  return MOTOR.canli;
}

// Bu Mac'te Color Lab motoru bir kez çalıştı mı (işaret dosyası ya da bayat nabız)? Evetse "kapalı" demek "kurulu ama uyuyor" demektir: panel Dialab ekibine düşmez.
async function motorKuruluMu() {
  if (MOTOR.kuruldu) return true;
  if (await varMi(motorYol("/kuruldu.json")) || await varMi(motorYol("/durum.json"))) {
    MOTOR.kuruldu = true;
    return true;
  }
  return false;
}

// Uyandırma: motor/uyandir/ klasörüne küçük bir dosya bırakır. Mac'te bekleyen bir kayıt (launchd) bu klasörü izler ve motoru aynı sabit komutla başlatır;
// dosyanın içeriği komuta girmez. Panel program başlatmaz, ağa çıkmaz. En çok 30 sn'de bir, klasörde en çok 5 dosya kalır.
async function motorUyandir(zorla) {
  const simdi = Date.now();
  if (!zorla && simdi - MOTOR.son_uyandirma < MOTOR.uyandir_aralik_ms) return false;
  MOTOR.son_uyandirma = simdi;
  const klasor = motorYol("/uyandir");
  try { await fs.mkdir(klasor, {recursive: true}); } catch (e) { /* zaten varsa sorun değil */ }
  try {
    const adlar = (await fs.readdir(klasor)).filter((a) => typeof a === "string" && /^[0-9]{10,16}\.json$/.test(a)).sort();
    for (const a of adlar.slice(0, Math.max(0, adlar.length - (MOTOR_UYANDIR_EN_COK - 1)))) {
      try { await fs.unlink(klasor + "/" + a); } catch (e) { /* silinemezse sorun değil */ }
    }
  } catch (e) { /* klasör okunamazsa yine de dene */ }
  try {
    await jsonYaz(klasor + "/" + simdi + ".json", {surum: 1, zaman: simdi});
    return true;
  } catch (e) { return false; }
}

async function motorUyanmayiBekle(ms) {
  const bitis = Date.now() + ms;
  while (Date.now() < bitis) {
    if (await motorDurumTazele()) return true;
    await motorBekle(MOTOR.yoklama_ms);
  }
  return await motorDurumTazele();
}

// Bir renk kopyasının asıl sırası: adı kopya adının başında duran, ardından harf ya da rakam gelmeyen EN UZUN asıl (kopya olmayan) sıra adı; yoksa "".
// Salt ad önekine bakmak "Reel" aktifken "Reel Final Copy"yi (başka sıranın kopyası) bu sıranın sayardı. Python'daki konular.premiere_kopya_sahibi ile AYNI.
function kopyaSahibi(kopyaAd, siralar) {
  let sahip = "";
  for (const s of siralar) {
    if (s.kopya || typeof s.ad !== "string" || !s.ad || !kopyaAd.startsWith(s.ad)) continue;
    const sonraki = kopyaAd.slice(s.ad.length, s.ad.length + 1);  // regex özelliği kullanılmaz: UXP'de desteklenmezse bütün panel açılmaz
    if (sonraki && (sonraki.toLowerCase() !== sonraki.toUpperCase() || (sonraki >= "0" && sonraki <= "9"))) continue;  // harf ya da rakam: ad devam ediyor, başka sıra
    if (s.ad.length > sahip.length) sahip = s.ad;
  }
  return sahip;
}

// Rengi verilecek klip: aktif sırada oynatma çizgisinin altındaki video klibi (üst iz kazanır). Python'daki konular.premiere_hedef_klip ile AYNI.
function motorHedefKlip(durum, oynatma) {
  if (!durum || typeof durum !== "object" || !durum.proje) throw new Error("Premiere'de açık proje yok.");
  const siralar = (Array.isArray(durum.siralar) ? durum.siralar : []).filter((x) => x && typeof x === "object");
  const aktif = siralar.find((x) => x.aktif);
  if (!aktif) throw new Error("Premiere'de aktif sıra yok; bir sıra aç.");
  const zaman = typeof oynatma === "number" && Number.isFinite(oynatma) ? oynatma : aktif.oynatma;
  if (typeof zaman !== "number" || !Number.isFinite(zaman) || zaman < 0) throw new Error("Oynatma çizgisi okunamadı. Çizgiyi bir klibin üstüne koy, paneli birkaç saniye sonra yine dene.");
  const adaylar = [];
  for (const k of Array.isArray(aktif.klipler) ? aktif.klipler : []) {
    if (!k || typeof k !== "object") continue;
    if (![k.iz, k.bas, k.son].every((v) => typeof v === "number" && Number.isFinite(v))) continue;
    if (k.bas - 0.001 <= zaman && zaman < k.son) adaylar.push({iz: Math.trunc(k.iz), bas: k.bas, son: k.son, ad: typeof k.ad === "string" ? k.ad : ""});
  }
  if (adaylar.length === 0) throw new Error("Oynatma çizgisinin altında klip yok. Çizgiyi rengi verilecek klibin üstüne koy.");
  const hedef = adaylar.reduce((a, b) => (b.iz > a.iz ? b : a));
  let sira = "aktif";
  const ad = typeof aktif.ad === "string" ? aktif.ad : "";
  if (!aktif.kopya && ad) {
    const kopyalar = siralar.filter((x) => x.kopya && !x.aktif && typeof x.ad === "string" && kopyaSahibi(x.ad, siralar) === ad);
    if (kopyalar.length > 0) sira = kopyalar[kopyalar.length - 1].ad;
  }
  return Object.assign({}, hedef, {sira: sira, kopya_aktif: !!aktif.kopya});
}

function motorMetin(deger, uzunluk) {
  if (typeof deger !== "string") return "";
  const temiz = deger.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, " ").replace(/`/g, "'");
  return temiz.split(/\s+/).filter(Boolean).join(" ").slice(0, uzunluk);
}

// Motorun JSON'u: yalnız bilinen node ve alanlar, yalnız sayılar; sınır dışı değer sınıra çekilir ve uyarı yazılır. Python'daki konular.premiere_motor_dogrula ile AYNI.
function motorDogrula(ham) {
  if (!ham || typeof ham !== "object" || Array.isArray(ham)) throw new Error("Motorun yanıtı okunamadı.");
  if (ham.tamam !== true) throw new Error(motorMetin(ham.hata, 200) || "Motor değer üretemedi.");
  const nodlar = {};
  const uyarilar = [];
  const kaynakNodlar = ham.nodlar && typeof ham.nodlar === "object" && !Array.isArray(ham.nodlar) ? ham.nodlar : {};
  for (const node of Object.keys(MOTOR_NODLAR)) {
    const kaynak = kaynakNodlar[node];
    if (!kaynak || typeof kaynak !== "object" || Array.isArray(kaynak)) continue;
    const temiz = {};
    for (const alan of MOTOR_NODLAR[node]) {
      let deger = kaynak[alan];
      if (typeof deger !== "number" || !Number.isFinite(deger)) continue;
      const alt = RENK_ALANLAR[alan][2];
      const ust = RENK_ALANLAR[alan][3];
      if (deger < alt || deger > ust) {
        uyarilar.push(alan + " sınıra çekildi (" + deger + ")");
        deger = Math.min(Math.max(deger, alt), ust);
      }
      temiz[alan] = alan === "pozlama" ? Math.round(deger * 100) / 100 : Math.round(deger);
    }
    if (Object.keys(temiz).length > 0) nodlar[node] = temiz;
  }
  if (Object.keys(nodlar).length === 0) throw new Error("Motor kullanılabilir değer üretmedi.");
  const p = ham.puan;
  const puan = typeof p === "number" && Number.isFinite(p) && p >= 0 && p <= 10 ? Math.round(p) : null;
  const c = ham.model_cagri;
  const cagri = Number.isInteger(c) && c >= 0 && c <= 2 ? c : 0;
  for (const u of (Array.isArray(ham.uyarilar) ? ham.uyarilar : []).slice(0, 5)) {
    const t = motorMetin(u, 120);
    if (t) uyarilar.push(t);
  }
  return {nodlar: nodlar, puan: puan, yorum: motorMetin(ham.yorum, 300), model_cagri: cagri, uyarilar: uyarilar.slice(0, 5)};
}

// "Hemen uygula" sınırları: uygunsa "", değilse nedeni. Python'daki konular.arac_premiere_hemen_uygun ile AYNI.
function hemenUygun(adimlar) {
  if (!Array.isArray(adimlar) || adimlar.length === 0 || adimlar.length > HEMEN_ADIM) return "plan " + HEMEN_ADIM + " adımdan uzun";
  if (adimlar.some((a) => !a || a.islem !== "renk")) return "planda renk dışında iş var";
  const renkli = adimlar.filter((a) => RENK_SIRA.some((alan) => a[alan] !== undefined));
  if (new Set(renkli.map((a) => a.iz + "@" + a.bas)).size > 1) return "plan birden çok klibe renk veriyor";
  for (const a of adimlar) {
    for (const alan of Object.keys(HEMEN_SINIR)) {
      const d = a[alan];
      if (d !== undefined && !(d >= HEMEN_SINIR[alan][0] && d <= HEMEN_SINIR[alan][1])) return alan + " " + d + " küçük aralığın (" + HEMEN_SINIR[alan][0] + " .. " + HEMEN_SINIR[alan][1] + ") dışında";
    }
  }
  return "";
}

function motorSifirAdimlari(klip) {
  const adimlar = Object.keys(MOTOR_SIFIR).map((node) => Object.assign({islem: "renk", sira: "aktif", iz: klip.iz, bas: klip.bas, node: node}, MOTOR_SIFIR[node]));
  adimlar.push({islem: "renk", sira: "aktif", iz: klip.iz, bas: klip.bas, olc: true});
  return adimlar;
}

function motorPlanAdimlari(klip, nodlar) {
  return Object.keys(MOTOR_NODLAR).filter((node) => nodlar[node]).map((node) => Object.assign({islem: "renk", sira: klip.sira, iz: klip.iz, bas: klip.bas, node: node}, nodlar[node]));
}

function motorAsama(metin) {
  MOTOR.asama = metin;
  yazi("is-durum", metin);
}

// Yanıt = tek dosya; bozuksa kısa süre yeniden denenir (yazan tarafın atomik yazması beklenir). Motor nabzı uzun süre durursa beklemeden bırakılır.
async function motorYanit(kimlik, bekleMs) {
  const yol = motorYol("/giden/" + kimlik + ".json");
  const bitis = Date.now() + bekleMs;
  let bozuk = 0;
  while (Date.now() < bitis) {
    let metin = null;
    try { metin = await fs.readFile(yol, {encoding: "utf-8"}); } catch (e) { metin = null; }
    if (typeof metin === "string" && metin.length > 0) {
      if (metin.length > 200000) {
        try { await fs.unlink(yol); } catch (e) { /* silinemezse sorun değil */ }
        throw new Error("Motorun yanıtı çok büyük.");
      }
      try {
        const ham = JSON.parse(metin);
        try { await fs.unlink(yol); } catch (e) { /* silinemezse sorun değil */ }
        return ham;
      } catch (e) {
        bozuk++;
        if (bozuk >= 3) {
          try { await fs.unlink(yol); } catch (e2) { /* sorun değil */ }
          throw new Error("Motorun yanıtı okunamadı.");
        }
      }
    }
    const nabiz = await motorNabzOku();
    if (!nabiz || nabiz.yas > MOTOR_OLU_MS) throw new Error("Color Lab motoru kapanmış görünüyor (arka plan betiği yanıt vermiyor).");
    await motorBekle(MOTOR.yoklama_ms);
  }
  throw new Error("Color Lab motoru zamanında yanıt vermedi.");
}

function motorPlanSatirlari(sonuc) {
  const satirlar = [];
  for (const a of Array.isArray(sonuc.adimlar) ? sonuc.adimlar : []) if (a && a.not) satirlar.push(kisalt(a.not, 200));
  if (!sonuc.tamam) satirlar.push("Hata: " + kisalt(sonuc.hata || "plan uygulanamadı", 200));
  return satirlar;
}

function motorButonlar(kapali) {
  kapat("rengi-olustur", kapali);
  kapat("secilenleri-ekle", kapali);
}

// Yerel durumu ekrana yazar (Dialab sohbeti çizilirken de, motor tek başınayken de): bekleyen plan, aşama, sonuç, hata.
function motorGoster() {
  const b = MOTOR.bekleyen;
  if (b) {
    gorunur("bekleyen", true);
    yazi("plan-ad", "Plan: " + b.ad);
    satirlarKutusu("plan-ozet", b.ozet);
    kapat("onayla", false);
    kapat("vazgec", false);
  }
  if (b) satirlarKutusu("is", []);  // plan beklerken sonuç kutusu yer tutmaz (Renk sekmesi 340x700'de taşıyordu)
  else if (MOTOR.sonuc.length > 0) satirlarKutusu("is", MOTOR.sonuc);
  if (MOTOR.asama) yazi("is-durum", MOTOR.asama);
  if (MOTOR.hata) yazi("hata", MOTOR.hata);
  if (MOTOR.akis) motorButonlar(true);
}

async function motorRenkOlustur(secim, uyandir) {
  if (MOTOR.akis) return;
  let g = null;
  try { g = renkGirdisi(); } catch (e) { MOTOR.hata = e && e.message ? e.message : String(e); motorGoster(); return; }
  const sadece = Array.isArray(secim) ? secim.filter((n) => MOTOR_NODLAR[n]) : [];
  MOTOR.akis = true;
  CALISIYOR = true;
  MOTOR.hata = "";
  MOTOR.sonuc = [];
  MOTOR.bekleyen = null;
  yazi("hata", "");
  satirlarKutusu("is", []);
  gorunur("bekleyen", false);
  motorButonlar(true);
  MOTOR.sifirlandi = false;
  let tamam = false;
  try {
    if (uyandir) {
      motorAsama("Color Lab motoru uyandırılıyor…");
      await motorUyandir();
      let uyandi = await motorUyanmayiBekle(Math.floor(MOTOR.uyanma_ms / 2));
      if (!uyandi) {  // yardımcı tam kapanırken gelen uyandırma kaçabilir: yarı sürede bir kez daha
        await motorUyandir(true);
        uyandi = await motorUyanmayiBekle(Math.ceil(MOTOR.uyanma_ms / 2));
      }
      if (!uyandi) throw new Error("Color Lab motoru başlamadı. Mac'teki arka plan kaydını (motoru uyandıran kayıt) kontrol et. Renk için Dialab gerekmez, ekip sohbetine düşülmedi.");
    }
    await motorAkisi(g, sadece);
    tamam = true;
  } catch (e) {
    MOTOR.hata = kisalt((e && e.message ? e.message : String(e)) + (MOTOR.sifirlandi ? " Klibin eski rengi sıfırlanmış olabilir; Cmd+Z geri alır." : ""), 300);
  } finally {
    MOTOR.akis = false;
    CALISIYOR = false;
    MOTOR.asama = "";
    yazi("is-durum", "");
    motorButonlar(false);
  }
  SON_IS = "Motor " + (tamam ? "tamam" : "hata") + " (" + saatMetni(new Date()) + ")";
  ekrana("son", "Son iş: " + SON_IS);
  yazi("hata", MOTOR.hata);
  motorGoster();
}

async function motorAkisi(g, sadece) {
  motorAsama("Klip bulunuyor…");
  const klip = motorHedefKlip(await durumOku(), await oynatmaOku());
  const sifirla = klip.kopya_aktif && HEMEN;
  const adimlar = sifirla ? motorSifirAdimlari(klip) : [{islem: "renk", sira: "aktif", iz: klip.iz, bas: klip.bas, olc: true}];
  const kimlik = "motor" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const cikti = motorYol("/Dialab_Cikti/premiere_motor");
  try { await fs.mkdir(cikti, {recursive: true}); } catch (e) { /* klasör zaten varsa sorun değil */ }
  const kareAd = "kare_" + adimlar.length + ".png";
  try { await fs.unlink(cikti + "/" + kareAd); } catch (e) { /* eski kare yok */ }  // eski kare yeni diye okunmasın
  const olcPlan = {surum: 1, id: kimlik, adimlar: adimlar, cikti: cikti};
  const olcHata = planDogrula(olcPlan);
  if (olcHata) throw new Error("Ölçüm planı geçersiz: " + olcHata);
  motorAsama(sifirla ? "Klibin eski rengi sıfırlanıyor, kare ölçülüyor…" : "Kare ölçülüyor…");
  if (sifirla) MOTOR.sifirlandi = true;
  const olcum = await planiUygula(olcPlan);
  if (!olcum.tamam) throw new Error(kisalt(motorPlanSatirlari(olcum).slice(-1)[0] || "Kare alınamadı.", 200));
  const kare = cikti + "/" + kareAd;
  if (!(await varMi(kare))) throw new Error("Ölçüm karesi bulunamadı.");

  motorAsama("Color Lab motoru çalışıyor…" + (MOTOR_MODEL ? " (model çağrılı, 1-2 dk sürebilir)" : ""));
  const istekYolu = motorYol("/gelen/" + kimlik + ".json");
  await jsonYaz(istekYolu, {surum: 1, id: kimlik, kare: kare, kamera: g.kamera, yogunluk: g.guc, sadece: sadece.map((n) => n.split(" ")[0]), model: MOTOR_MODEL});
  let motor = null;
  try {
    motor = motorDogrula(await motorYanit(kimlik, MOTOR_MODEL ? MOTOR.bekle_model_ms : MOTOR.bekle_ms));
  } catch (e) {
    try { await fs.unlink(istekYolu); } catch (e2) { /* motor zaten almışsa dosya yoktur */ }  // yanıtsız kalan istek sonradan çalışıp kredi harcamasın
    throw e;
  }

  let nodlar = {};
  for (const n of Object.keys(motor.nodlar)) nodlar[n] = Object.assign({}, motor.nodlar[n]);
  for (const n of Object.keys(g.elle)) nodlar[n] = Object.assign(nodlar[n] || {}, g.elle[n]);
  if (sadece.length > 0) {
    const suz = {};
    for (const n of Object.keys(nodlar)) if (sadece.indexOf(n) >= 0) suz[n] = nodlar[n];
    nodlar = suz;
  }
  if (Object.keys(nodlar).length === 0) throw new Error("Motor seçilen node'lar için değer üretmedi.");
  const planAdimlari = motorPlanAdimlari(klip, nodlar);
  const plan = {surum: 1, id: kimlik + "-plan", adimlar: planAdimlari};
  const planHata = planDogrula(plan);
  if (planHata) throw new Error("Motor planı geçersiz: " + planHata);

  // Kutu küçük (UXP paneli kaydırılmaz): en önemli üç bilgi ilk satırlarda, uzun yorum ve notlar sonra.
  const satirlar = [(motor.puan !== null ? "Puan " + motor.puan + "/10 · " : "") + "Model çağrısı: " + motor.model_cagri + " · V" + klip.iz];
  satirlar.push("Node'lar: " + Object.keys(nodlar).join(", ") + ".");
  satirlar.push(kisalt(motor.yorum || "Değerler hazır.", 200));
  satirlar.push("Klip: " + kisalt(motorMetin(klip.ad, 40), 40) + " @" + klip.bas + " sn (motorun kendi Claude çağrısı, Dialab yok).");
  if (sifirla) satirlar.push("Klibin eski rengi sıfırlandı, motor ham kareyi ölçtü.");
  else if (klip.kopya_aktif) satirlar.push("Not: bu sıra renk kopyası; klipte eski renk varsa ölçüm onu da içerir (Hemen uygula açıkken önce sıfırlanır).");
  if (g.kamera && g.kamera.indexOf("Rec.709") !== 0) satirlar.push("Not: Premiere kareyi zaten görünen renkte verir; Program monitöründe klip düz (log) görünmüyorsa Kamera'yı Belirsiz bırak.");
  if (Object.keys(g.elle).length > 0) satirlar.push("Elle yazdığın değerler motorunkilerin yerine geçti.");
  for (const u of motor.uyarilar.slice(0, 3)) satirlar.push("Uyarı: " + u);

  const neden = hemenUygun(planAdimlari);
  if (HEMEN && !neden) {
    motorAsama("Renk uygulanıyor…");
    const sonuc = await planiUygula(plan);
    MOTOR.sonuc = satirlar.concat(motorPlanSatirlari(sonuc));
    if (!sonuc.tamam) throw new Error(kisalt(motorPlanSatirlari(sonuc).slice(-1)[0] || "Renk uygulanamadı.", 200));
  } else {
    const ozet = planAdimlari.map((a) => "V" + a.iz + " @" + a.bas + " sn · node " + a.node + ": " + RENK_SIRA.filter((alan) => a[alan] !== undefined).map((alan) => alan + " " + degerMetni(a[alan])).join(", "));
    MOTOR.bekleyen = {id: kimlik, ad: "Color Lab motoru (" + (neden ? kisalt(neden, 60) : "Hemen uygula kapalı") + ")", plan: plan, ozet: ozet, satirlar: satirlar, zaman: Date.now()};
    MOTOR.sonuc = satirlar.concat([neden ? "Onayını bekliyor: " + neden + "." : "Onayını bekliyor (Hemen uygula kapalı)."]);
  }
}

async function motorOnayla() {
  const b = MOTOR.bekleyen;
  if (!b || MOTOR.akis) return;
  MOTOR.bekleyen = null;
  if (Date.now() - b.zaman > MOTOR_PLAN_OMUR_MS) {
    MOTOR.hata = "Plan 30 dakikayı geçti; Rengi oluştur'a yeniden bas.";
    gorunur("bekleyen", false);
    yazi("hata", MOTOR.hata);
    return;
  }
  MOTOR.akis = true;
  CALISIYOR = true;
  MOTOR.hata = "";
  gorunur("bekleyen", false);
  motorButonlar(true);
  motorAsama("Renk uygulanıyor…");
  try {
    const sonuc = await planiUygula(b.plan);
    MOTOR.sonuc = b.satirlar.concat(motorPlanSatirlari(sonuc));
    if (!sonuc.tamam) MOTOR.hata = kisalt(motorPlanSatirlari(sonuc).slice(-1)[0] || "Renk uygulanamadı.", 200);
  } catch (e) {
    MOTOR.hata = kisalt(e && e.message ? e.message : String(e), 300);
  } finally {
    MOTOR.akis = false;
    CALISIYOR = false;
    MOTOR.asama = "";
    yazi("is-durum", "");
    motorButonlar(false);
  }
  yazi("hata", MOTOR.hata);
  motorGoster();
}

function motorVazgec() {
  if (!MOTOR.bekleyen) return;
  MOTOR.sonuc = MOTOR.bekleyen.satirlar.concat(["Vazgeçildi; hiçbir şey yazılmadı."]);
  MOTOR.bekleyen = null;
  gorunur("bekleyen", false);
  motorGoster();
}

// Dialab kapalıyken ya da bağlı değilken motor çalışıyorsa panel yine açılır (renk için Dialab gerekmez); ekip sohbeti için gerekir.
function motorYalnizCiz(anlik) {
  const dialabVar = !!(anlik && !anlik.eski);
  yazi("sohbet-durum", dialabVar ? "" : "Color Lab motoru hazır. Dialab kapalı: renk için gerekmez, ekip sohbeti için gerekir.");
  const baslat = dialabVar && anlik.hazir === false;
  gorunur("sohbet-baslat", baslat);
  if (baslat) yazi("aday", anlik.aday ? "Color Lab ekibi: " + metinKirp(anlik.aday, 80) : "Dialab'ta açık proje yok. Önce Dialab'ta bir proje aç.");
  gorunur("sohbet", true);
  yazi("oda", dialabVar ? "" : "Ekip sohbeti kapalı (Dialab açık değil).");
  const kap = oge("mesajlar");
  if (kap) bosalt(kap);
  yazi("is-durum", "");
  kapat("gonder", true);
  if (!MOTOR.bekleyen) gorunur("bekleyen", false);
  SOHBET_BEKLEYEN = null;
  SOHBET_ISTENDI = null;
  yazi("hata", "");
  motorGoster();
}

// ---- sohbet (0.3.0) ---------------------------------------------------------------------------------------

const SOHBET_ESKI_MS = 20000;
const SOHBET_MESAJ_MAX = 4000;
const SOHBET_GOSTER = 12;
const SOHBET_METIN_MAX = 2000;
const SOHBET_ARALIK_MS = 1500;
let SOHBET_BEKLEYEN = null;
let SOHBET_ISTENDI = null;  // bu plan için onay ya da vazgeç isteği yazıldı (çift tık ikinci istek yazmaz)
let SOHBET_ISTEK_ZAMANI = 0;
let SOHBET_SON_IMZA = "";

function oge(kimlik) {
  try { return document.getElementById(kimlik); } catch (e) { return null; }
}

function gorunur(kimlik, ac) {
  const o = oge(kimlik);
  if (o) o.style.display = ac ? "block" : "none";
  // Plan beklerken 'ya da sadece istediğini ekle' bloğu yer tutmaz: panel kaydırılmaz, 340x700'de plan kartı Renk sekmesini ~100 px taşırıyordu.
  if (kimlik === "bekleyen") {
    const g = oge("sec-grup");
    if (g) g.style.display = ac ? "none" : "block";
  }
}

// Panel dıştan kaydırılmıyor (gerçek Premiere'de görüldü), o yüzden uzun içerik sekmelere bölünür: Renk (Kamera, Güç, Rengi oluştur),
// Sohbet ve Gelişmiş (node listesi ve seçili node'un alanları; kullanıcı kararı 23 Ara: ana ekrandan Gelişmiş'e).
const SEKMELER = ["renk", "sohbet", "gelismis"];
function sekmeSec(ad) {
  if (!SEKMELER.includes(ad)) return;
  for (const k of SEKMELER) {
    gorunur("sayfa-" + k, k === ad);
    const o = oge("sekme-" + k);
    if (o) o.className = k === ad ? "acik" : "";
  }
  if (ad === "sohbet") {
    sohbetAltaKaydir();
    setTimeout(sohbetAltaKaydir, 80);
  }
}

// Boşken yer tutmaz (0.5.1, gerçek Premiere turu: üç boş kutu ~70 pt boşluk bırakıp Gelişmiş'te son alanı pencere dışına itiyordu).
const BOSKEN_GIZLI = new Set(["is-durum", "hata"]);
function yazi(kimlik, metin) {
  const o = oge(kimlik);
  if (!o) return;
  const yazilan = String(metin == null ? "" : metin);
  o.textContent = yazilan;
  if (BOSKEN_GIZLI.has(kimlik)) o.style.display = yazilan.length > 0 ? "block" : "none";
}

function kapat(kimlik, kapali) {
  const o = oge(kimlik);
  if (o) o.disabled = !!kapali;
}

function bosalt(o) {
  while (o.firstChild) o.removeChild(o.firstChild);
}

// Çok satırlı metin: her satır ayrı kutu (Premiere paneli satır sonunu korumayabilir). Her zaman düz metin (textContent).
function satirlarYaz(kap, metin) {
  const satirlar = String(metin == null ? "" : metin).split("\n");
  for (const s of satirlar) {
    const d = document.createElement("div");
    d.textContent = s.length === 0 ? " " : s;
    kap.appendChild(d);
  }
}

function satirlarKutusu(kimlik, satirlar) {
  const o = oge(kimlik);
  if (!o) return;
  bosalt(o);
  if (satirlar.length > 0) satirlarYaz(o, satirlar.join("\n"));
  if (kimlik === "is") o.style.display = satirlar.length > 0 ? "block" : "none";
}

// sohbet.json: yok ya da bozuksa null; Dialab 20 sn'dir yazmıyorsa {eski: true}.
async function sohbetOku() {
  try {
    const metin = await fs.readFile(klasorYolu() + "/sohbet.json", {encoding: "utf-8"});
    if (typeof metin !== "string" || metin.length > 200000) return null;
    const o = JSON.parse(metin);
    if (!o || typeof o !== "object" || typeof o.zaman !== "number") return null;
    if (Date.now() - o.zaman > SOHBET_ESKI_MS) return {eski: true};
    return o;
  } catch (e) { return null; }
}

// İstek = tek dosya; adı ad kuralına uyar, Dialab okuyunca siler. Plan metni hiçbir zaman gönderilmez.
async function sohbetIstegi(tur, ek) {
  const kimlik = Date.now() + "-" + Math.random().toString(36).slice(2, 8);
  await jsonYaz(klasorYolu() + "/sohbet_gelen/" + kimlik + ".json", Object.assign({surum: 1, tur: tur}, ek || {}));
}

function metinKirp(deger, uzunluk) {
  return kisalt(typeof deger === "string" ? deger : "", uzunluk);
}

// Sohbet sekmesi en yeni mesajda açılır (0.5.1: gerçek Premiere'de en eskiden başlıyordu). Sekme gösterilince yerleşim biraz geç kurulur: ikinci kez de denenir.
function sohbetAltaKaydir() {
  const kap = oge("mesajlar");
  if (!kap) return;
  try { kap.scrollTop = kap.scrollHeight; } catch (e) { /* kaydırma yoksa önemli değil */ }
}

function sohbetCiz(anlik) {
  if (MOTOR.canli && !(anlik && !anlik.eski && anlik.hazir)) {  // Dialab yok ya da ekip hazır değil ama motor çalışıyor (0.6.0)
    motorYalnizCiz(anlik);
    return;
  }
  if (!anlik || anlik.eski) {
    yazi("sohbet-durum", anlik && anlik.eski ? "Dialab yanıt vermiyor (kapalı olabilir). Dialab'ı aç." : "Dialab'tan haber yok. Dialab açık mı?");
    gorunur("sohbet-baslat", false);
    gorunur("sohbet", false);
    return;
  }
  yazi("sohbet-durum", "");
  if (!anlik.hazir) {
    gorunur("sohbet", false);
    gorunur("sohbet-baslat", true);
    yazi("aday", anlik.aday ? "Color Lab ekibi: " + metinKirp(anlik.aday, 80) : "Dialab'ta açık proje yok. Önce Dialab'ta bir proje aç.");
    return;
  }
  gorunur("sohbet-baslat", false);
  gorunur("sohbet", true);
  const oda = anlik.oda && typeof anlik.oda === "object" ? anlik.oda : {};
  yazi("oda", "Oda: " + metinKirp(oda.konu, 60) + " › " + metinKirp(oda.ad, 60));
  const kap = oge("mesajlar");
  if (kap) {
    bosalt(kap);
    const liste = Array.isArray(anlik.mesajlar) ? anlik.mesajlar.slice(-SOHBET_GOSTER) : [];
    for (const m of liste) {
      if (!m || typeof m !== "object") continue;
      const kim = m.kim === "sen" ? "sen" : (m.kim === "arac" ? "arac" : "ekip");
      const d = document.createElement("div");
      d.className = "mesaj " + kim;
      if (m.ad) {
        const baslik = document.createElement("div");
        baslik.className = "ad";
        baslik.textContent = metinKirp(m.ad, 60);
        d.appendChild(baslik);
      }
      satirlarYaz(d, metinKirp(m.metin, SOHBET_METIN_MAX));
      kap.appendChild(d);
    }
    sohbetAltaKaydir();
  }
  const mesgul = anlik.mesgul === true;
  yazi("is-durum", mesgul ? (typeof anlik.asama === "string" && anlik.asama ? kisalt(anlik.asama, 80) : "Ekip yazıyor…") : "");
  kapat("gonder", mesgul);
  kapat("rengi-olustur", mesgul);
  kapat("secilenleri-ekle", mesgul);
  const b = anlik.bekleyen && typeof anlik.bekleyen === "object" && typeof anlik.bekleyen.id === "string" ? anlik.bekleyen : null;
  if (b) {
    // Yeni plan, ya da istek yazılalı 4 sn geçti ve plan hâlâ bekliyor (Dialab reddetmiş olabilir: nedeni "hata" satırında): yeniden denenebilir.
    if (SOHBET_BEKLEYEN !== b.id || (SOHBET_ISTENDI === b.id && Date.now() - SOHBET_ISTEK_ZAMANI > 4000)) {
      SOHBET_ISTENDI = null;
      kapat("onayla", false);
      kapat("vazgec", false);
    }
    SOHBET_BEKLEYEN = b.id;
    gorunur("bekleyen", true);
    yazi("plan-ad", "Plan: " + metinKirp(b.ad, 80));
    satirlarKutusu("plan-ozet", (Array.isArray(b.ozet) ? b.ozet : []).slice(0, 30).map((x) => metinKirp(x, 300)));
  } else {
    SOHBET_BEKLEYEN = null;
    SOHBET_ISTENDI = null;
    gorunur("bekleyen", false);
  }
  // Onay bekleyen plan varken eski iş sonucu gösterilmez (0.5.1: kart + sonuç pencereyi doldurup Renk sekmesinin altını kesiyordu).
  const is_ = !b && anlik.is && typeof anlik.is === "object" ? anlik.is : null;
  satirlarKutusu("is", is_ ? ["İş: " + metinKirp(is_.durum, 20)].concat(Array.isArray(is_.ozet) ? is_.ozet.slice(0, 12).map((x) => metinKirp(x, 300)) : []) : []);
  yazi("hata", metinKirp(anlik.hata, 300));
  motorGoster();
}

async function sohbetTazele() {
  const anlik = await sohbetOku();
  await motorDurumTazele();
  let imza = "";
  try { imza = JSON.stringify(anlik, (k, v) => (k === "zaman" ? undefined : v)) + "|motor:" + (MOTOR.canli ? 1 : 0); } catch (e) { imza = ""; }
  if (imza !== SOHBET_SON_IMZA || !anlik) {
    SOHBET_SON_IMZA = imza;
    sohbetCiz(anlik);
  }
}

async function sohbetGonder() {
  const kutu = oge("yaz");
  if (!kutu) return;
  const metin = String(kutu.value || "").trim();
  if (!metin) return;
  if (metin.length > SOHBET_MESAJ_MAX) {
    yazi("hata", "Mesaj çok uzun (en çok " + SOHBET_MESAJ_MAX + " karakter).");
    return;
  }
  await sohbetIstegi("mesaj", {metin: metin});
  kutu.value = "";
  yazi("hata", "");
  kapat("gonder", true);  // Dialab "ekip yazıyor" deyince zaten kapalı kalır; çift gönderme olmasın
}

async function sohbetPlanIstegi(tur) {
  if (!SOHBET_BEKLEYEN || SOHBET_ISTENDI === SOHBET_BEKLEYEN) return;
  const kimlik = SOHBET_BEKLEYEN;
  SOHBET_ISTENDI = kimlik;
  SOHBET_ISTEK_ZAMANI = Date.now();
  kapat("onayla", true);
  kapat("vazgec", true);
  await sohbetIstegi(tur, {plan: kimlik});
}

function sohbetBagla() {
  const tikla = (kimlik, is) => {
    const o = oge(kimlik);
    if (o) o.addEventListener("click", () => is().catch((e) => yazi("hata", "Hata: " + kisalt(e && e.message ? e.message : e, 200))));
  };
  tikla("baslat", () => sohbetIstegi("baslat"));
  tikla("gonder", sohbetGonder);
  tikla("rengi-olustur", () => renkOlustur());
  tikla("secilenleri-ekle", secilenleriEkle);
  const gucKutu = oge("guc");
  if (gucKutu) {
    gucKutu.addEventListener("input", gucYaz);
    gucKutu.addEventListener("change", gucYaz);
  }
  gucYaz();
  kameraHazirla();
  tikla("hemen", async () => { HEMEN = !HEMEN; hemenYaz(); });
  hemenYaz();
  tikla("motor-model", async () => { MOTOR_MODEL = !MOTOR_MODEL; motorModelYaz(); });
  motorModelYaz();
  tikla("sekme-renk", async () => sekmeSec("renk"));
  tikla("sekme-sohbet", async () => sekmeSec("sohbet"));
  tikla("sekme-gelismis", async () => sekmeSec("gelismis"));
  sekmeSec("renk");
  nodCiz();
  tikla("onayla", () => (MOTOR.bekleyen ? motorOnayla() : sohbetPlanIstegi("onay")));
  tikla("vazgec", async () => (MOTOR.bekleyen ? motorVazgec() : sohbetPlanIstegi("iptal")));
  const kutu = oge("yaz");
  if (kutu) {
    kutu.addEventListener("keydown", (e) => {
      if (e && e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
        if (typeof e.preventDefault === "function") e.preventDefault();
        return sohbetGonder();
      }
      return undefined;
    });
  }
}

let SOHBET_TUR = 0;

async function sohbetDongusu() {
  try { await sohbetTazele(); } catch (e) { yazi("sohbet-durum", "Sohbet hatası: " + kisalt(e && e.message ? e.message : e, 200)); }
  try { if (SOHBET_TUR++ % 4 === 0) await nodYenile(); } catch (e) { /* ✓ işareti yoksa liste yine çalışır */ }
  setTimeout(sohbetDongusu, SOHBET_ARALIK_MS);
}

async function durumDongusu() {
  try {
    await durumYaz();
  } catch (e) {
    ekrana("durum", "Hata: " + kisalt(e && e.message ? e.message : e, 200));
  }
  // Büyük projede arkaya yaslan: okuma uzun sürerse aralığı uzat.
  setTimeout(durumDongusu, Math.max(DURUM_ARALIK_MS, SON_DURUM_SURESI * 4));
}

async function planDongusu() {
  try { await planlariIsle(); } catch (e) { ekrana("son", "Hata: " + kisalt(e && e.message ? e.message : e, 200)); }
  setTimeout(planDongusu, PLAN_ARALIK_MS);
}

async function basla() {
  try {
    modulleriYukle();
    await klasorHazirla();
    ekrana("surum", "Dialab köprüsü " + EKLENTI_SURUM);
    sohbetBagla();
    durumDongusu();
    planDongusu();
    sohbetDongusu();
  } catch (e) {
    ekrana("durum", "Başlatılamadı: " + kisalt(e && e.message ? e.message : e, 200));
  }
}

if (typeof module !== "undefined" && module.exports && typeof document === "undefined") {
  // Deneme ortamı (Node): sahte modüllerle çağrılabilir.
  module.exports = {planDogrula, adimDogrula, guvenliYol, planiUygula, durumOku, planlariIsle, basla, RENK_ALANLAR, sohbetOku, sohbetIstegi, sohbetCiz, sohbetTazele, sohbetBagla, nodCiz, nodSec, nodYenile, renkMesaji, renkNesnesi, oynatmaOku, kameraHazirla, sekmeSec, saatMetni, NODLAR,
  renkOlustur, motorHedefKlip, motorDogrula, hemenUygun, motorDurumTazele, motorKuruluMu, motorUyandir, motorRenkOlustur, motorOnayla, motorVazgec, motorGoster, motorSifirAdimlari, HEMEN_SINIR, HEMEN_ADIM, MOTOR,
  _ayarla: (m) => {
    ppro = m.ppro; fs = m.fs; os = m.os; KLASOR = m.klasor || null;
    if (typeof m.hemen === "boolean") HEMEN = m.hemen;
    if (typeof m.motor_model === "boolean") MOTOR_MODEL = m.motor_model;
    if (typeof m.bekle_ms === "number") { MOTOR.bekle_ms = m.bekle_ms; MOTOR.bekle_model_ms = m.bekle_ms; }
    if (typeof m.yoklama_ms === "number") MOTOR.yoklama_ms = m.yoklama_ms;
    if (typeof m.uyanma_ms === "number") MOTOR.uyanma_ms = m.uyanma_ms;
    if (typeof m.uyandir_aralik_ms === "number") MOTOR.uyandir_aralik_ms = m.uyandir_aralik_ms;
    if (m.motor_sifirla === true) { MOTOR.kuruldu = false; MOTOR.son_uyandirma = 0; }
  }};
} else {
  basla();
}
