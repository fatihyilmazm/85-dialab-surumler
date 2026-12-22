// Dialab Köprüsü: Premiere Pro içinde çalışan UXP paneli (Dialab, Ayarlar › Araçlar'dan .ccx olarak kurar).
// Görevi iki şey: (1) açık projenin kısa durumunu klasöre yazmak, (2) Dialab'ın kullanıcı onayıyla bıraktığı
// planı sabit işlemlerle uygulamak. Plan metni kod olarak ÇALIŞTIRILMAZ; yalnız aşağıdaki işlemler vardır.
// Hiçbir şeyi silmez, kaydetmez, kapatmaz; var olan bir sırayı bozmaz (işaret ve içe aktarma geri alınır: Cmd+Z).
"use strict";

const EKLENTI_SURUM = "0.1.1";
const SINIR = {plan_bayt: 262144, klip: 400, isaret: 100, adim: 50, metin: 200, dosya: 50};
const MEDYA_UZANTI = [".mp4", ".mov", ".m4v", ".mp3", ".wav", ".aif", ".aiff", ".m4a", ".png", ".jpg", ".jpeg"];
const DURUM_ARALIK_MS = 5000;
const PLAN_ARALIK_MS = 1500;

let ppro = null;
let fs = null;
let os = null;
let SON_IS = "-";
let KLASOR = null;
let CALISIYOR = false;
let SON_DURUM_SURESI = 0;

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
  for (const alt of ["", "/gelen", "/giden"]) {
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
        klipler.push({
          iz: i + 1,
          ad: kisalt(await o.getName(), SINIR.metin),
          bas: sn(await o.getStartTime()),
          son: sn(await o.getEndTime()),
        });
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

async function durumOku() {
  const t0 = Date.now();
  const proje = await ppro.Project.getActiveProject();
  const durum = {surum: 1, eklenti: EKLENTI_SURUM, zaman: Date.now(), proje: null, siralar: [], son_is: SON_IS};
  if (!proje) return durum;
  durum.proje = kisalt(proje.name, SINIR.metin);
  let aktif = null;
  try { aktif = await proje.getActiveSequence(); } catch (e) { aktif = null; }
  const siralar = (await proje.getSequences()) || [];
  for (const s of siralar.slice(0, 40)) {
    const bu = {ad: kisalt(s.name, SINIR.metin), aktif: !!(aktif && aktif.guid && s.guid && String(aktif.guid) === String(s.guid))};
    try { bu.sure = sn(await s.getEndTime()); } catch (e) { bu.sure = null; }
    bu.isaretler = await isaretleriOku(s);
    if (bu.aktif) Object.assign(bu, await klipleriOku(s));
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
  ekrana("durum", durum.hata ? "Hata: " + durum.hata : (durum.proje ? "Bağlı: " + durum.proje : "Bağlı. Açık proje yok."));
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
  return "bilinmeyen işlem";
}

function planDogrula(plan) {
  if (!plan || typeof plan !== "object") return "plan nesne değil";
  if (typeof plan.id !== "string" || !/^[A-Za-z0-9._-]{1,80}$/.test(plan.id)) return "plan kimliği geçersiz";
  if (!Array.isArray(plan.adimlar) || plan.adimlar.length === 0 || plan.adimlar.length > SINIR.adim) return "adım sayısı geçersiz";
  for (let i = 0; i < plan.adimlar.length; i++) {
    const h = adimDogrula(plan.adimlar[i]);
    if (h) return (i + 1) + ". adım: " + h;
  }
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

async function planiUygula(plan) {
  const sonuc = {surum: 1, id: plan.id, tamam: true, adimlar: [], zaman: Date.now()};
  const proje = await ppro.Project.getActiveProject();
  if (!proje) {
    sonuc.tamam = false;
    sonuc.hata = "Premiere'de açık proje yok.";
    return sonuc;
  }
  for (const adim of plan.adimlar) {
    let kayit;
    try {
      if (adim.islem === "isaret") kayit = await isaretKoy(proje, adim);
      else if (adim.islem === "ice_aktar") kayit = await iceAktar(proje, adim);
      else kayit = {tamam: false, not: "bilinmeyen işlem"};
    } catch (e) {
      kayit = {tamam: false, not: kisalt(e && e.message ? e.message : e, 300)};
    }
    sonuc.adimlar.push({islem: adim.islem, tamam: kayit.tamam, not: kayit.not});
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
      SON_IS = (sonuc.tamam ? "Tamam" : "Hata") + " (" + new Date().toLocaleTimeString() + ")";
      ekrana("son", "Son iş: " + SON_IS);
      await jsonYaz(klasorYolu() + "/giden/" + kimlik + ".json", sonuc);
    }
  } finally {
    CALISIYOR = false;
  }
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
    durumDongusu();
    planDongusu();
  } catch (e) {
    ekrana("durum", "Başlatılamadı: " + kisalt(e && e.message ? e.message : e, 200));
  }
}

if (typeof module !== "undefined" && module.exports && typeof document === "undefined") {
  // Deneme ortamı (Node): sahte modüllerle çağrılabilir.
  module.exports = {planDogrula, adimDogrula, guvenliYol, planiUygula, durumOku, planlariIsle, basla, _ayarla: (m) => { ppro = m.ppro; fs = m.fs; os = m.os; KLASOR = m.klasor || null; }};
} else {
  basla();
}
