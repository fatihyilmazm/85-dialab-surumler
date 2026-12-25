// 85 Dialab: Claude'un iş yükü (0.93.0). Ayarlar › Kullanım: işin ne kadarını Claude'un, ne kadarını GPT'nin yapacağı.
// Üç seçenek (Dengeli, Claude'u koru, Claude'u çok koru), bütün projeler için ve içinde çalıştığın proje için ayrı.
// Model çağırmaz ve çağrı sayısını değiştirmez: yalnız ayarı okur ve yazar (/api/yuk). Seçince hemen kaydolur.
// app.js'ten sonra yüklenir; onun api(), asSay() işlevlerini kullanır. Katı CSP: satır içi betik ve stil yok.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const el = {
    genel: $("#yukGenel"),
    konu: $("#yukKonu"),
    konuKutu: $("#yukKonuKutu"),
    konuAd: $("#yukKonuAd"),
    not: $("#yukNot"),
  };
  if (!el.genel || !el.konu) return;

  let veri = null;

  function t(text, ...values) {
    return typeof DIL !== "undefined" && DIL.t ? DIL.t(text, ...values) : text.replace(/\{(\d+)\}/g, (_, i) => values[Number(i)]);
  }

  function say(text, error = false) {
    if (typeof asSay === "function") asSay(text, error);
    el.not.textContent = text;
    el.not.classList.toggle("error", error);
  }

  function doldur(select, secenekler, bastaGenel) {
    select.replaceChildren();
    if (bastaGenel) {
      const opt = document.createElement("option");
      opt.value = "";
      opt.textContent = t("Genel ayarı izle");
      select.append(opt);
    }
    for (const s of secenekler) {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = t(s.ad);
      select.append(opt);
    }
  }

  function aciklama(id) {
    const bulunan = veri.secenekler.find((s) => s.id === id);
    return bulunan ? t(bulunan.aciklama) : "";
  }

  function ciz() {
    if (!veri) return;
    doldur(el.genel, veri.secenekler, false);
    el.genel.value = veri.genel;
    el.konuKutu.hidden = !veri.konu;
    if (veri.konu) {
      doldur(el.konu, veri.secenekler, true);
      el.konu.value = veri.konu.ayar;
      el.konuAd.textContent = veri.konu.ad;
    }
    const gecerli = veri.konu && veri.konu.ayar ? veri.konu.ayar : veri.genel;
    const parcalar = [aciklama(gecerli)];
    if (gecerli !== "dengeli") {
      parcalar.push(veri.hedef ? t("Şu an işi {0} alır.", veri.hedef === "gpt" ? "GPT" : "Gemini") : t("Şu an GPT de Gemini de hazır değil: Claude çalışır."));
      parcalar.push(t("Bu açılışta {0} çağrı kaydırıldı.", veri.kaydirilan));
    }
    el.not.textContent = parcalar.filter(Boolean).join(" ");
    el.not.classList.remove("error");
  }

  async function yenile() {
    try {
      veri = await api("/api/yuk");
      ciz();
    } catch (error) {
      say(error.message, true);
    }
  }

  async function gonder(govde) {
    try {
      veri = await api("/api/yuk", { method: "POST", body: JSON.stringify(govde) });
      ciz();
      if (typeof asSay === "function") asSay(t("Kaydedildi."));
    } catch (error) {
      say(error.message, true);
      yenile();
    }
  }

  el.genel.addEventListener("change", () => gonder({ genel: el.genel.value }));
  el.konu.addEventListener("change", () => {
    if (veri && veri.konu) gonder({ konu: veri.konu.id, ayar: el.konu.value });
  });

  window.yukAyarYukle = yenile;
})();
