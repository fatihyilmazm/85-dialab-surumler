// Sade sohbet: önde tek muhatap (Moderatör), ekibin yazdıkları arka odada; kod blokları ve çalışma şekli satırları
// "Teknik ayrıntı" arkasında. Saf işlevler, DOM'a dokunmaz.
// Yalnız GÖRÜNÜMÜ düzenler: mesajlar silinmez, kaydedilmez, ek model çağrısı yoktur.
(function () {
  // Kullanıcıyla konuşan tek ses: moderatörlü projede "Moderatör", klasik odada "Yönetici", ana ekranda "Şef".
  const MUHATAP = new Set(["Moderatör", "Yönetici", "Şef"]);

  // "kullanici" (kendi yazdığın), "moderator" (muhatap), "sistem" (rapor, görev, araç ve Resolve sonucu), "ekip" (öbürleri).
  function rol(mesaj) {
    const etiket = String((mesaj && mesaj.label) || "");
    if (!mesaj || mesaj.actor === "fatih") return etiket ? "sistem" : "kullanici";
    if (MUHATAP.has(etiket)) return "moderator";
    if (etiket.endsWith(" raporu") || etiket.startsWith("Görev: ")) return "sistem";
    return "ekip";
  }

  // Kullanıcının her mesajı yeni bir tur başlatır. Her turda Moderatör varsa ekibin mesajları o turda arka odaya girer.
  function turlar(liste) {
    const turNo = [];
    const moderatorlu = new Set();
    let tur = 0;
    liste.forEach((mesaj, sira) => {
      const r = rol(mesaj);
      if (r === "kullanici" && sira > 0) tur += 1;
      turNo.push(tur);
      if (r === "moderator") moderatorlu.add(tur);
    });
    return { turNo, moderatorlu };
  }

  function anahtar(mesaj) {
    return `${mesaj.actor}|${mesaj.label || ""}|${String(mesaj.text || "").slice(0, 40)}`;
  }

  // Dönen liste: { tur: "mesaj", mesaj, sira } ya da { tur: "arka", mesajlar: [{ mesaj, sira }], adlar, anahtar }.
  // secenek.gizle === false: hepsi eskisi gibi tek tek. secenek.ad(mesaj): görünen ad (etiketsiz ana yapay zekâlar için).
  function grupla(mesajlar, secenek) {
    const liste = Array.isArray(mesajlar) ? mesajlar : [];
    const gizle = !secenek || secenek.gizle !== false;
    const adAl = (secenek && secenek.ad) || ((mesaj) => mesaj.label || mesaj.actor);
    const { turNo, moderatorlu } = turlar(liste);
    const ogeler = [];
    liste.forEach((mesaj, sira) => {
      const son = ogeler[ogeler.length - 1];
      if (gizle && moderatorlu.has(turNo[sira]) && rol(mesaj) === "ekip") {
        if (son && son.tur === "arka" && son.turNo === turNo[sira]) {
          son.mesajlar.push({ mesaj, sira });
        } else {
          ogeler.push({ tur: "arka", turNo: turNo[sira], mesajlar: [{ mesaj, sira }], adlar: [], anahtar: anahtar(mesaj) });
        }
        const grup = ogeler[ogeler.length - 1];
        const ad = adAl(mesaj);
        if (!grup.adlar.includes(ad)) grup.adlar.push(ad);
        return;
      }
      ogeler.push({ tur: "mesaj", mesaj, sira });
    });
    return ogeler;
  }

  // Arka odaya girebilecek bir şey var mı (Moderatör ile ekip aynı turda)? Yoksa düğme gösterilmez.
  function olabilir(mesajlar) {
    return gizlenen(mesajlar) > 0;
  }

  // Sade görünümde arka odaya girecek mesaj sayısı.
  function gizlenen(mesajlar) {
    return grupla(mesajlar)
      .filter((oge) => oge.tur === "arka")
      .reduce((toplam, oge) => toplam + oge.mesajlar.length, 0);
  }

  // ``` ile çevrili bloklar (araç ve Resolve planı, kod): görünen metinden ayrılır, "Teknik ayrıntı"ya gider.
  // Kapanmamış blok metin olarak kalır.
  const KOD = /```([^\n`]*)\n([\s\S]*?)```/g;

  function kodAyir(metin) {
    const kodlar = [];
    const temiz = String(metin || "").replace(KOD, (_, dil, icerik) => {
      kodlar.push({ dil: dil.trim(), icerik: icerik.replace(/\s+$/, "") });
      return "";
    });
    return { metin: kodlar.length ? temiz.replace(/\n{3,}/g, "\n\n").trim() : String(metin || ""), kodlar };
  }

  // Moderatör'ün "Konuşacaklar" satırındaki model seviyesi (güçlü, dengeli, hızlı) ve "Çalışma şekli" satırı kullanıcıya
  // gerekmeyen kip adlarıdır. Yalnız bu iki bilinen kalıp temizlenir; Moderatör'ün kendi cümlesine dokunulmaz.
  function sadelestir(metin) {
    const ham = String(metin || "");
    const temiz = ham
      .split("\n")
      .map((satir) => (/konuşacaklar:/i.test(satir) ? satir.replace(/ \((?:güçlü|dengeli|hızlı)\)/gi, "") : satir))
      .join("\n")
      .replace(/^[ \t]*Çalışma şekli:[^\n]*\n?/gm, "")
      .replace(/[ \t]*Çalışma şekli:[^\n]*/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
    return temiz || ham;
  }

  // Ekranda görünecek metin ve "Teknik ayrıntı" blokları. Kullanıcının kendi yazısına ve sistem sonuçlarına dokunulmaz.
  // secenek.kod === false: kod blokları yerinde kalır (Geliştirme odasında kod okunmalı).
  function gorunen(mesaj, secenek) {
    const ham = String((mesaj && mesaj.text) || "");
    const r = rol(mesaj);
    if (r === "kullanici" || (mesaj && mesaj.actor === "fatih")) return { metin: ham, kodlar: [] };
    const kod = !secenek || secenek.kod !== false ? kodAyir(ham) : { metin: ham, kodlar: [] };
    return { metin: r === "moderator" ? sadelestir(kod.metin) : kod.metin, kodlar: kod.kodlar };
  }

  // Sade görünüm bu mesajlarda bir şey değiştirir mi? Değiştirmiyorsa "Hepsini göster" düğmesi gösterilmez.
  // secenek.ekip === false: ekip arka odaya alınmaz (moderatörlü projenin alt odaları); secenek.kod === false: kod gizlenmez.
  function farkVar(mesajlar, secenek) {
    const liste = Array.isArray(mesajlar) ? mesajlar : [];
    if (!secenek || secenek.ekip !== false) {
      if (gizlenen(liste) > 0) return true;
    }
    return liste.some((mesaj) => {
      const g = gorunen(mesaj, secenek);
      return g.kodlar.length > 0 || g.metin !== String((mesaj && mesaj.text) || "");
    });
  }

  window.ArkaOda = { rol, grupla, olabilir, gizlenen, kodAyir, sadelestir, gorunen, farkVar };
})();
