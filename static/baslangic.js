// İlk kullanım yardımcıları (0.75.0): hazır örnekler, uzun işte geçen süre notu, sade ağ hatası.
// Saf işlevler, DOM'a dokunmaz; model çağırmaz, hiçbir şey kaydetmez.
(function () {
  // Şef'in karşılama kartındaki hazır örnekler: farklı mesleklerden, genel. Birine dokununca mesaj kutusuna konur
  // (gönderilmez; çağrıyı kullanıcı Gönder'e basınca harcar). Gerçek kurum, müşteri ya da kişi adı girmez.
  const ORNEKLER = [
    "Kliniğim için 10 Reels lazım",
    "Senaryomu bir toplantıda konuşalım",
    "Kafem için iş planı çıkaralım",
    "Mobil uygulama fikrimi birlikte netleştirelim",
    "Neler yapabilirsin? Bana uygun üç örnek ver",
  ];

  // 65 sn -> "1 dk 05 sn"; 45 sn -> "45 sn". `cevir(kalıp, ...değerler)` verilirse (DIL.t) metin onunla kurulur.
  function sure(saniye, cevir) {
    const kur = typeof cevir === "function" ? cevir : (kalip, ...degerler) => kalip.replace(/\{(\d)\}/g, (_, i) => degerler[i]);
    const toplam = Math.max(0, Math.floor(Number(saniye) || 0));
    if (toplam < 60) return kur("{0} sn", toplam);
    const dakika = Math.floor(toplam / 60);
    const kalan = String(toplam % 60).padStart(2, "0");
    return kur("{0} dk {1} sn", dakika, kalan);
  }

  // Uzun işte kullanıcıya "takılmadı" demek için: 0 = not yok, 1 = kısa not, 2 = uzun not.
  function uzunNot(saniye) {
    const toplam = Number(saniye) || 0;
    if (toplam >= 120) return 2;
    if (toplam >= 30) return 1;
    return 0;
  }

  // Yerel sunucuya ulaşılamayınca tarayıcının ham metni ("Failed to fetch", "Load failed") yerine sade cümle.
  // Ağ hatası değilse null döner (çağıran kendi mesajını kullanır).
  function agHatasi(hata) {
    const ad = String((hata && hata.name) || "");
    const metin = String((hata && hata.message) || "");
    if (ad === "TypeError" && /failed to fetch|load failed|networkerror|network request failed|fetch/i.test(metin)) {
      return "Dialab'a ulaşılamıyor. Uygulama kapanmış ya da güncellenip yeniden başlıyor olabilir; birkaç saniye bekle. Açılmazsa uygulamayı yeniden aç.";
    }
    return null;
  }

  // Sunucu JSON dışı ya da hata koduyla döndüyse ham "(502)" metni yerine sade cümle.
  function sunucuHatasi(durum, gelen) {
    if (gelen) return gelen;
    return durum >= 500
      ? "Dialab bir sorunla karşılaştı. Bir kez daha dene; sürerse Hata bildir'e bas."
      : "İstek tamamlanamadı. Bir kez daha dene; sürerse Hata bildir'e bas.";
  }

  // Başlangıç kartı yalnız Şef'te, kullanıcı henüz hiç mesaj yazmadıysa ve kartı kapatmadıysa görünür.
  function kartGorunsun(mesajlar, kapatildi) {
    if (kapatildi) return false;
    return !(Array.isArray(mesajlar) ? mesajlar : []).some((mesaj) => mesaj && mesaj.actor === "fatih");
  }

  window.Baslangic = { ORNEKLER, sure, uzunNot, agHatasi, sunucuHatasi, kartGorunsun };
})();
