// 85 Dialab: Ayarlar › Yapay zekâlar › "Eski bilgileri karta çıkar". Seçilen odanın eski sohbetini yerel model parça parça okur,
// kalıcı bilgiler Şef'teki tek onay kartında listelenir (kurallar/kopru-mcp.md). Yalnız yerel çağrı: Claude/GPT çağrısı ve kredi yok.
// Bu dosya yalnız /api/eski ve /api/konular'ı çağırır; sohbet metnini ve model çıktısını görmez. app.js'ten sonra yüklenir (api(), asSay()).
// Katı CSP: satır içi betik ve stil yok; metin yalnız textContent ile yazılır.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const el = {
    proje: $("#eskiProje"),
    oda: $("#eskiOda"),
    adet: $("#eskiAdet"),
    baslat: $("#eskiBaslat"),
    durdur: $("#eskiDurdur"),
    cubuk: $("#eskiCubuk"),
    not: $("#eskiNot"),
  };
  if (!el.proje || !el.oda || !el.baslat) return;

  const YOKLAMA_MS = 2000;
  let konular = [];
  let durum = null;
  let yoklama = null;

  function t(text, ...values) {
    return typeof DIL !== "undefined" && DIL.t ? DIL.t(text, ...values) : text.replace(/\{(\d+)\}/g, (_, i) => values[Number(i)]);
  }

  function say(text, error = false) {
    el.not.textContent = text;
    el.not.classList.toggle("error", error);
  }

  function bolumAcik() {
    const bolum = $("section[data-sec='yz']");
    return !!bolum && !bolum.hidden;
  }

  function secenek(select, deger, metin) {
    const opt = document.createElement("option");
    opt.value = deger;
    opt.textContent = metin;
    select.append(opt);
  }

  function projeleriDoldur() {
    const onceki = el.proje.value;
    el.proje.replaceChildren();
    for (const konu of konular) secenek(el.proje, konu.id, konu.name);
    if (konular.some((k) => k.id === onceki)) el.proje.value = onceki;
    odalariDoldur();
  }

  function odalariDoldur() {
    const onceki = el.oda.value;
    el.oda.replaceChildren();
    const konu = konular.find((k) => k.id === el.proje.value);
    for (const oda of konu ? konu.rooms : []) secenek(el.oda, oda.id, oda.name);
    if (konu && konu.rooms.some((o) => o.id === onceki)) el.oda.value = onceki;
  }

  function adetleriDoldur(azami, varsayilan) {
    if (el.adet.options.length) return;
    for (let n = 1; n <= azami; n += 1) secenek(el.adet, String(n), String(n));
    el.adet.value = String(varsayilan);
  }

  function ciz() {
    if (!durum) return;
    adetleriDoldur(durum.azami || 10, durum.varsayilan || 3);
    const calisiyor = durum.durum === "calisiyor";
    el.baslat.hidden = calisiyor;
    el.durdur.hidden = !calisiyor;
    el.cubuk.hidden = !calisiyor;
    for (const kutu of [el.proje, el.oda, el.adet]) kutu.disabled = calisiyor;
    el.baslat.disabled = !durum.hazir || !!durum.agir;
    el.baslat.textContent = durum.sonraki != null && !calisiyor && durum.durum !== "bos" ? t("Sonraki parçalar") : t("Başlat");
    if (calisiyor) {
      el.cubuk.max = durum.toplam || 1;
      el.cubuk.value = durum.n || 0;
      say(t("Yerel çağrı {0}/{1}", durum.n, durum.toplam), false);
    } else if (durum.mesaj) {
      say(t(durum.mesaj), durum.durum === "hata");
    } else if (durum.agir) {
      say(t("Montaj ya da renk programı açık; kapatınca başlatabilirsin."), false);
    } else if (!durum.hazir) {
      say(t("Yerel model hazır değil. Önce yukarıdan yerel modeli aç."), false);
    } else {
      say("", false);
    }
    clearTimeout(yoklama);
    if (calisiyor && bolumAcik()) yoklama = setTimeout(yenile, YOKLAMA_MS);
  }

  async function yenile() {
    try {
      durum = await api("/api/eski");
      ciz();
    } catch (error) {
      say(error.message, true);
    }
  }

  async function konulariYukle() {
    try {
      const veri = await api("/api/konular");
      konular = (veri.konular || []).filter((k) => !k.kapi);
      projeleriDoldur();
    } catch (error) {
      say(error.message, true);
    }
  }

  async function gonder(govde) {
    try {
      durum = await api("/api/eski", { method: "POST", body: JSON.stringify(govde) });
      ciz();
    } catch (error) {
      say(error.message, true);
    }
  }

  el.proje.addEventListener("change", odalariDoldur);
  el.baslat.addEventListener("click", () => {
    const sonraki = durum && durum.sonraki != null && durum.durum !== "bos" ? durum.sonraki : 0;
    const ayniOda = durum && el.oda.selectedOptions[0] && el.proje.selectedOptions[0] && durum.oda === el.oda.selectedOptions[0].textContent && durum.proje === el.proje.selectedOptions[0].textContent;
    gonder({ islem: "baslat", proje: el.proje.value, oda: el.oda.value, adet: Number(el.adet.value), atla: ayniOda ? sonraki : 0 });
  });
  el.durdur.addEventListener("click", () => gonder({ islem: "durdur" }));

  // Ayarlar'ın yapay zekâlar bölümü açılınca durumu ve proje listesini tazele.
  document.addEventListener("click", (olay) => {
    const sekme = olay.target && olay.target.closest ? olay.target.closest("button.as-tab[data-sec='yz']") : null;
    if (sekme) setTimeout(() => { konulariYukle(); yenile(); }, 0);
  });
  konulariYukle();
  yenile();
})();
