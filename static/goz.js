// 85 Dialab: Geliştirme Gözü. İlk açılışta onay, Ayarlar › Kullanım'da genel ayar, Kadro'da bu odanın anahtarı.
// Model çağırmaz: yalnız ayarı okur ve yazar (/api/goz). Seçince hemen kaydolur.
// app.js'ten sonra yüklenir; onun api() işlevini kullanır. Katı CSP: satır içi betik ve stil yok.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const el = {
    soru: $("#gozSoru"),
    ac: $("#gozAc"),
    acma: $("#gozAcma"),
    genel: $("#gozGenel"),
    motor: $("#gozMotor"),
    zamanli: $("#gozZamanli"),
    not: $("#gozNot"),
    oda: $("#gozOda"),
    odaNot: $("#gozOdaNot"),
  };
  if (!el.soru || !el.genel || !el.oda) return;

  function ciz(veri) {
    el.soru.hidden = veri.soruldu;
    el.genel.checked = veri.acik;
    el.motor.value = veri.motor;
    el.zamanli.checked = veri.zamanli;
    el.oda.checked = veri.oda;
    el.oda.disabled = !veri.acik;
    el.odaNot.hidden = veri.acik;
    el.not.textContent = "";
  }

  async function yenile() {
    try {
      ciz(await api("/api/goz"));
    } catch (error) {
      el.not.textContent = error.message;
    }
  }

  async function gonder(govde) {
    try {
      ciz(await api("/api/goz", { method: "POST", body: JSON.stringify(govde) }));
    } catch (error) {
      await yenile();
      el.not.textContent = error.message;
    }
  }

  el.ac.addEventListener("click", () => gonder({ acik: true }));
  el.acma.addEventListener("click", () => gonder({ acik: false }));
  el.genel.addEventListener("change", () => gonder({ acik: el.genel.checked }));
  el.motor.addEventListener("change", () => gonder({ motor: el.motor.value }));
  el.zamanli.addEventListener("change", () => gonder({ zamanli: el.zamanli.checked }));
  el.oda.addEventListener("change", () => gonder({ oda: el.oda.checked }));

  window.gozYukle = yenile;
  yenile();
})();
