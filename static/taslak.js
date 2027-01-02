// Oda taslakları: mesaj kutusundaki yazı, çıkılan odanın (ya da Şef ve Arka plan sekmesinin) taslağı olarak saklanır,
// girilen odanın taslağı kutuya geri gelir. Yalnız tarayıcıda (sessionStorage) durur: sunucu, ağ, model çağrısı, veri dosyası yok.
// Sınırlar: en çok 30 oda, her biri en çok 8000 karakter; en eski yazılan taslak atılır. Boş kutu taslak sayılmaz.
// Saf modül: zamanlayıcı, DOM ve ağ yok; depo (sessionStorage gibi getItem/setItem/removeItem) dışarıdan verilir, verilmezse ya da
// hata verirse taslaklar yalnız bellekte tutulur (yazmak asla bozulmaz). Sayfa yenilenirken yarım mesajı koruyan eski anahtara dokunmaz.
(() => {
  "use strict";

  const DEPO_ANAHTARI = "odaTaslaklari";
  const EN_COK_ODA = 30;
  const EN_COK_KARAKTER = 8000;

  // Proje, oda ve (ana odada) Şef ya da Arka plan sekmesi; biri eksikse anahtar yoktur ("") ve hiçbir şey saklanmaz.
  function anahtar(konu, oda, sekme) {
    if (typeof konu !== "string" || typeof oda !== "string" || !konu || !oda) return "";
    return `${konu}/${oda}${sekme ? `#${sekme}` : ""}`;
  }

  function yarat(depo) {
    let kayit = {}; // { anahtar: { m: metin, z: sıra } }
    let sira = 0;

    function depoOku() {
      try {
        const ham = depo && depo.getItem(DEPO_ANAHTARI);
        const veri = ham ? JSON.parse(ham) : null;
        if (!veri || typeof veri !== "object" || Array.isArray(veri)) return;
        for (const [ad, bilgi] of Object.entries(veri)) {
          if (!ad || !bilgi || typeof bilgi !== "object" || typeof bilgi.m !== "string" || !bilgi.m.trim()) continue;
          const z = Number.isFinite(bilgi.z) ? bilgi.z : 0;
          kayit[ad] = { m: bilgi.m.slice(0, EN_COK_KARAKTER), z };
          if (z > sira) sira = z;
        }
      } catch {
        kayit = {}; // bozuk ya da okunamayan depo: boş başla
      }
    }

    function oku(ad) {
      return ad && kayit[ad] ? kayit[ad].m : "";
    }

    function sil(ad) {
      if (ad) delete kayit[ad];
    }

    function kaydet(ad, metin) {
      if (!ad) return;
      const yazi = typeof metin === "string" ? metin : "";
      if (!yazi.trim()) {
        sil(ad);
        return;
      }
      delete kayit[ad];
      sira += 1;
      kayit[ad] = { m: yazi.slice(0, EN_COK_KARAKTER), z: sira };
      const adlar = Object.keys(kayit).sort((a, b) => kayit[a].z - kayit[b].z);
      for (const eski of adlar.slice(0, Math.max(0, adlar.length - EN_COK_ODA))) delete kayit[eski];
    }

    // Odadan ya da sekmeden çıkarken: kutudaki yazı eski anahtarın taslağı olur, yeni anahtarın taslağı (yoksa "") döner.
    function degistir(eski, yeni, kutu) {
      if (eski) kaydet(eski, kutu);
      return oku(yeni);
    }

    // Dikte ya da sesle gelen metin: hâlâ başladığı odadaysa true (kutuya yazılır). Oda değiştiyse false: metin YENİ odanın kutusuna
    // girmez, başladığı odanın taslağına yazılır (boşsa o taslak silinir).
    function sonuc(hedef, simdiki, metin) {
      if (hedef === simdiki) return true;
      kaydet(hedef, metin);
      return false;
    }

    function kalici() {
      try {
        if (!depo) return;
        if (!Object.keys(kayit).length) depo.removeItem(DEPO_ANAHTARI);
        else depo.setItem(DEPO_ANAHTARI, JSON.stringify(kayit));
      } catch {
        /* saklanamazsa taslaklar bu sayfa açıkken bellekte kalır */
      }
    }

    depoOku();
    return { oku, kaydet, sil, degistir, sonuc, kalici, say: () => Object.keys(kayit).length };
  }

  window.Taslak = { anahtar, yarat, EN_COK_ODA, EN_COK_KARAKTER };
})();
