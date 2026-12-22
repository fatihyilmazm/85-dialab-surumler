// Okuma sesi seçimi: tarayıcının sesleri arasından en doğal olanı seçer. Saf işlevler, DOM'a dokunmaz.
// İnternet sesleri metni dışarı gönderir; yerel ses varken kendiliğinden seçilmez.
(function () {
  // Ad içinde geçen kalite işareti (macOS: "Yelda (Premium)", "Yelda (Gelişmiş)", "Yelda (Enhanced)", "Siri ...").
  const KALITE = [
    [/premium/, 100],
    [/natural|neural|doğal/, 95],
    [/siri/, 90],
    [/enhanced|gelişmiş/, 80],
  ];

  function puan(ses) {
    const ad = String((ses && ses.name) || "").normalize("NFC").toLowerCase();
    for (const [kalip, deger] of KALITE) if (kalip.test(ad)) return deger;
    return 0;
  }

  function dildekiler(sesler, dil) {
    return Array.from(sesler || []).filter((s) => s && s.lang && String(s.lang).toLowerCase().startsWith(dil));
  }

  // Kullanıcının seçtiği ad varsa o; yoksa dilin yerel sesleri arasından en yüksek puanlı (eşitlikte ilk).
  // Yerel ses yoksa dilin herhangi bir sesi, o da yoksa null.
  function sec(sesler, dil, secilen) {
    const liste = Array.from(sesler || []);
    const kendi = secilen && liste.find((s) => s.name === secilen);
    if (kendi) return kendi;
    const dilde = dildekiler(liste, dil);
    const yerel = dilde.filter((s) => s.localService);
    let en = null;
    for (const s of yerel.length ? yerel : dilde) if (!en || puan(s) > puan(en)) en = s;
    return en;
  }

  // Bu dilde, Mac'te kurulu daha doğal bir yerel ses var mı? Yoksa ayarlarda indirme ipucu gösterilir.
  function iyiVarMi(sesler, dil) {
    return dildekiler(sesler, dil).some((s) => s.localService && puan(s) > 0);
  }

  window.SesSec = { puan, sec, iyiVarMi };
})();
