// 85 Dialab: Yedek ekranı (0.81.0). Ayarlar › Yedek: iki yedek yeri (kullanıcının seçtiği klasörler), durum, şimdi yedekle, geri yükle.
// app.js'ten sonra yüklenir; onun api(), asSay() işlevlerini kullanır. Katı CSP: satır içi betik ve stil yok.
// Klasörü yalnız kullanıcı seçer (yazar ya da önerilene dokunur); öneriler yalnız listelenir, dokunmadan hiçbir şey seçilmez.
// Yedek ve geri yükleme model çağırmaz. Geri yükleme iki dokunuş ister (düğme, sonra "Evet").
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const YOKLAMA_MS = 1500;
  const el = {
    klasor: [$("#yedekKlasor1"), $("#yedekKlasor2")],
    kaydet: [$("#yedekKaydet1"), $("#yedekKaydet2")],
    durum: [$("#yedekDurum1"), $("#yedekDurum2")],
    adaylar: $("#yedekAdaylar"),
    adayListe: $("#yedekAdayListe"),
    acik: $("#yedekAcik"),
    sakla: $("#yedekSakla"),
    saklaKaydet: $("#yedekSaklaKaydet"),
    son: $("#yedekSon"),
    simdi: $("#yedekSimdi"),
    tahmin: $("#yedekTahmin"),
    listeAc: $("#yedekListeAc"),
    listeKutu: $("#yedekListeKutu"),
    satirlar: $("#yedekListeSatirlar"),
    geriNot: $("#yedekGeriNot"),
    geriBas: $("#yedekGeriBas"),
    geriEvet: $("#yedekGeriEvet"),
    geriVazgec: $("#yedekGeriVazgec"),
  };
  if (!el.simdi || !el.acik) return;

  const YERLER = ["a", "b"];
  let veri = null;
  let yoklama = 0;

  function say(text, error = false) {
    if (typeof asSay === "function") asSay(text, error);
  }

  function t(text, ...values) {
    return typeof DIL !== "undefined" && DIL.t ? DIL.t(text, ...values) : text.replace(/\{(\d+)\}/g, (_, i) => values[Number(i)]);
  }

  function boyutYaz(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
    return `${(n / (1024 * 1024)).toFixed(1)} MB`;
  }

  function zamanYaz(text) {
    return String(text || "").replace("T", " ").slice(0, 16);
  }

  function durumYaz(i, yer) {
    const note = el.durum[i];
    note.classList.remove("bad");
    if (!yer.klasor) {
      note.textContent = t("Seçilmedi. Aşağıdan bir öneriye dokun ya da klasörün tam yolunu yaz.");
    } else if (!yer.ulasilir) {
      note.textContent = t("{0}: klasör şu an bulunamadı. Uygulaması açık mı?", yer.etiket);
      note.classList.add("bad");
    } else if (yer.durum === "hata") {
      note.textContent = yer.mesaj || t("Son yedek alınamadı.");
      note.classList.add("bad");
    } else if (yer.durum === "tamam") {
      note.textContent = t("{0} · son yedek {1} ({2})", yer.etiket, yer.son_basarili, boyutYaz(yer.boyut));
    } else {
      note.textContent = t("{0} · henüz yedek yok.", yer.etiket);
    }
  }

  function adaylariYaz(data) {
    const secili = new Set(YERLER.map((k) => data.ayar.yerler[k]).filter(Boolean));
    const uygun = (data.adaylar || []).filter((a) => !secili.has(a.yol));
    el.adayListe.replaceChildren();
    const bosYer = YERLER.find((k) => !data.ayar.yerler[k]);
    el.adaylar.hidden = !uygun.length || !bosYer;
    if (!bosYer) return;
    for (const aday of uygun) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ghost-button small";
      button.textContent = aday.ad;
      button.title = aday.yol;
      button.addEventListener("click", () => yerKaydet(bosYer, aday.yol));
      el.adayListe.append(button);
    }
  }

  function tahminYaz(data) {
    const tahmin = data.tahmin || {};
    const sakla = data.ayar.sakla;
    let text = t(
      "Yedeklenecek veri: {0} dosya, {1} (sıkışınca daha küçük olur). Her yerde son {2} yedek tutulursa en çok {3} yer tutar.",
      tahmin.dosya || 0,
      boyutYaz(tahmin.boyut),
      sakla,
      boyutYaz((tahmin.boyut || 0) * sakla)
    );
    if (tahmin.atlanan_sayi) text += " " + t("{0} büyük dosya yedeğe girmez, bu Mac'te kalır.", tahmin.atlanan_sayi);
    el.tahmin.textContent = text;
  }

  function sonYaz(data) {
    const son = data.son;
    el.simdi.disabled = data.calisiyor;
    el.simdi.textContent = data.calisiyor ? t("Yedek alınıyor…") : t("Şimdi yedekle");
    if (data.calisiyor) {
      el.son.textContent = t("Yedek alınıyor, birkaç saniye sürer.");
    } else if (son) {
      el.son.textContent = t("Son yedek: {0} · {1} dosya · {2}", zamanYaz(son.zaman), son.dosya, boyutYaz(son.boyut));
    } else {
      el.son.textContent = t("Henüz yedek alınmadı.");
    }
  }

  function ciz(data) {
    veri = data;
    YERLER.forEach((k, i) => {
      if (document.activeElement !== el.klasor[i]) el.klasor[i].value = data.ayar.yerler[k] || "";
      durumYaz(i, data.yerler[k]);
    });
    el.acik.checked = data.ayar.acik;
    if (document.activeElement !== el.sakla) el.sakla.value = data.ayar.sakla;
    adaylariYaz(data);
    tahminYaz(data);
    sonYaz(data);
    if (data.calisiyor && !yoklama) yoklama = window.setTimeout(yenile, YOKLAMA_MS);
  }

  async function yenile() {
    yoklama = 0;
    try {
      ciz(await api("/api/yedek"));
    } catch (error) {
      say(error.message, true);
    }
  }

  async function gonder(body, tamam) {
    try {
      ciz(await api("/api/yedek", { method: "POST", body: JSON.stringify(body) }));
      if (tamam) say(tamam);
      return true;
    } catch (error) {
      say(error.message, true);
      yenile();
      return false;
    }
  }

  async function yerKaydet(anahtar, yol) {
    const ok = await gonder({ islem: "ayar", yerler: { [anahtar]: yol } }, t("Kaydedildi."));
    if (ok && veri && veri.ayar.acik && !veri.son) gonder({ islem: "simdi" });
  }

  YERLER.forEach((k, i) => el.kaydet[i].addEventListener("click", () => yerKaydet(k, el.klasor[i].value)));

  el.acik.addEventListener("change", async () => {
    const ok = await gonder({ islem: "ayar", acik: el.acik.checked }, el.acik.checked ? t("Yedek açıldı.") : t("Yedek kapatıldı."));
    if (ok && el.acik.checked && veri && !veri.son) gonder({ islem: "simdi" });
  });

  el.saklaKaydet.addEventListener("click", () => {
    const sayi = Number(el.sakla.value);
    if (!Number.isInteger(sayi) || sayi < 3 || sayi > 60) {
      say(t("Saklanacak yedek sayısı 3 ile 60 arasında olsun."), true);
      return;
    }
    gonder({ islem: "ayar", sakla: sayi }, t("Kaydedildi."));
  });

  el.simdi.addEventListener("click", () => gonder({ islem: "simdi" }));

  // ---- geri yükle ----
  function geriSifirla() {
    el.geriEvet.hidden = true;
    el.geriVazgec.hidden = true;
    el.geriBas.hidden = false;
  }

  el.listeAc.addEventListener("click", async () => {
    try {
      const sonuc = await api("/api/yedek", { method: "POST", body: JSON.stringify({ islem: "liste" }) });
      el.satirlar.replaceChildren();
      const liste = sonuc.liste || [];
      el.listeKutu.hidden = false;
      geriSifirla();
      el.geriBas.disabled = !liste.length;
      el.geriNot.textContent = liste.length
        ? t("Geri yüklenecek: {0} · {1}", zamanYaz(liste[0].zaman), liste[0].yer_adi)
        : t("Ulaşılabilen yedek bulunamadı. Yedek yerleri seçili ve açık mı?");
      for (const kayit of liste.slice(0, 10)) {
        const row = document.createElement("small");
        row.textContent = `${zamanYaz(kayit.zaman)} · ${kayit.yer_adi} · ${boyutYaz(kayit.boyut)}`;
        el.satirlar.append(row);
      }
    } catch (error) {
      say(error.message, true);
    }
  });

  el.geriBas.addEventListener("click", () => {
    el.geriBas.hidden = true;
    el.geriEvet.hidden = false;
    el.geriVazgec.hidden = false;
    el.geriNot.textContent = t("Şimdiki sohbetlerin ve projelerin bu yedekteki hâle döner. Önce şimdiki hâl bu Mac'te saklanır. Emin misin?");
  });

  el.geriVazgec.addEventListener("click", () => {
    geriSifirla();
    el.geriNot.textContent = "";
  });

  el.geriEvet.addEventListener("click", async () => {
    el.geriEvet.disabled = true;
    try {
      const sonuc = await api("/api/yedek", { method: "POST", body: JSON.stringify({ islem: "geri", onay: true }) });
      el.geriNot.textContent = t("Geri yüklendi: {0}. Uygulama yeniden başlıyor…", sonuc.yer_adi);
      for (let i = 0; i < 40; i++) {
        await new Promise((resolve) => setTimeout(resolve, i === 0 ? 4000 : 1000));
        try {
          await api("/api/yedek");
          location.reload();
          return;
        } catch {
          /* sunucu yeniden açılıyor */
        }
      }
      el.geriNot.textContent = t("Geri yüklendi. Sayfayı yenile (açılmazsa uygulamayı yeniden aç).");
    } catch (error) {
      el.geriNot.textContent = error.message;
      say(error.message, true);
      geriSifirla();
    } finally {
      el.geriEvet.disabled = false;
    }
  });

  window.yedekAyarYukle = yenile;
})();
