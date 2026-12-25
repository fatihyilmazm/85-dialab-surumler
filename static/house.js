// 85 Dialab: 85 House (üs, çatı). Beş kat: Kule (yalnız dört kutu: bugünün odağı, bekleyen kararlar, acil ilk üç, kalan model hakkı), Şirket (canlı harita,
// işlerin ilerleyişi), 85 Home (kişisel kat: yalnız yer ayrıldı, hesap ve veri yok), YZ (kredi ve limit), Kapı (bağlantılar ve kurallar), ve altta "söyle"
// kutusu (yazarak ya da konuşarak). Her katın altında o katın ilerleyiş parçaları (planlandı, yapılıyor, bitti, seni bekliyor) durur.
// OKUMA SALT OKUNUR: GET /api/house kodla derlenir, model çağırmaz, hiçbir şey yazmaz. Yalnız ad, sayı ve durum gelir (Şef kartının başlığı
// dışında iş metni, sohbet ve mesaj gövdesi yoktur). Panel açıkken ve sekme görünürken 5 sn'de bir yenilenir.
// Eylemler mevcut yollardan gider, yeni yetki yoktur: "Onayla" ve "Vazgeç" Şef'in kart yolundan (yalnız küçük ekip işi kartı tek dokunuşla
// onaylanır; öbür kartlar "Oku ve karar ver" ile Şef'te açılır), "Söyle" Şef'in mevcut sohbet yolundan (1 çağrı; odadan söylenirse @Şef).
// Katı CSP: satır içi stil yok, bütün metin textContent ile yazılır, SVG öğeleri createElementNS ile kurulur, görünüm sınıflarla verilir.
(() => {
  "use strict";

  const NS = "http://www.w3.org/2000/svg";
  const POLL_MS = 5000;
  const OPEN_KEY = "dialab.house.acilis";
  const ENGINE = { gpt: "GPT", claude: "Claude", gemini: "Gemini", yerel: "Yerel", gemini_api: "Gemini API", groq: "Groq", deepseek: "DeepSeek" };
  const STATE_NAME = { calisiyor: "Çalışıyor", bekliyor: "Seni bekliyor", takili: "Takıldı", bosta: "Boşta" };
  const ADVICE_NAME = { onayla: "Onayla önerilir", oku: "Önce oku", dikkat: "Dikkat" };
  const PLAN_NAME = { planlandi: "Planlandı", yapiliyor: "Yapılıyor", bitti: "Bitti", bekliyor: "Seni bekliyor" };
  const FLOOR_KEY = "dialab.house.kat";
  const CREDIT_NAME = { iyi: "İyi", yaklasiyor: "Dolmak üzere", asti: "Aştı", dolu: "Doldu", bilinmiyor: "Kota bilinmiyor", hazir: "Hazır", kapali: "Kapalı" };
  const R = { sef: 34, proje: 22, claude: 18, oda: 14 };
  const GAP = 16; // dairelerin arasında en az bu kadar boşluk kalır
  const MARGIN = 150; // etiketler için kenar payı
  const MIN_SIZE = 520;

  // ---- harita yerleşimi: saf hesap, DOM'a dokunmaz (node testi çalıştırır) ----------------------------------------------
  // Şef ortada; projeler ve Claude tarafı birimleri iç halkada; odalar dış halkada, projesinin yönünde. Hiçbir birim yerleştirilmeden kalmaz,
  // daireler birbirine değmez: halka yarıçapları birim sayısına göre büyür.
  function harita(units) {
    const list = Array.isArray(units) ? units : [];
    const sef = list.find((u) => u.tur === "sef");
    const tops = list.filter((u) => u.tur === "proje" || u.tur === "claude");
    const known = new Set(tops.map((u) => u.id));
    const rooms = new Map();
    const orphans = [];
    for (const u of list) {
      if (u.tur !== "oda") continue;
      if (known.has(u.ust)) rooms.set(u.ust, [...(rooms.get(u.ust) || []), u]);
      else orphans.push(u);
    }
    const pos = new Map();
    const links = [];
    const slot = (r, radius) => (2 * r + GAP) / radius;
    let r1 = Math.max(120, Math.ceil((tops.length * (2 * R.proje + GAP)) / (2 * Math.PI)));
    let r2 = r1 + 150;
    const widths = () => tops.map((u) => Math.max(slot(R.proje, r1), (rooms.get(u.id) || []).length * slot(R.oda, r2)));
    const total = () => widths().reduce((a, b) => a + b, 0) + orphans.length * slot(R.oda, r2);
    let guard = 0;
    while (total() > 2 * Math.PI && guard < 400) {
      r2 += 10;
      if (guard % 3 === 2) r1 += 6; // iç halka da birazcık büyür: proje ile odaları arasındaki mesafe açılmasın
      guard += 1;
    }
    const outer = rooms.size || orphans.length ? r2 : r1;
    const half = outer + (rooms.size || orphans.length ? R.oda : R.proje) + MARGIN;
    const size = Math.max(MIN_SIZE, 2 * half);
    const cx = size / 2;
    const cy = size / 2;
    const base = widths();
    const sum = base.reduce((a, b) => a + b, 0) + orphans.length * slot(R.oda, r2);
    const scale = sum > 0 ? (2 * Math.PI) / sum : 1;
    let angle = -Math.PI / 2;
    const place = (unit, radius, a, r) => {
      const item = { x: cx + radius * Math.cos(a), y: cy + radius * Math.sin(a), r, a, unit };
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      item.lx = item.x + (r + 6) * dx;
      item.ly = item.y + (r + 6) * dy + 4;
      item.anchor = dx > 0.3 ? "start" : dx < -0.3 ? "end" : "middle";
      if (item.anchor === "middle") item.ly += dy > 0 ? 8 : -4;
      pos.set(unit.id, item);
      return item;
    };
    if (sef) {
      const item = { x: cx, y: cy, r: R.sef, a: 0, unit: sef, lx: cx, ly: cy + R.sef + 16, anchor: "middle" };
      pos.set(sef.id, item);
    }
    const link = (a, b, kind) => {
      const from = pos.get(a);
      const to = pos.get(b);
      if (!from || !to) return;
      const d = Math.hypot(to.x - from.x, to.y - from.y) || 1;
      const ux = (to.x - from.x) / d;
      const uy = (to.y - from.y) / d;
      links.push({ a, b, kind, x1: from.x + ux * from.r, y1: from.y + uy * from.r, x2: to.x - ux * to.r, y2: to.y - uy * to.r, durum: to.unit.durum });
    };
    tops.forEach((unit, index) => {
      const span = base[index] * scale;
      const mid = angle + span / 2;
      place(unit, r1, mid, unit.tur === "claude" ? R.claude : R.proje);
      if (sef) link(sef.id, unit.id, unit.tur === "claude" ? "claude" : "proje");
      const kids = rooms.get(unit.id) || [];
      kids.forEach((room, k) => {
        place(room, r2, angle + ((k + 0.5) * span) / kids.length, R.oda);
        link(unit.id, room.id, "oda");
      });
      angle += span;
    });
    orphans.forEach((room) => {
      const span = slot(R.oda, r2) * scale;
      place(room, r2, angle + span / 2, R.oda);
      if (sef) link(sef.id, room.id, "oda");
      angle += span;
    });
    return { pos, links, width: size, height: size };
  }

  window.HouseYerlesim = { harita };

  const ui = {
    button: document.querySelector("#houseButton"),
    panel: document.querySelector("#housePanel"),
    backdrop: document.querySelector("#houseBackdrop"),
    close: document.querySelector("#closeHouse"),
    summary: document.querySelector("#houseOzet"),
    error: document.querySelector("#houseHata"),
    tabs: [...document.querySelectorAll("#houseKatlar .house-sekme")],
    floors: [...document.querySelectorAll(".house-kat")],
    focus: document.querySelector("#houseOdak"),
    urgent: document.querySelector("#houseAcil"),
    remaining: document.querySelector("#houseKalan"),
    gate: document.querySelector("#houseKapi"),
    openSystem: document.querySelector("#houseSistemAc"),
    parts: { kule: document.querySelector("#houseParcaKule"), sirket: document.querySelector("#houseParcaSirket"), home: document.querySelector("#houseParcaHome"), yz: document.querySelector("#houseParcaYz"), kapi: document.querySelector("#houseParcaKapi") },
    waiting: document.querySelector("#houseBekleyen"),
    map: document.querySelector("#houseHarita"),
    side: document.querySelector("#houseYan"),
    progress: document.querySelector("#houseIlerleyis"),
    credit: document.querySelector("#houseKredi"),
    findings: document.querySelector("#houseBulgu"),
    form: document.querySelector("#houseSoyle"),
    who: document.querySelector("#houseKime"),
    whoReset: document.querySelector("#houseKimeSifirla"),
    mic: document.querySelector("#houseMik"),
    text: document.querySelector("#houseMetin"),
    send: document.querySelector("#houseGonder"),
    note: document.querySelector("#houseNot"),
    opening: document.querySelector("#houseAcilis"),
    mentor: {
      state: document.querySelector("#houseAkilDurum"),
      closed: document.querySelector("#houseAkilKapali"),
      open: document.querySelector("#houseAkilAc"),
      form: document.querySelector("#houseAkilForm"),
      text: document.querySelector("#houseAkilSoru"),
      send: document.querySelector("#houseAkilGonder"),
      count: document.querySelector("#houseAkilSayac"),
      answer: document.querySelector("#houseAkilCevap"),
    },
  };
  if (!ui.button || !ui.panel) return;

  const hs = { open: false, timer: 0, busy: false, data: null, sig: "", sel: null, target: null, acting: false, floor: "kule", mentorBusy: false, mentorFree: null, mentorCards: new Map() };

  function svg(name, attrs = {}, parent = null) {
    const item = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs)) item.setAttribute(key, String(value));
    if (parent) parent.append(item);
    return item;
  }

  function node(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text !== undefined) item.textContent = text;
    return item;
  }

  // Kullanıcının koyduğu adlar (proje, oda, kişi, çağrı adı, kart başlığı) dil çevirisine girmez.
  function user(tag, className, text) {
    const item = node(tag, className, text);
    item.setAttribute("data-dil", "yok");
    return item;
  }

  const tr = (text) => (window.DIL && typeof window.DIL.cevir === "function" ? window.DIL.cevir(text) : text);
  const cut = (text, size) => (String(text).length > size ? `${String(text).slice(0, size - 1)}…` : String(text));
  const engineName = (motor) => ENGINE[motor] || motor || "";

  async function api(path, body) {
    const response = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }
    if (!response.ok) {
      const failure = new Error(data.error || data.hata || `İstek başarısız (${response.status}).`);
      failure.data = data;
      throw failure;
    }
    return data;
  }

  function showError(message) {
    ui.error.hidden = !message;
    ui.error.textContent = message || "";
  }

  function refreshApp() {
    window.dispatchEvent(new CustomEvent("dialab:yenile")); // ana sayfa sohbeti, kartları ve durumu tazeler
  }

  const unitById = (id) => (hs.data ? hs.data.birimler.find((u) => u.id === id) : null);
  const unitLabel = (unit) => {
    if (!unit) return "";
    const parent = unit.ust ? unitById(unit.ust) : null;
    return parent ? `${parent.ad} › ${unit.ad}` : unit.ad;
  };

  // ---- Seni bekleyenler ---------------------------------------------------------------------------------------------
  function decideButton(label, className, handler) {
    const button = node("button", `house-dugme ${className}`, label);
    button.type = "button";
    button.addEventListener("click", handler);
    return button;
  }

  async function decide(row, action, button) {
    if (hs.acting) return;
    hs.acting = true;
    button.disabled = true;
    showError("");
    try {
      await api("/api/kapi", { islem: action, id: row.id });
      refreshApp();
      await load();
    } catch (error) {
      showError(error.message);
    } finally {
      hs.acting = false;
      button.disabled = false;
    }
  }

  async function selectRoom(konu, oda) {
    if (!konu || !oda) return;
    try {
      await api("/api/konular", { islem: "sec", konu, oda });
      refreshApp();
    } catch (error) {
      showError(error.message);
    }
  }

  function readAndDecide(row) {
    closePanel();
    if (row.kaynak === "kopru") document.querySelector("#gorevAc")?.click();
    else if (row.kaynak === "telsiz") document.querySelector("#telsizButton")?.click();
    else if (row.kaynak === "kart") selectRoom(hs.data.sef.konu, hs.data.sef.oda); // kartlar Şef'in odasında durur
    else selectRoom(row.konu, row.oda);
  }

  // ---- Akıl hocası (85 Home'un üçüncü kipi) -----------------------------------------------------------------------------
  // Yalnız sen sorunca konuşur: soru başına 1 çağrı, günde en çok sınır kadar. Yanıt yalnız ekrana yazılır (kaydedilmez, hiçbir şeyi çalıştırmaz).
  function paintMentor(target, state) {
    target.replaceChildren();
    target.hidden = !state;
    if (!state) return;
    if (state.bekle) target.append(node("p", "house-akil-bekle", "Akıl hocası düşünüyor…"));
    else if (state.ok) target.append(user("p", "house-akil-yazi", state.cevap)); // modelin yazısı çevrilmez
    else target.append(node("p", "house-akil-hata", state.hata));
  }

  function mentorCount(info) {
    if (info && ui.mentor.count) ui.mentor.count.textContent = `Bugün ${info.bugun} / ${info.tavan} çağrı`;
  }

  async function mentorAsk(body, keep) {
    if (hs.mentorBusy) return;
    hs.mentorBusy = true;
    ui.mentor.send.disabled = true;
    keep({ bekle: true });
    try {
      const data = await api("/api/akil", body);
      keep({ ok: true, cevap: data.cevap });
      if (hs.data && hs.data.akil) hs.data.akil.bugun = data.bugun;
      mentorCount(data);
    } catch (error) {
      const data = error.data || {};
      keep({ ok: false, hata: data.hata || error.message });
      if (data.bugun !== undefined) mentorCount(data);
    } finally {
      hs.mentorBusy = false;
      ui.mentor.send.disabled = false;
    }
  }

  function renderMentor(info) {
    const open = Boolean(info && info.acik);
    ui.mentor.state.textContent = open ? "Açık" : "Kapalı";
    ui.mentor.state.className = `house-rozet ${open ? "acik" : "kapali"}`;
    ui.mentor.closed.hidden = open;
    ui.mentor.form.hidden = !open;
    mentorCount(info);
  }

  ui.mentor.form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = ui.mentor.text.value.trim();
    if (!question) return;
    mentorAsk({ soru: question }, (state) => {
      hs.mentorFree = state;
      paintMentor(ui.mentor.answer, state);
    });
  });
  ui.mentor.open.addEventListener("click", () => {
    // Açmak için Şef'e söylenir; çıkan karta dokunursun. Metin yalnız forma yazılır, GÖNDERMEK için dokunman gerekir.
    ui.text.value = "Akıl hocasını aç";
    ui.text.focus();
  });
  paintMentor(ui.mentor.answer, hs.mentorFree);

  function renderWaiting(data) {
    ui.waiting.replaceChildren();
    if (!data.bekleyenler.length) {
      ui.waiting.append(node("p", "house-bos", "Seni bekleyen yok."));
      return;
    }
    for (const row of data.bekleyenler) {
      const card = node("div", `house-karar ${row.oneri}`);
      const top = node("div", "house-karar-ust");
      top.append(node("span", `house-oneri ${row.oneri}`, ADVICE_NAME[row.oneri] || row.oneri), node("span", "house-karar-alt", row.tur_ad));
      card.append(top);
      card.append(user("div", "house-karar-baslik", row.baslik));
      const bits = [];
      if (row.birim) bits.push(user("span", "", row.birim));
      if (row.cagri !== null && row.cagri !== undefined) bits.push(node("span", "", `en çok ${row.cagri} çağrı`));
      const sub = node("div", "house-karar-alt");
      bits.forEach((bit, index) => {
        if (index) sub.append(document.createTextNode(" · "));
        sub.append(bit);
      });
      if (bits.length) card.append(sub);
      card.append(node("div", "house-karar-alt", row.neden));
      const buttons = node("div", "house-dugmeler");
      if (row.dokunus) {
        const approve = decideButton("Onayla", "onay", () => decide(row, "onayla", approve));
        buttons.append(approve);
      }
      if (row.kaynak === "kart") {
        const drop = decideButton("Vazgeç", "", () => decide(row, "vazgec", drop));
        buttons.append(drop);
      }
      buttons.append(decideButton("Oku ve karar ver", "", () => readAndDecide(row)));
      let answerBox = null;
      if (row.kaynak === "kart" && data.akil && data.akil.acik) {
        answerBox = node("div", "house-akil-cevap");
        paintMentor(answerBox, hs.mentorCards.get(row.id));
        buttons.append(decideButton("Akıl hocasına sor", "", () => mentorAsk({ kart: row.id }, (state) => {
          hs.mentorCards.set(row.id, state);
          paintMentor(answerBox, state);
        })));
      }
      card.append(buttons);
      if (answerBox) card.append(answerBox);
      ui.waiting.append(card);
    }
  }

  // ---- Canlı harita ---------------------------------------------------------------------------------------------------
  function drawMap(data) {
    ui.map.replaceChildren();
    const layout = harita(data.birimler);
    const root = svg("svg", { class: "house-svg", viewBox: `0 0 ${layout.width} ${layout.height}`, role: "img", "aria-label": tr("Canlı harita") });
    for (const line of layout.links) {
      svg("line", { class: `house-link ${line.durum}`, x1: line.x1, y1: line.y1, x2: line.x2, y2: line.y2 }, root);
    }
    for (const [id, p] of layout.pos) {
      const unit = p.unit;
      const group = svg("g", { class: `house-dugum ${unit.tur} ${unit.durum}${hs.sel === id ? " secili" : ""}`, tabindex: "0", role: "button", "aria-label": `${unit.ad}: ${tr(STATE_NAME[unit.durum] || "")}` }, root);
      svg("circle", { class: "govde", cx: p.x, cy: p.y, r: p.r }, group);
      if (unit.tur === "sef") {
        const icon = svg("text", { class: "ic", x: p.x, y: p.y + 5 }, group);
        icon.textContent = "🏠";
      }
      if (unit.bekleyen > 0) {
        svg("circle", { class: "rozet", cx: p.x + p.r * 0.75, cy: p.y - p.r * 0.75, r: 9 }, group);
        const badge = svg("text", { class: "rozet-yazi", x: p.x + p.r * 0.75, y: p.y - p.r * 0.75 + 4 }, group);
        badge.textContent = String(unit.bekleyen);
      }
      const label = svg("text", { x: p.lx, y: p.ly, "text-anchor": p.anchor, "data-dil": "yok" }, group);
      label.textContent = cut(unit.tur === "sef" ? tr("Şef") : unit.ad, unit.tur === "oda" ? 18 : 13);
      group.addEventListener("click", () => selectUnit(id));
      group.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          selectUnit(id);
        }
      });
    }
    ui.map.append(root);
  }

  function selectUnit(id) {
    hs.sel = hs.sel === id ? null : id;
    hs.sig = "";
    if (hs.data) {
      drawMap(hs.data);
      hs.sig = signature(hs.data);
      renderSide(hs.data);
    }
  }

  function renderSide(data) {
    ui.side.replaceChildren();
    const unit = hs.sel ? data.birimler.find((u) => u.id === hs.sel) : null;
    if (!unit) {
      ui.side.append(node("p", "house-bos", "Bir daireye dokun: işleri, ekibi ve bekleyenleri burada açılır; oradan söyleyebilirsin."));
      return;
    }
    const head = node("div", "house-yan-ust");
    head.append(user("b", "", unitLabel(unit) || unit.ad), node("span", `house-durum ${unit.durum}`, STATE_NAME[unit.durum] || unit.durum));
    ui.side.append(head);
    ui.side.append(node("p", "", unit.satir));
    if (unit.yazan && unit.yazan.length) {
      const line = node("p", "");
      line.append(user("span", "", unit.yazan.join(", ")), document.createTextNode(" "), node("span", "", "yazıyor"));
      ui.side.append(line);
    }
    if (unit.kisiler && unit.kisiler.length) {
      const line = node("p", "");
      unit.kisiler.forEach((person, index) => {
        if (index) line.append(document.createTextNode(", "));
        line.append(user("span", "", `${person.ad} (${engineName(person.motor)})`));
      });
      ui.side.append(line);
    }
    const mine = data.bekleyenler.filter((row) => row.konu && (unit.tur === "proje" ? row.konu === unit.konu : unit.tur === "oda" ? row.konu === unit.konu && row.oda === unit.oda : false));
    if (mine.length) ui.side.append(node("p", "", `${mine.length} karar bu birimde seni bekliyor.`));
    if (unit.telsiz_ad) {
      const line = node("p", "");
      line.append(node("span", "", "Telsiz adı:"), document.createTextNode(" "), user("span", "", unit.telsiz_ad));
      ui.side.append(line);
    }
    if (unit.tur === "claude") ui.side.append(node("p", "", "Claude tarafı: buradan doğrudan yazılmaz, Şef'e söylenir."));
    const buttons = node("div", "house-dugmeler");
    buttons.append(decideButton("Buna söyle", "onay", () => setTarget(unit)));
    if (unit.tur === "proje" || unit.tur === "oda") buttons.append(decideButton("Odaya git", "", () => goTo(unit)));
    ui.side.append(buttons);
  }

  function firstRoom(unit) {
    if (unit.tur === "oda") return unit.oda;
    const first = hs.data.birimler.find((u) => u.tur === "oda" && u.ust === unit.id);
    return first ? first.oda : "";
  }

  function goTo(unit) {
    closePanel();
    selectRoom(unit.konu, firstRoom(unit));
  }

  // ---- İlerleyiş, kredi, dikkat edilecekler ---------------------------------------------------------------------------
  function renderProgress(data) {
    ui.progress.replaceChildren();
    const active = data.ilerleyis.filter((row) => row.hareket);
    const calm = data.ilerleyis.length - active.length;
    for (const row of active) {
      const box = node("div", "house-ilerleyis");
      box.append(user("b", "", row.ad));
      const badges = node("div", "house-rozetler");
      for (const [key, word] of [["bitti", "bitti"], ["surer", "sürüyor"], ["bekler", "seni bekliyor"], ["takili", "takıldı"]]) {
        if (row[key]) badges.append(node("span", `house-rozet ${key}`, `${row[key]} ${word}`));
      }
      box.append(badges);
      ui.progress.append(box);
    }
    if (!active.length) ui.progress.append(node("p", "house-bos", "Bugün henüz hareket yok."));
    if (calm > 0 && active.length) ui.progress.append(node("p", "house-karar-alt", `${calm} proje bugün sakin.`));
  }

  function renderCredit(data) {
    ui.credit.replaceChildren();
    for (const row of data.kredi) {
      const box = node("div", `house-kredi ${row.durum}`);
      box.append(node("b", "", row.ad), node("span", "house-durum-yazi", CREDIT_NAME[row.durum] || row.durum));
      if (row.motor === "yerel") {
        box.append(node("small", "", row.hazir ? "Yerel model hazır: internetsiz çalışır." : "Yerel model kurulu ama şu an kapalı."));
      } else {
        const bits = [`bugün ${row.bugun} çağrı`, `son 5 saat ${row.son5s}`];
        if (row.kalan !== null && row.kalan !== undefined) bits.push(`kalan yaklaşık ${row.kalan} çağrı`);
        else bits.push("kalan bilinmiyor");
        const line = node("small", "", bits.join(" · "));
        box.append(line);
        if (row.yerine) box.append(node("small", "", `Yerine ${row.yerine} çalışıyor.`));
      }
      ui.credit.append(box);
    }
  }

  function renderFindings(data, target, limit, empty) {
    target.replaceChildren();
    const list = limit ? data.bulgular.slice(0, limit) : data.bulgular;
    if (!list.length) {
      target.append(node("p", "house-bos", empty));
      return;
    }
    for (const item of list) {
      const known = item.birim && unitById(item.birim);
      const box = node("div", `house-bulgu ${item.seviye}${known ? " tikla" : ""}`, item.metin);
      if (known) {
        box.addEventListener("click", () => {
          selectFloor("sirket");
          selectUnit(item.birim);
        });
      }
      target.append(box);
    }
  }

  // ---- Kule: bugünün odağı ve kalan model hakkı ------------------------------------------------------------------------
  function renderFocus(data) {
    ui.focus.replaceChildren();
    const working = data.birimler.filter((u) => u.tur === "oda" && u.durum === "calisiyor");
    for (const unit of working.slice(0, 3)) {
      const row = node("div", "house-odak");
      row.append(user("b", "", unitLabel(unit) || unit.ad), node("span", "house-durum calisiyor", "Çalışıyor"));
      ui.focus.append(row);
    }
    if (!working.length) ui.focus.append(node("p", "house-bos", "Şu an çalışan oda yok."));
    const done = data.ilerleyis.reduce((sum, row) => sum + (row.bitti || 0), 0);
    if (done) ui.focus.append(node("p", "house-karar-alt", `Bugün ${done} iş bitti.`));
  }

  function renderRemaining(data) {
    ui.remaining.replaceChildren();
    for (const row of data.kredi) {
      const box = node("div", `house-kredi ${row.durum}`);
      box.append(node("b", "", row.ad), node("span", "house-durum-yazi", CREDIT_NAME[row.durum] || row.durum));
      if (row.motor === "yerel") {
        box.append(node("small", "", row.hazir ? "Yerel model hazır: internetsiz çalışır." : "Yerel model kurulu ama şu an kapalı."));
      } else if (row.durum === "dolu") {
        box.append(node("small", "", "Limit doldu."));
      } else if (row.kalan !== null && row.kalan !== undefined) {
        box.append(node("small", "", `kalan yaklaşık ${row.kalan} çağrı`));
      } else {
        box.append(node("small", "", "kalan bilinmiyor"));
      }
      ui.remaining.append(box);
    }
  }

  // ---- Katlar: sekmeler, ilerleyiş parçaları, Kapı bağlantıları ----------------------------------------------------------
  function selectFloor(floor, remember = true) {
    if (!ui.floors.some((item) => item.id === `houseKat-${floor}`)) floor = "kule";
    hs.floor = floor;
    for (const tab of ui.tabs) {
      const on = tab.dataset.kat === floor;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.classList.toggle("secili", on);
      tab.tabIndex = on ? 0 : -1;
    }
    for (const item of ui.floors) item.hidden = item.id !== `houseKat-${floor}`;
    if (remember) {
      try {
        window.localStorage.setItem(FLOOR_KEY, floor);
      } catch {
        // saklanamazsa yalnız bu oturumda geçerli
      }
    }
  }

  function savedFloor() {
    try {
      return window.localStorage.getItem(FLOOR_KEY) || "kule";
    } catch {
      return "kule";
    }
  }

  function renderParts(data) {
    for (const [floor, target] of Object.entries(ui.parts)) {
      if (!target) continue;
      target.replaceChildren();
      const list = data.plan.filter((part) => part.kat === floor);
      if (!list.length) continue;
      target.append(node("h4", "house-parca-baslik", "Bu katın parçaları"));
      for (const part of list) {
        const row = node("div", `house-parca ${part.durum}`);
        row.append(node("span", "house-parca-ad", part.ad), node("span", `house-rozet ${part.durum}`, PLAN_NAME[part.durum] || part.durum));
        if (part.bekleyen) row.append(node("small", "house-parca-not", part.bekleyen));
        target.append(row);
      }
    }
  }

  function renderGate(data) {
    ui.gate.replaceChildren();
    for (const row of data.kapi) {
      const state = row.acik === true ? "acik" : row.acik === false ? "kapali" : "belirsiz";
      const box = node("div", `house-kapi ${state}`);
      const head = node("div", "house-kapi-ust");
      head.append(node("b", "", row.ad), node("span", `house-rozet ${state}`, row.acik === true ? "Açık" : row.acik === false ? "Kapalı" : "Dialab göremez"));
      box.append(head, node("small", "", row.ozet));
      if (row.ayrinti && row.ayrinti.length) {
        const facts = node("div", "house-kapi-ayrinti");
        for (const [label, value] of row.ayrinti) facts.append(node("span", "", `${tr(label)}: ${tr(value)}`));
        box.append(facts);
      }
      ui.gate.append(box);
    }
  }

  // ---- Söyle (yaz ya da konuş) ---------------------------------------------------------------------------------------
  function setTarget(unit) {
    hs.target = unit ? unit.id : null;
    renderTarget();
    ui.text.focus();
  }

  function renderTarget() {
    const unit = hs.target ? unitById(hs.target) : null;
    ui.who.textContent = unit && unit.tur !== "sef" ? unitLabel(unit) || unit.ad : tr("Şef");
    ui.whoReset.hidden = !(unit && unit.tur !== "sef");
  }

  async function speak() {
    const text = ui.text.value.trim();
    if (!text || hs.acting || !hs.data) return;
    hs.acting = true;
    ui.send.disabled = true;
    showError("");
    ui.note.textContent = "";
    const unit = hs.target ? unitById(hs.target) : null;
    try {
      let message = text;
      let konu = hs.data.sef.konu;
      let oda = hs.data.sef.oda;
      if (unit && (unit.tur === "proje" || unit.tur === "oda")) {
        konu = unit.konu;
        oda = firstRoom(unit);
        message = `@Şef ${text}`; // o odanın içinden Şef'e: tek çağrı, odanın ekibi çalışmaz
      } else if (unit && unit.tur === "claude") {
        message = `Claude tarafındaki “${unit.ad}” birimi için: ${text}`;
      }
      if (!konu || !oda) throw new Error("Şef'in odası bulunamadı.");
      await api("/api/konular", { islem: "sec", konu, oda });
      await api("/api/send", { message });
      ui.text.value = "";
      ui.note.textContent = "İletildi. Şef yanıtını sohbette yazar.";
      refreshApp();
    } catch (error) {
      showError(error.message);
    } finally {
      hs.acting = false;
      ui.send.disabled = false;
    }
  }

  // Konuşarak söyle: tarayıcının kendi ses tanıması, tek cümle; yazıya dökülür, GÖNDERMEK için dokunman gerekir (yanlış duyulursa gitmesin).
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recog = null;
  function stopListening() {
    if (recog) {
      try {
        recog.stop();
      } catch {
        // zaten durmuş
      }
    }
    recog = null;
    ui.mic.classList.remove("dinliyor");
    ui.mic.setAttribute("aria-pressed", "false");
  }

  function startListening() {
    recog = new SpeechRec();
    recog.lang = window.DIL && typeof window.DIL.tag === "function" ? window.DIL.tag() : "tr-TR";
    recog.continuous = false;
    recog.interimResults = true;
    recog.onresult = (event) => {
      let said = "";
      for (let i = 0; i < event.results.length; i += 1) said += event.results[i][0].transcript;
      ui.text.value = said.trim();
    };
    recog.onerror = (event) => {
      if (event.error !== "no-speech" && event.error !== "aborted") showError("Mikrofon çalışmadı. Tarayıcıda bu sayfa için mikrofona izin ver ya da yaz.");
      stopListening();
    };
    recog.onend = () => {
      stopListening();
      if (ui.text.value.trim()) ui.note.textContent = "Duyduğunu kontrol et, doğruysa Gönder'e dokun.";
    };
    try {
      recog.start();
      ui.mic.classList.add("dinliyor");
      ui.mic.setAttribute("aria-pressed", "true");
      ui.note.textContent = "Dinliyorum…";
    } catch {
      stopListening();
    }
  }

  // ---- Çizim ve yenileme ----------------------------------------------------------------------------------------------
  function signature(data) {
    return JSON.stringify([data.birimler.map((u) => [u.id, u.durum, u.bekleyen, u.ad]), hs.sel]);
  }

  function render(data) {
    hs.data = data;
    ui.summary.textContent = data.ozet;
    renderWaiting(data);
    const sig = signature(data);
    if (sig !== hs.sig) {
      hs.sig = sig;
      drawMap(data);
    }
    renderSide(data);
    renderProgress(data);
    renderCredit(data);
    renderFindings(data, ui.findings, 0, "Dikkat edilecek bir şey yok.");
    renderFindings(data, ui.urgent, 3, "Acil bir şey yok.");
    renderFocus(data);
    renderRemaining(data);
    renderParts(data);
    renderGate(data);
    renderMentor(data.akil);
    renderTarget();
  }

  async function load() {
    if (hs.busy) return;
    hs.busy = true;
    try {
      const response = await fetch("/api/house");
      if (!response.ok) throw new Error(String(response.status));
      render(await response.json());
    } catch {
      ui.summary.textContent = tr("85 House verisi okunamadı.");
    } finally {
      hs.busy = false;
    }
  }

  function startPolling() {
    window.clearInterval(hs.timer);
    hs.timer = window.setInterval(() => {
      if (document.hidden) return; // sekme gizliyken sormaz
      load();
    }, POLL_MS);
  }

  function openPanel() {
    hs.open = true;
    hs.sig = "";
    ui.backdrop.hidden = false;
    ui.panel.classList.add("open");
    ui.panel.setAttribute("aria-hidden", "false");
    load();
    startPolling();
  }

  function closePanel() {
    hs.open = false;
    stopListening();
    window.clearInterval(hs.timer);
    hs.timer = 0;
    ui.panel.classList.remove("open");
    ui.panel.setAttribute("aria-hidden", "true");
    window.setTimeout(() => {
      if (!hs.open) ui.backdrop.hidden = true;
    }, 180);
  }

  function openingWanted() {
    try {
      return window.localStorage.getItem(OPEN_KEY) === "1"; // yalnız kullanıcı açtıysa: varsayılan eski açılış ekranı
    } catch {
      return false;
    }
  }

  ui.opening.checked = openingWanted();
  ui.opening.addEventListener("change", () => {
    try {
      window.localStorage.setItem(OPEN_KEY, ui.opening.checked ? "1" : "0");
    } catch {
      // saklanamazsa yalnız bu oturumda geçerli
    }
  });
  selectFloor(savedFloor(), false);
  for (const tab of ui.tabs) {
    tab.addEventListener("click", () => selectFloor(tab.dataset.kat));
    tab.addEventListener("keydown", (event) => {
      const index = ui.tabs.indexOf(tab);
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step) return;
      event.preventDefault();
      const next = ui.tabs[(index + step + ui.tabs.length) % ui.tabs.length];
      selectFloor(next.dataset.kat);
      next.focus();
    });
  }
  ui.openSystem.addEventListener("click", () => {
    closePanel();
    document.querySelector("#sistemButton")?.click(); // ilerleyiş ve bağlantılar tek haritada: Sistem ekranı
  });
  ui.button.addEventListener("click", openPanel);
  ui.close.addEventListener("click", closePanel);
  ui.backdrop.addEventListener("click", closePanel);
  ui.form.addEventListener("submit", (event) => {
    event.preventDefault();
    speak();
  });
  ui.whoReset.addEventListener("click", () => setTarget(null));
  if (SpeechRec) {
    ui.mic.addEventListener("click", () => (recog ? stopListening() : startListening()));
  } else {
    ui.mic.hidden = true; // bu tarayıcıda ses tanıma yok: yazarak söylenir (Mac'in kendi diktesi de çalışır)
  }
  window.addEventListener("dil", () => {
    if (!hs.open || !hs.data) return;
    hs.sig = "";
    render(hs.data);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && hs.open) closePanel();
  });
  if (openingWanted()) window.addEventListener("load", () => window.setTimeout(openPanel, 700));
})();
