// 85 Dialab: Telsiz ekranındaki gönderme kutusu (0.131.0). Alıcı okunur adla seçilir, mesaj ya da uzun istem yazılır, Gönder deyince söz
// MODELSİZ ve anında telsiz defterine gider (POST /api/telsiz/gonder). Alıcı listesi GET /api/telsiz/alicilar'dan gelir (tarama ve model yok).
// Dialab odasına giden mesaj eski kapılardan geçer (onay kartı, çağrı sınırları); rol kartlı dış birimler oturumu açıksa okur, bu seçilince yazılır.
// Telsiz ekranının kendisi (telsiz.js) salt okunur kalır. Katı CSP: satır içi stil yok; bütün metin textContent ile yazılır.
(() => {
  "use strict";

  const ui = {
    button: document.querySelector("#telsizButton"),
    select: document.querySelector("#telsizAlici"),
    urgent: document.querySelector("#telsizAcil"),
    text: document.querySelector("#telsizMetin"),
    note: document.querySelector("#telsizAliciNot"),
    count: document.querySelector("#telsizSayim"),
    send: document.querySelector("#telsizGonderBtn"),
    status: document.querySelector("#telsizGonderDurum"),
  };
  if (!ui.select || !ui.text || !ui.send) return;

  const MAX = 4000; // sunucudaki TELSIZ_KUTU_MAX ile aynı
  const state = { rows: [], busy: false };

  function say(text) {
    ui.status.textContent = text;
  }

  function label(row) {
    return row.etiket && row.etiket !== row.ad ? `${row.etiket} (${row.ad})` : row.ad;
  }

  function updateNote() {
    const row = state.rows.find((item) => item.ad === ui.select.value);
    if (!row) ui.note.textContent = "";
    else if (row.anlik) ui.note.textContent = "Dialab odası: onay kartı ve çağrı sınırları geçerli.";
    else ui.note.textContent = "Bu birim oturumu açıksa okur; anında cevap gelmeyebilir.";
  }

  function updateCount() {
    ui.count.textContent = `${ui.text.value.length} / ${MAX}`;
  }

  function fill(data) {
    const kept = ui.select.value;
    state.rows = Array.isArray(data.alicilar) ? data.alicilar : [];
    ui.select.replaceChildren();
    const first = document.createElement("option");
    first.value = "";
    first.textContent = "Alıcı seç…";
    ui.select.append(first);
    for (const row of state.rows) {
      const option = document.createElement("option");
      option.value = row.ad;
      option.textContent = label(row);
      ui.select.append(option);
    }
    if (state.rows.some((row) => row.ad === kept)) ui.select.value = kept;
    const closed = data.acik === false;
    ui.select.disabled = closed;
    ui.text.disabled = closed;
    ui.send.disabled = closed;
    if (closed) say("Telsiz kapalı: köprü klasörü seçilmemiş. Ayarlar'dan köprü klasörünü seç, sonra yeniden gönder.");
    updateNote();
  }

  async function loadRecipients() {
    try {
      const response = await fetch("/api/telsiz/alicilar");
      if (!response.ok) throw new Error(String(response.status));
      fill(await response.json());
    } catch {
      say("Alıcı listesi okunamadı.");
    }
  }

  async function send() {
    if (state.busy) return;
    state.busy = true;
    ui.send.disabled = true;
    say("Gönderiliyor…");
    try {
      const response = await fetch("/api/telsiz/gonder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kime: ui.select.value, metin: ui.text.value, acil: ui.urgent.checked }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.ok) {
        say(data.error || "Gönderilemedi. Yeniden dene.");
        return;
      }
      say(`Telsiz → ${data.kime}: «${data.konu}» (${data.no}).`);
      ui.text.value = "";
      ui.urgent.checked = false;
      updateCount();
    } catch {
      say("Gönderilemedi. Yeniden dene.");
    } finally {
      state.busy = false;
      ui.send.disabled = false;
    }
  }

  ui.select.addEventListener("change", updateNote);
  ui.text.addEventListener("input", updateCount);
  ui.text.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      send();
    }
  });
  ui.send.addEventListener("click", send);
  if (ui.button) ui.button.addEventListener("click", loadRecipients);
  updateCount();
})();
