// 85 Dialab: Resolve köprüsü ve rapor köprüsü arayüzü (0.30.0).
// app.js'ten sonra yüklenir; onun api(), asSay(), refreshChat() işlevlerini kullanır. Katı CSP: satır içi betik ve stil yok.
// Yapay zekâ yanıtı yalnız textContent ile yazılır, hiçbir zaman HTML olarak. Resolve'a yalnız kullanıcı
// panelde "Resolve'a uygula" dediğinde yazılır; bu işlev yapay zekâ çağrısı harcamaz.
(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const PLAN_VAR = /```resolve[ \t]*\n/i;

  const el = {
    acik: $("#resAcik"),
    konu: $("#resKonu"),
    serbest: $("#resSerbest"),
    serbestKaydet: $("#resSerbestKaydet"),
    oto: $("#resOto"),
    zincir: $("#resZincir"),
    kisiler: $("#resKisiler"),
    otoKaydet: $("#resOtoKaydet"),
    oku: $("#resOku"),
    durum: $("#resDurum"),
    kopruKlasor: $("#kopruKlasor"),
    kopruKaydet: $("#kopruKaydet"),
    panel: $("#resPanel"),
    backdrop: $("#resBackdrop"),
    kapat: $("#resKapat"),
    baslik: $("#resBaslik"),
    uyari: $("#resUyari"),
    ozet: $("#resOzet"),
    uygula: $("#resUygula"),
    vazgec: $("#resVazgec"),
    sonucKutu: $("#resSonucKutu"),
    sonuc: $("#resSonuc"),
    mesaj: $("#resMesaj"),
  };
  if (!el.panel || !el.acik) return;

  let ayar = { acik: false, bu_konu: false, serbest_proje: "" };
  let kopru = { klasor: "" };
  let planMetni = "";

  function mesaj(text, error = false) {
    el.mesaj.textContent = text;
    el.mesaj.classList.toggle("error", error);
  }

  function ayarSay(text, error = false) {
    if (typeof asSay === "function") asSay(text, error);
  }

  function ciz() {
    el.acik.checked = Boolean(ayar.acik);
    el.konu.checked = Boolean(ayar.bu_konu);
    el.konu.disabled = !ayar.acik;
    if (document.activeElement !== el.serbest) el.serbest.value = ayar.serbest_proje || "";
    el.oto.checked = Boolean(ayar.oto);
    if (document.activeElement !== el.zincir) el.zincir.value = String(ayar.zincir || 0);
    if (document.activeElement !== el.kisiler) el.kisiler.value = (ayar.kisiler || []).join(", ");
    if (document.activeElement !== el.kopruKlasor) el.kopruKlasor.value = kopru.klasor || "";
  }

  async function yukle() {
    try {
      const data = await api("/api/resolve");
      ayar = data.ayar || ayar;
      kopru = data.kopru || kopru;
      ciz();
    } catch (error) {
      ayarSay(error.message, true);
    }
  }

  async function ayarYaz(body) {
    try {
      const data = await api("/api/resolve", { method: "POST", body: JSON.stringify({ islem: "ayar", ...body }) });
      ayar = data.ayar || ayar;
      ciz();
      ayarSay("Kaydedildi.");
    } catch (error) {
      ayarSay(error.message, true);
      yukle();
    }
  }

  async function oku() {
    el.oku.disabled = true;
    el.durum.textContent = "Resolve okunuyor…";
    try {
      const data = await api("/api/resolve", { method: "POST", body: JSON.stringify({ islem: "oku" }) });
      const durum = data.durum || {};
      if (durum.baglandi) {
        const serbest = durum.serbest ? " Bu proje serbest." : "";
        el.durum.textContent = `Bağlandı: proje ${durum.proje}, timeline ${durum.timeline}, ${(durum.klipler || []).length} klip.${serbest}`;
      } else {
        el.durum.textContent = durum.hata || "Resolve'a bağlanılamadı.";
      }
    } catch (error) {
      el.durum.textContent = error.message;
    } finally {
      el.oku.disabled = false;
    }
  }

  async function kopruYaz(body) {
    try {
      const data = await api("/api/kopru", { method: "POST", body: JSON.stringify(body) });
      kopru = data.ayar || kopru;
      ciz();
      return data;
    } catch (error) {
      ayarSay(error.message, true);
      return null;
    }
  }

  // ---- plan paneli ----------------------------------------------------------------------------
  function paneliAc() {
    el.backdrop.hidden = false;
    el.panel.classList.add("open");
    el.panel.setAttribute("aria-hidden", "false");
  }

  function paneliKapat() {
    el.panel.classList.remove("open");
    el.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      el.backdrop.hidden = true;
    }, 180);
  }

  function listeyeYaz(list, lines) {
    list.replaceChildren();
    for (const line of lines) {
      const li = document.createElement("li");
      li.textContent = line;
      list.append(li);
    }
  }

  async function onizle(text) {
    planMetni = text;
    el.baslik.textContent = "Resolve planı";
    el.uyari.hidden = true;
    el.sonucKutu.hidden = true;
    el.uygula.hidden = false;
    el.uygula.disabled = true;
    listeyeYaz(el.ozet, ["Plan okunuyor…"]);
    mesaj("");
    paneliAc();
    try {
      const data = await api("/api/resolve", { method: "POST", body: JSON.stringify({ islem: "onizle", metin: text }) });
      el.baslik.textContent = data.ad || "Resolve planı";
      listeyeYaz(el.ozet, data.ozet || []);
      if (data.uyari) {
        el.uyari.textContent = data.uyari;
        el.uyari.hidden = false;
      }
      el.uygula.disabled = false;
    } catch (error) {
      listeyeYaz(el.ozet, []);
      mesaj(error.message, true);
      el.uygula.hidden = true;
    }
  }

  async function uygula() {
    el.uygula.disabled = true;
    mesaj("Resolve'a yazılıyor…");
    try {
      const data = await api("/api/resolve", { method: "POST", body: JSON.stringify({ islem: "uygula", metin: planMetni, onay: true }) });
      listeyeYaz(el.sonuc, data.ozet || []);
      el.sonucKutu.hidden = false;
      el.uygula.hidden = true;
      mesaj(data.sonuc && data.sonuc.tamam ? "Resolve'a yazıldı." : "Bazı adımlar yapılamadı; ayrıntı aşağıda.", !(data.sonuc && data.sonuc.tamam));
      if (typeof refreshChat === "function") refreshChat();
    } catch (error) {
      mesaj(error.message, true);
      el.uygula.disabled = false;
    }
  }

  // ---- yanıtın altındaki düğmeler -------------------------------------------------------------
  function eylemDugmesi(text, title, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "take-clean";
    button.textContent = text;
    button.title = title;
    button.addEventListener("click", onClick);
    return button;
  }

  window.resolveMesajEylemleri = (message, meta) => {
    if (!meta || !message || message.actor === "fatih" || typeof message.text !== "string") return;
    if (ayar.acik && PLAN_VAR.test(message.text)) {
      meta.append(eylemDugmesi("▶ Resolve'a uygula", "Yanıttaki Resolve planını gösterir; sen onaylarsan Resolve'a yazılır.", () => onizle(message.text)));
    }
    if (kopru.klasor) {
      meta.append(
        eylemDugmesi("↗ Claude'a gönder", "Bu metni köprü klasörüne yazar; Claude projesi oradan okur. Sohbetin geri kalanı gitmez.", async () => {
          const first = message.text.trim().split("\n")[0].slice(0, 80);
          const data = await kopruYaz({ islem: "yaz", baslik: `${message.label || message.actor}: ${first}`, metin: message.text });
          if (data && typeof ui !== "undefined" && ui.statusText) ui.statusText.textContent = "Köprüye yazıldı.";
        })
      );
    }
  };

  window.resolveAyarYukle = yukle;

  el.acik.addEventListener("change", () => ayarYaz({ acik: el.acik.checked }));
  el.konu.addEventListener("change", () => ayarYaz({ bu_konu: el.konu.checked }));
  el.serbestKaydet.addEventListener("click", () => ayarYaz({ serbest_proje: el.serbest.value }));
  el.oto.addEventListener("change", () => ayarYaz({ oto: el.oto.checked }));
  el.otoKaydet.addEventListener("click", () => {
    const kisiler = el.kisiler.value.split(",").map((ad) => ad.trim()).filter(Boolean);
    ayarYaz({ zincir: Number.parseInt(el.zincir.value || "0", 10) || 0, kisiler });
  });
  el.oku.addEventListener("click", oku);
  el.kopruKaydet.addEventListener("click", async () => {
    if (await kopruYaz({ islem: "ayar", klasor: el.kopruKlasor.value })) ayarSay(kopru.klasor ? "Köprü klasörü kaydedildi." : "Rapor köprüsü kapatıldı.");
  });
  el.kapat.addEventListener("click", paneliKapat);
  el.vazgec.addEventListener("click", paneliKapat);
  el.backdrop.addEventListener("click", paneliKapat);
  el.uygula.addEventListener("click", uygula);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && el.panel.classList.contains("open")) paneliKapat();
  });

  document.addEventListener("dialab-kopru", yukle); // köprü klasörü bir bağlama düğmesiyle kendiliğinden kurulduysa kutuyu yenile
  yukle();
})();
