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

  // ---- Üst sohbet (0.98.0): moderatörlü odanın ana odasında "Şef" ve "Arka plan" sekmeleri ----
  // Şef sekmesi: yalnız sen ve Şef (@Şef içeren mesajların ve "Şef" etiketli yanıtların konuşması). Arka plan: öbür her şey
  // (Moderatör, ekip, köprüden ve panelden gelen işler, raporlar). Yalnız görünümdür: sohbet dosyası ve biçimi değişmez.
  // Köprüden gelen görev sohbette kullanıcı başlığıyla yazılır; tanınması metin başlığından olur (uygulama kendi yazar).
  const KOPRU_BASI = /^(?:@\S+\s+)?(?:Claude'dan görev:|\[Premiere paneli\])/;
  const HARFLER = "A-Za-z0-9_çğıöşüÇĞİÖŞÜ";
  const ANMA = new RegExp(`(?<![${HARFLER}])@([${HARFLER}]+)`, "g");
  const BASTAKI_ANMA = new RegExp(`^\\s*@([${HARFLER}]+)[,:;]?\\s*`);
  const TR = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", Ç: "c", Ğ: "g", İ: "i", Ö: "o", Ş: "s", Ü: "u", I: "i" };
  const BASLIK_UZUN = 90;

  // Sunucudaki mention_token ile aynı okuma: Türkçe harfler ASCII'ye, küçük harf, yalnız harf ve rakam.
  function katla(ad) {
    return String(ad || "")
      .replace(/[çğıöşüÇĞİÖŞÜI]/g, (c) => TR[c])
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
  }

  // Metinde (herhangi bir yerde) @Şef anılıyor mu? Sunucudaki sef_cagrildi ile aynı: "@Sefa" ya da "mail@sef.com" sayılmaz.
  function sefAnildi(metin) {
    for (const eslesme of String(metin || "").matchAll(ANMA)) {
      if (katla(eslesme[1]) === "sef") return true;
    }
    return false;
  }

  // Köprüden ("Claude'dan görev: …", telsiz dahil) ya da Premiere panelinden gelen iş: kullanıcı başlığıyla ama etiketsiz yazılır.
  function kopruMu(mesaj) {
    return Boolean(mesaj && mesaj.actor === "fatih" && !mesaj.label && KOPRU_BASI.test(String(mesaj.text || "")));
  }

  // Tek satırlık iş adı: görevin ilk satırı (en çok 90 karakter).
  function kopruBaslik(metin) {
    const ham = String(metin || "");
    if (/^(?:@\S+\s+)?\[Premiere paneli\]/.test(ham)) return "Premiere panelinden istek";
    const ilk = ham
      .replace(/^(?:@\S+\s+)?Claude'dan görev:\s*/, "")
      .split("\n")
      .map((satir) => satir.trim())
      .find((satir) => satir) || "";
    return ilk.length > BASLIK_UZUN ? `${ilk.slice(0, BASLIK_UZUN - 1)}…` : ilk;
  }

  // Şef sekmesinde kullanıcının metninden yalnız BAŞTAKİ @Şef atılır (sohbet dosyasında durur, kopyalama ve okuma özgün metni alır).
  function ustMetin(metin) {
    const ham = String(metin || "");
    const bas = ham.match(BASTAKI_ANMA);
    return bas && katla(bas[1]) === "sef" ? ham.slice(bas[0].length) : ham;
  }

  // "soru" (@Şef içeren kendi mesajın), "sef" (Şef'in yanıtı ya da çağrısız notu) ya da "" (Şef konuşması değil).
  // Köprü işinin gövdesinde @Şef geçse de o iş Şef konuşması olmaz.
  function sefKonusmasi(mesaj) {
    if (!mesaj) return "";
    if (mesaj.actor === "fatih") {
      if (mesaj.label || kopruMu(mesaj)) return "";
      return sefAnildi(mesaj.text) ? "soru" : "";
    }
    return mesaj.label === "Şef" ? "sef" : "";
  }

  // Sohbeti iki katmana böler. ust: Şef sekmesinin öğeleri, sırayla:
  //   { tur: "mesaj", mesaj, sira }                     sen ve Şef
  //   { tur: "kopru", sira, baslik, say, adlar }        gelen bir iş ve arkasından arka planda yazılanlar (tek satır)
  //   { tur: "arka", mesajlar, say, adlar, anahtar }    Şef konuşması arasında arka planda yazılanlar (tek kutu)
  // arka: Arka plan sekmesinin mesajları ([{ mesaj, sira }], Şef konuşması hariç, sırayla). Hiçbir mesaj kaybolmaz.
  function katmanla(mesajlar, secenek) {
    const liste = Array.isArray(mesajlar) ? mesajlar : [];
    const adAl = (secenek && secenek.ad) || ((mesaj) => mesaj.label || mesaj.actor);
    const ust = [];
    const arka = [];
    let kosu = null;
    const kapat = () => {
      if (!kosu) return;
      if (kosu.kopru) {
        ust.push({ tur: "kopru", sira: kosu.kopru.sira, baslik: kosu.kopru.baslik, say: kosu.mesajlar.length, adlar: kosu.adlar, anahtar: anahtar(kosu.kopru.mesaj) });
      } else if (kosu.mesajlar.length) {
        ust.push({ tur: "arka", mesajlar: kosu.mesajlar, say: kosu.mesajlar.length, adlar: kosu.adlar, anahtar: anahtar(kosu.mesajlar[0].mesaj) });
      }
      kosu = null;
    };
    const kaydet = (mesaj, sira) => {
      kosu.mesajlar.push({ mesaj, sira });
      const ad = adAl(mesaj);
      if (!kosu.adlar.includes(ad)) kosu.adlar.push(ad);
    };
    liste.forEach((mesaj, sira) => {
      if (sefKonusmasi(mesaj)) {
        kapat();
        ust.push({ tur: "mesaj", mesaj, sira });
        return;
      }
      arka.push({ mesaj, sira });
      if (kopruMu(mesaj)) {
        kapat();
        kosu = { kopru: { mesaj, sira, baslik: kopruBaslik(mesaj.text) }, mesajlar: [], adlar: [] };
        return;
      }
      if (!kosu) kosu = { kopru: null, mesajlar: [], adlar: [] };
      kaydet(mesaj, sira);
    });
    kapat();
    return { ust, arka };
  }

  window.ArkaOda = { rol, grupla, olabilir, gizlenen, kodAyir, sadelestir, gorunen, farkVar, sefAnildi, kopruMu, kopruBaslik, ustMetin, sefKonusmasi, katmanla };
})();
