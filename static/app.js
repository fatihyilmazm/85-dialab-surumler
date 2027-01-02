const ui = {
  messages: document.querySelector("#messages"),
  emptyState: document.querySelector("#emptyState"),
  template: document.querySelector("#messageTemplate"),
  composer: document.querySelector("#composer"),
  input: document.querySelector("#messageInput"),
  send: document.querySelector("#sendButton"),
  stop: document.querySelector("#stopButton"),
  statusText: document.querySelector("#statusText"),
  statusDot: document.querySelector("#statusDot"),
  settingsButton: document.querySelector("#settingsButton"),
  settingsPanel: document.querySelector("#settingsPanel"),
  settingsBackdrop: document.querySelector("#settingsBackdrop"),
  closeSettings: document.querySelector("#closeSettings"),
  settingsForm: document.querySelector("#settingsForm"),
  settingsMessage: document.querySelector("#settingsMessage"),
  rounds: document.querySelector("#roundsInput"),
  knowledge: document.querySelector("#knowledgeSelect"),
  caba: document.querySelector("#cabaSelect"),
  mode: document.querySelector("#modeSelect"),
  modeNote: document.querySelector("#modeNote"),
  roles: {
    gpt: document.querySelector("#gptRole"),
    claude: document.querySelector("#claudeRole"),
    gemini: document.querySelector("#geminiRole"),
  },
  dictButton: document.querySelector("#dictButton"),
  dictStatus: document.querySelector("#dictStatus"),
  cardsButton: document.querySelector("#cardsButton"),
  cardsPanel: document.querySelector("#cardsPanel"),
  cardsBackdrop: document.querySelector("#cardsBackdrop"),
  closeCards: document.querySelector("#closeCards"),
  cardList: document.querySelector("#cardList"),
  cardsSummary: document.querySelector("#cardsSummary"),
  cardsStatus: document.querySelector("#cardsStatus"),
  costLine: document.querySelector("#costLine"),
  cleanButton: document.querySelector("#cleanButton"),
  cleanPanel: document.querySelector("#cleanPanel"),
  cleanBackdrop: document.querySelector("#cleanBackdrop"),
  closeClean: document.querySelector("#closeClean"),
  cleanText: document.querySelector("#cleanText"),
  cleanStatus: document.querySelector("#cleanStatus"),
  cleanLast: document.querySelector("#cleanLast"),
  cleanUndo: document.querySelector("#cleanUndo"),
  cleanCopy: document.querySelector("#cleanCopy"),
  cleanTxt: document.querySelector("#cleanTxt"),
  cleanFountain: document.querySelector("#cleanFountain"),
  cleanWord: document.querySelector("#cleanWord"),
  updateBar: document.querySelector("#updateBar"),
  updateText: document.querySelector("#updateText"),
  updateWhy: document.querySelector("#updateWhy"),
  updateNow: document.querySelector("#updateNow"),
  updateLater: document.querySelector("#updateLater"),
  versionText: document.querySelector("#versionText"),
  checkUpdate: document.querySelector("#checkUpdate"),
  extraList: document.querySelector("#extraList"),
  addExtra: document.querySelector("#addExtra"),
  cliStatuses: document.querySelector("#cliStatuses"),
  baglantiKontrol: document.querySelector("#baglantiKontrol"),
  baglantiMesaj: document.querySelector("#baglantiMesaj"),
  docAttach: document.querySelector("#docAttach"),
  docInput: document.querySelector("#docInput"),
  docBar: document.querySelector("#docBar"),
  docChips: document.querySelector("#docChips"),
  dropHint: document.querySelector("#dropHint"),
  videoInput: document.querySelector("#videoInput"),
  videoAttach: document.querySelector("#videoAttach"),
  docHint: document.querySelector("#docHint"),
  docWarn: document.querySelector("#docWarn"),
  sidebar: document.querySelector("#sidebar"),
  sideBackdrop: document.querySelector("#sideBackdrop"),
  sidebarToggle: document.querySelector("#sidebarToggle"),
  topicList: document.querySelector("#topicList"),
  newTopic: document.querySelector("#newTopic"),
  crumb: document.querySelector("#crumb"),
  roomOwn: document.querySelector("#roomOwn"),
  scopeNote: document.querySelector("#scopeNote"),
  roster: document.querySelector("#roster"),
  rosterChips: document.querySelector("#rosterChips"),
  rosterPurpose: document.querySelector("#rosterPurpose"),
  akilOda: document.querySelector("#akilOda"),
  akilOdaSoru: document.querySelector("#akilOdaSoru"),
  akilOdaGonder: document.querySelector("#akilOdaGonder"),
  akilOdaKapat: document.querySelector("#akilOdaKapat"),
  akilOdaSayac: document.querySelector("#akilOdaSayac"),
  akilOdaCevap: document.querySelector("#akilOdaCevap"),
  kadroButton: document.querySelector("#kadroButton"),
  kadroPanel: document.querySelector("#kadroPanel"),
  kadroBackdrop: document.querySelector("#kadroBackdrop"),
  closeKadro: document.querySelector("#closeKadro"),
  kadroEyebrow: document.querySelector("#kadroEyebrow"),
  kadroTitle: document.querySelector("#kadroTitle"),
  kadroAmac: document.querySelector("#kadroAmac"),
  kadroAmacCount: document.querySelector("#kadroAmacCount"),
  kadroTypes: document.querySelector("#kadroTypes"),
  kadroGenre: document.querySelector("#kadroGenre"),
  kadroMode: document.querySelector("#kadroMode"),
  kadroModeNote: document.querySelector("#kadroModeNote"),
  kadroLibrary: document.querySelector("#kadroLibrary"),
  kadroFree: document.querySelector("#kadroFree"),
  kadroAi: document.querySelector("#kadroAi"),
  kadroNote: document.querySelector("#kadroNote"),
  kadroHumans: document.querySelector("#kadroHumans"),
  kadroList: document.querySelector("#kadroList"),
  kadroHidden: document.querySelector("#kadroHidden"),
  kadroAdd: document.querySelector("#kadroAdd"),
  kadroRestore: document.querySelector("#kadroRestore"),
  kadroSummary: document.querySelector("#kadroSummary"),
  kadroPreviewList: document.querySelector("#kadroPreviewList"),
  kadroWarnings: document.querySelector("#kadroWarnings"),
  kadroOne: document.querySelector("#kadroOne"),
  kadroFit: document.querySelector("#kadroFit"),
  kadroDemo: document.querySelector("#kadroDemo"),
  kadroDemoBox: document.querySelector("#kadroDemoBox"),
  kadroEnter: document.querySelector("#kadroEnter"),
  kadroLater: document.querySelector("#kadroLater"),
  kadroStatus: document.querySelector("#kadroStatus"),
  quitApp: document.querySelector("#quitApp"),
  quitHint: document.querySelector("#quitHint"),
  approvalBox: document.querySelector("#approvalBox"),
  approvalText: document.querySelector("#approvalText"),
  approveAll: document.querySelector("#approveAll"),
  approveTrim: document.querySelector("#approveTrim"),
  approveNo: document.querySelector("#approveNo"),
  kadroMod: document.querySelector("#kadroMod"),
  kadroCap: document.querySelector("#kadroCap"),
  modOn: document.querySelector("#modOn"),
  modEngine: document.querySelector("#modEngine"),
  modLevel: document.querySelector("#modLevel"),
  modNote: document.querySelector("#modNote"),
  yedek: { claude: document.querySelector("#yedekClaude"), gpt: document.querySelector("#yedekGpt"), gemini: document.querySelector("#yedekGemini") },
  capInput: document.querySelector("#capInput"),
  usageTable: document.querySelector("#usageTable"),
  usageEngines: document.querySelector("#usageEngines"),
  limitStrip: document.querySelector("#limitStrip"),
  usageTotals: document.querySelector("#usageTotals"),
  usageAcilis: document.querySelector("#usageAcilis"),
  notifyOn: document.querySelector("#notifyOn"),
  bildirimSerit: document.querySelector("#bildirimSerit"),
  bildirimSeritAc: document.querySelector("#bildirimSeritAc"),
  bildirimSeritSonra: document.querySelector("#bildirimSeritSonra"),
  bildirimDurum: document.querySelector("#bildirimDurum"),
  bildirimDenemeSonuc: document.querySelector("#bildirimDenemeSonuc"),
  bildirimAc: document.querySelector("#bildirimAc"),
  bildirimDene: document.querySelector("#bildirimDene"),
  modelNames: document.querySelector("#modelNames"),
  chatPanel: document.querySelector("#chatPanel"),
  sadeBar: document.querySelector("#sadeBar"),
  sadeNot: document.querySelector("#sadeNot"),
  sadeToggle: document.querySelector("#sadeToggle"),
  ustSekmeler: document.querySelector("#ustSekmeler"),
  ustSef: document.querySelector("#ustSef"),
  ustArka: document.querySelector("#ustArka"),
  ustArkaNot: document.querySelector("#ustArkaNot"),
  arkaSerit: document.querySelector("#arkaSerit"),
  tierLabel: document.querySelector("#tierLabel"),
  projectPanel: document.querySelector("#projectPanel"),
  flowList: document.querySelector("#flowList"),
  flowEmpty: document.querySelector("#flowEmpty"),
  flowLive: document.querySelector("#flowLive"),
  roomList: document.querySelector("#roomList"),
  roomListEmpty: document.querySelector("#roomListEmpty"),
  roomSearch: document.querySelector("#roomSearch"),
  convertTopic: document.querySelector("#convertTopic"),
  addChildRoom: document.querySelector("#addChildRoom"),
  topicTitle: document.querySelector("#topicTitle"),
  topicSearch: document.querySelector("#topicSearch"),
  sideUser: document.querySelector("#sideUser"),
  sideAvatar: document.querySelector("#sideAvatar"),
  sideVersion: document.querySelector("#sideVersion"),
  rightPanel: document.querySelector("#rightPanel"),
  rightToggle: document.querySelector("#rightToggle"),
  rightClose: document.querySelector("#rightClose"),
  rightBackdrop: document.querySelector("#rightBackdrop"),
  flowTab: document.querySelector("#flowTab"),
};

const actorNames = { fatih: "Fatih", gpt: "GPT", claude: "Claude", gemini: "Gemini", yerel: "Yerel", gemini_api: "Gemini API", groq: "Groq", deepseek: "DeepSeek" };
const actorInitials = { fatih: "F", gpt: "G", claude: "C", gemini: "Gm", yerel: "Y", gemini_api: "GA", groq: "Gq", deepseek: "DS" };
let lastMessagesSignature = "";
let running = false;
let pollTimer = null;

async function api(path, options = {}) {
  let response;
  try {
    response = await fetch(path, {
      headers: { "Content-Type": "application/json" },
      ...options,
    });
  } catch (error) {
    // Uygulama kapanmış ya da yeniden başlıyorsa tarayıcının ham "Failed to fetch" metni yerine sade cümle.
    const calm = Baslangic.agHatasi(error);
    throw calm ? new Error(DIL.t(calm)) : error;
  }
  let data;
  try {
    data = await response.json();
  } catch {
    throw new Error(DIL.t(Baslangic.sunucuHatasi(response.status, "")));
  }
  if (!response.ok) throw new Error(data.error || DIL.t(Baslangic.sunucuHatasi(response.status, "")));
  return data;
}

// ---- Sayfa hataları: Hata bildir raporuna girsin diye sunucuya kısa bir satır gider ----
let pageErrorsSent = 0;
function reportPageError(text) {
  if (pageErrorsSent >= 10 || !text) return; // bir açılışta en çok 10 satır
  pageErrorsSent += 1;
  fetch("/api/destek", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ islem: "js_hata", metin: String(text).slice(0, 300) }),
  }).catch(() => {});
}
window.addEventListener("error", (event) => {
  const where = event.filename ? ` (${event.filename.split("/").pop()}:${event.lineno})` : "";
  reportPageError(`${event.message || "Betik hatası"}${where}`);
});
window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason;
  reportPageError(`Yakalanmamış: ${(reason && reason.message) || reason}`);
});

function messageSignature(messages) {
  return JSON.stringify(messages.map((message) => [message.actor, message.label || "", message.text]));
}

let lastMessages = [];

// Uzun mesaj duvar gibi durmasın: ilk satırlar (modelden ilk cümlesi sonuç olması istenir) görünür,
// "Devamını göster" açar. Metin kısaltılmaz (temiz metne al, sesle oku ve kopyalama hepsini alır).
// Yapay zekâ cevabı 600 karakteri ya da 8 satırı aşınca, uygulamanın kendi yazdığı mesaj (araç sonucu, "Görev:",
// köprüden gelen görev, panel isteği) 280 karakteri aşınca katlanır. Kullanıcının kendi yazdığı katlanmaz. Kredi harcamaz.
const LONG_MESSAGE_CHARS = 600;
const LONG_SYSTEM_CHARS = 280;
const LONG_MESSAGE_LINES = 8;
const SYSTEM_POSTED = /^(?:@\S+\s+)?(?:Claude'dan görev:|\[Premiere paneli\])/;
const unfoldedMessages = new Set(); // açılan cevaplar, mesajlar yenilenince de açık kalsın

function shouldFold(message) {
  const text = message.text || "";
  let limit = LONG_MESSAGE_CHARS;
  if (message.actor === "fatih") {
    // etiketli (Araç sonucu, Görev: …) ya da köprü/panel metni uygulamadan gelir; öbürü kullanıcının kendi yazısı
    if (!message.label && !SYSTEM_POSTED.test(text)) return false;
    limit = LONG_SYSTEM_CHARS;
  }
  return text.length > limit || text.split("\n").length > LONG_MESSAGE_LINES;
}

function foldLongMessage(message, node) {
  if (!shouldFold(message)) return;
  const text = node.querySelector(".message-text");
  const key = `${message.actor}|${message.label || ""}|${message.text.length}|${message.text.slice(0, 40)}`;
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "fold-toggle";
  const show = () => {
    const open = unfoldedMessages.has(key);
    text.classList.toggle("katli", !open);
    toggle.textContent = open ? "Kısalt" : "Devamını göster";
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  toggle.addEventListener("click", () => {
    if (unfoldedMessages.has(key)) unfoldedMessages.delete(key);
    else unfoldedMessages.add(key);
    show();
  });
  show();
  text.after(toggle);
}

// ---- Sade sohbet: önde tek muhatap (Moderatör), ekibin yazdıkları arka odada ----
// Yalnız görünümdür: mesajlar sohbet dosyasında aynen durur, ek model çağrısı yoktur. Düğme tarayıcıda hatırlanır.
// Birine doğrudan sorduysan (Moderatör'süz tur) cevap önde kalır; rapor, görev ve araç sonuçları da önde kalır.
// Kod blokları (araç ve Resolve planı) "Teknik ayrıntı" arkasına, Moderatör'ün kip adları (seviye, çalışma şekli) görünümden çıkar.
const SADE_KEY = "dialab.sade";
let sadeSohbet = true;
try {
  sadeSohbet = window.localStorage.getItem(SADE_KEY) !== "kapali";
} catch {
  /* tarayıcı saklamaya izin vermiyor: sade açık kalır */
}
const arkaAcik = new Set(); // açılan arka odalar, mesajlar yenilenince de açık kalsın
const kodAcik = new Set(); // açılan "Teknik ayrıntı" kutuları

// Moderatörlü projenin alt odaları zaten arka odadır (görev orada yürür): orada ekip yazdığı gibi görünür.
function arkaOdaUygun() {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  return !(topic && topic.yapi && topicsState.aktif.oda !== topic.ana_oda);
}

function arkaOdaGizlensin() {
  return sadeSohbet && arkaOdaUygun();
}

const messageWho = (message) => message.label || actorNames[message.actor] || message.actor;

function buildMessageNode(message, secenek) {
  const node = ui.template.content.firstElementChild.cloneNode(true);
  node.classList.add(message.actor);
  if (message.label === MODERATOR_NAME || message.label === "Moderatör" || message.label === "Şef") node.classList.add("moderator");
  if (message.label && message.label.endsWith(" raporu")) node.classList.add("rapor");
  if (message.label && message.label.startsWith("Görev: ")) node.classList.add("gorev");
  node.querySelector(".avatar").textContent = message.label
    ? message.label.charAt(0).toLocaleUpperCase(DIL.kisa())
    : actorInitials[message.actor] || "?";
  node.querySelector("strong").textContent = message.label
    ? `${message.label} · ${actorNames[message.actor] || message.actor}`
    : actorNames[message.actor] || message.actor;
  node.querySelector(".message-meta span").textContent = "ortak geçmiş";
  if (message.actor !== "fatih") {
    const take = document.createElement("button");
    take.type = "button";
    take.className = "take-clean";
    take.textContent = "↳ Temiz metne al";
    take.addEventListener("click", () => takeIntoClean(message.text));
    const read = document.createElement("button");
    read.type = "button";
    read.className = "take-clean read-aloud";
    read.textContent = "🔊 Oku";
    read.addEventListener("click", () => toggleReadAloud(message.text, read));
    if (!window.speechSynthesis) read.hidden = true;
    node.querySelector(".message-meta").append(read, take);
    if (typeof messageExtraActions === "function") messageExtraActions(message, node.querySelector(".message-meta"));
  }
  // Sade görünümde kod blokları ve kip adları ayrılır; özgün metin (message.text) değişmez, kopyalama ve okuma onu alır.
  let shown = sadeSohbet ? ArkaOda.gorunen(message, { kod: !devTopicActive() }) : { metin: message.text, kodlar: [] };
  if (secenek && secenek.ust && message.actor === "fatih") {
    // Şef sekmesinden yazdığın mesajın başına sohbet dosyasında @Şef eklenir; burada görünmez (kopyalama ve okuma özgün metni alır)
    const acik = ArkaOda.ustMetin(message.text);
    if (acik.trim()) shown = { metin: acik, kodlar: [] };
  }
  node.querySelector(".message-text").textContent = shown.metin;
  foldLongMessage({ ...message, text: shown.metin }, node);
  if (shown.kodlar.length) node.querySelector(".bubble").append(buildTechnical(message, shown.kodlar));
  return node;
}

function buildTechnical(message, blocks) {
  const key = `${message.actor}|${message.label || ""}|${String(message.text).length}|${String(message.text).slice(0, 40)}`;
  const details = document.createElement("details");
  details.className = "kod-gizli";
  details.open = kodAcik.has(key);
  const summary = document.createElement("summary");
  summary.textContent = "Teknik ayrıntı";
  const code = document.createElement("pre");
  code.setAttribute("data-dil", "yok");
  code.textContent = blocks.map((block) => block.icerik).join("\n\n");
  details.addEventListener("toggle", () => {
    if (details.open) kodAcik.add(key);
    else kodAcik.delete(key);
  });
  details.append(summary, code);
  return details;
}

// Bir turdaki ekip mesajları tek kutuda: kim konuştu, kaç mesaj, son söz; "Arka odayı aç" hepsini gösterir.
function buildArkaOda(group) {
  const key = group.anahtar;
  const box = document.createElement("section");
  box.className = "arka-oda";
  const head = document.createElement("button");
  head.type = "button";
  head.className = "arka-baslik";
  const title = document.createElement("span");
  title.className = "arka-ad";
  title.textContent = "Ekip arka odada çalıştı";
  const who = document.createElement("span");
  who.className = "arka-kisi";
  who.setAttribute("data-dil", "yok");
  who.textContent = group.adlar.join(", ");
  const count = document.createElement("span");
  count.className = "arka-sayi";
  count.textContent = group.mesajlar.length === 1 ? "1 mesaj" : `${group.mesajlar.length} mesaj`;
  const action = document.createElement("span");
  action.className = "arka-eylem";
  head.append(title, who, count, action);
  const last = group.mesajlar[group.mesajlar.length - 1].mesaj;
  const preview = document.createElement("p");
  preview.className = "arka-son";
  preview.setAttribute("data-dil", "yok");
  const lastText = shortText(ArkaOda.gorunen(last, { kod: !devTopicActive() }).metin, 220); // kod ve kip adları önizlemede de görünmez
  preview.textContent = lastText ? `${messageWho(last)}: ${lastText}` : messageWho(last);
  const body = document.createElement("div");
  body.className = "arka-icerik";
  for (const entry of group.mesajlar) body.append(buildMessageNode(entry.mesaj));
  const show = () => {
    const open = arkaAcik.has(key);
    body.hidden = !open;
    preview.hidden = open;
    action.textContent = open ? "Kapat" : "Arka odayı aç";
    head.setAttribute("aria-expanded", open ? "true" : "false");
  };
  head.addEventListener("click", () => {
    if (arkaAcik.has(key)) arkaAcik.delete(key);
    else arkaAcik.add(key);
    show();
  });
  show();
  box.append(head, preview, body);
  return box;
}

// ---- Üst sohbet (0.98.0): moderatörlü odanın ana odasında "Şef" ve "Arka plan" sekmeleri ----
// Şef sekmesinde yalnız sen ve Şef konuşursunuz: yazdığın @Şef yazmış gibi gider (1 çağrı, odanın ekibi çalışmaz), Şef gerekirse işi
// arka plana verir. Moderatör, ekip ve köprüden gelen işler Arka plan sekmesinde yürür; orada yazarsan her şey eskisi gibi olur.
// Yalnız görünüm ve yönlendirmedir: sohbet dosyası değişmez. Seçim tarayıcıda hatırlanır; sekme değiştirmek kredi harcamaz.
const UST_KEY = "dialab.ustSekme";
const ARKA_GORULEN_KEY = "dialab.arkaGorulen";
const ARKA_GORULEN_EN_COK = 60;
const MODERATOR_YER_TUTUCU = "Moderatöre yaz: ne yapmak istiyorsun? (@ad ile birine doğrudan sorabilirsin)";
const UST_YER_TUTUCU = "Şef'e yaz: ne yapmak istiyorsun? Şef gerekirse işi arka plana verir…";
let ustSekme = "sef";
try {
  if (window.localStorage.getItem(UST_KEY) === "arka") ustSekme = "arka";
} catch {
  /* tarayıcı saklamaya izin vermiyor: Şef sekmesi açılır */
}
let arkaPlan = null; // son /api/arka-plan yanıtı (şerit için)
let arkaPlanZaman = 0;

// Adı "Şef" olan bir üyesi olan odada çağrı o üyeye gider (sunucudaki kural): katman o odada yoktur.
function sefAdliUyeVar() {
  return Boolean(kadroState && Array.isArray(kadroState.uyeler) && kadroState.uyeler.some((member) => member.token === "sef"));
}

// Alt odalar zaten arka odadır, Şef'in kendi odası ve klasik projeler eskisi gibi kalır.
function ustSohbetUygun() {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  return Boolean(topic && topic.yapi === "moderatorlu" && topicsState.aktif.oda === topic.ana_oda && !isFrontActive() && !sefAdliUyeVar());
}

function ustAktif() {
  return ustSekme === "sef" && ustSohbetUygun();
}

function arkaGorulenOku() {
  try {
    const kayit = JSON.parse(window.localStorage.getItem(ARKA_GORULEN_KEY) || "{}");
    return kayit && typeof kayit === "object" && !Array.isArray(kayit) ? kayit : {};
  } catch {
    return {};
  }
}

// Arka plan sekmesine en son baktığından beri yazılan mesaj sayısı. İlk görüşte ve sekme açıkken mevcut sayı "görülmüş" sayılır.
function arkaYeni(sayi) {
  const anahtar = `${topicsState.aktif.konu}/${topicsState.aktif.oda}`;
  const kayit = arkaGorulenOku();
  const gorulen = typeof kayit[anahtar] === "number" ? kayit[anahtar] : null;
  const gorulduSay = ustSekme === "arka" || gorulen === null || gorulen > sayi;
  if (gorulduSay && gorulen !== sayi) {
    delete kayit[anahtar];
    kayit[anahtar] = sayi;
    for (const eski of Object.keys(kayit).slice(0, Math.max(0, Object.keys(kayit).length - ARKA_GORULEN_EN_COK))) delete kayit[eski];
    try {
      window.localStorage.setItem(ARKA_GORULEN_KEY, JSON.stringify(kayit));
    } catch {
      /* saklanamazsa "yeni" sayısı bu açılışta eksik kalır */
    }
  }
  return gorulduSay ? 0 : sayi - gorulen;
}

function ustOge(etiket, sinif, metin, cevirme) {
  const oge = document.createElement(etiket);
  if (sinif) oge.className = sinif;
  if (cevirme) oge.setAttribute("data-dil", "yok"); // ad, iş başlığı ve sayı model ya da köprü verisidir: çevrilmez
  oge.textContent = metin;
  return oge;
}

// "Arka planda şimdi" şeridi: kodla derlenir, model çağırmaz. Yalnız var olan sayaçlar; puan, yüzde ve sıralama yok.
function renderArkaSerit() {
  const goster = ustAktif();
  ui.arkaSerit.hidden = !goster;
  if (!goster) return;
  const durum = arkaPlan || {};
  const ogeler = [ustOge("b", "arka-serit-ad", "Arka planda şimdi")];
  if (arkaPlan) {
    const satir = ustOge("span", "arka-serit-oge", "");
    const nokta = ustOge("i", `arka-nokta${durum.calisiyor ? " canli" : ""}`, "");
    nokta.setAttribute("aria-hidden", "true");
    satir.append(nokta);
    if (durum.calisiyor && durum.onay) {
      satir.append(ustOge("span", "", "Senden onay bekliyor"));
    } else if (durum.calisiyor && Array.isArray(durum.kisiler) && durum.kisiler.length) {
      satir.append(ustOge("span", "", durum.kisiler.join(", "), true), " ", ustOge("span", "", "yazıyor"));
    } else if (durum.calisiyor) {
      satir.append(ustOge("span", "", "Bir iş sürüyor"));
    } else if (durum.baska) {
      satir.append(ustOge("span", "", "Başka projede iş sürüyor"));
    } else {
      satir.append(ustOge("span", "", "Şu an arka planda iş yok."));
    }
    ogeler.push(satir);
  }
  const gelen = lastMessages.filter((message) => ArkaOda.kopruMu(message)).length;
  if (gelen > 0) ogeler.push(ustOge("span", "arka-serit-oge", `Bu sohbette Claude'dan ${gelen} iş geldi`));
  if (arkaPlan && durum.sana_kalan > 0) ogeler.push(ustOge("span", "arka-serit-oge dikkat", `Sana kalan: ${durum.sana_kalan} onay`));
  if (arkaPlan && typeof durum.cagri === "number") ogeler.push(ustOge("span", "arka-serit-oge", `Bugün ${durum.cagri} çağrı`));
  ui.arkaSerit.replaceChildren(...ogeler);
}

async function refreshArkaPlan() {
  if (!ustAktif()) return;
  try {
    arkaPlan = await api("/api/arka-plan");
  } catch {
    return; // şerit eski kalır; sohbet etkilenmez
  }
  renderArkaSerit();
}

// Durum döngüsünden çağrılır: yalnız Şef sekmesi açıkken ve sayfa görünürken, iş sürerken 2 sn'de bir, değilse 5 sn'de bir sorar.
function arkaPlanTik() {
  if (document.hidden || !ustAktif()) return;
  if (Date.now() - arkaPlanZaman < (running ? 2000 : 5000)) return;
  arkaPlanZaman = Date.now();
  refreshArkaPlan();
}

function renderUstSekmeler(parcalar) {
  const uygun = ustSohbetUygun();
  ui.ustSekmeler.hidden = !uygun;
  if (uygun) ui.input.placeholder = ustSekme === "sef" ? UST_YER_TUTUCU : MODERATOR_YER_TUTUCU;
  if (!uygun) {
    ui.arkaSerit.hidden = true;
    return;
  }
  for (const [dugme, ad] of [[ui.ustSef, "sef"], [ui.ustArka, "arka"]]) {
    dugme.classList.toggle("active", ustSekme === ad);
    dugme.setAttribute("aria-selected", ustSekme === ad ? "true" : "false");
  }
  const yeni = arkaYeni(parcalar.arka.length);
  ui.ustArkaNot.textContent = yeni > 0 ? `ekip · gelen işler · ${yeni} yeni` : "ekip · gelen işler";
  renderArkaSerit();
}

function ustSekmeSec(sekme) {
  if ((sekme !== "sef" && sekme !== "arka") || sekme === ustSekme) return;
  ustSekme = sekme;
  taslakSekme();
  try {
    window.localStorage.setItem(UST_KEY, sekme);
  } catch {
    /* tarayıcı saklamaya izin vermiyor: bu açılışta geçerli kalır */
  }
  lastMessagesSignature = "";
  renderMessages(lastMessages);
  refreshCost();
  if (sekme === "sef") {
    arkaPlanZaman = Date.now();
    refreshArkaPlan();
  }
  ui.input.focus();
}

ui.ustSef.addEventListener("click", () => ustSekmeSec("sef"));
ui.ustArka.addEventListener("click", () => ustSekmeSec("arka"));

// Şef sekmesinde tek satırlık özetler: gelen bir iş (ve arkasından arka planda yazılanlar) ya da Şef konuşmaları arasında arka planda
// yazılanlar. Hiçbir mesaj gizlenmez: "Arka plan sekmesini aç" hepsini gösterir. Metinler textContent ile yazılır.
function buildUstSatir(item) {
  const kutu = document.createElement("section");
  kutu.className = `ust-satir ${item.tur}`;
  const ust = document.createElement("div");
  ust.className = "ust-satir-ust";
  if (item.tur === "kopru") {
    ust.append(
      ustOge("span", "ust-ok", "↳"),
      ustOge("span", "ust-ad", "Claude'dan iş geldi:"),
      ustOge("span", "ust-baslik", item.baslik, true),
    );
    if (item.say > 0) ust.append(ustOge("span", "ust-sayi", `${item.say} mesaj arka planda`));
  } else {
    ust.append(
      ustOge("span", "ust-ad", "Arka planda"),
      ustOge("span", "ust-baslik", item.adlar.join(", "), true),
      ustOge("span", "ust-sayi", item.say === 1 ? "1 mesaj" : `${item.say} mesaj`),
    );
  }
  const eylem = ustOge("button", "ust-eylem", "Arka plan sekmesini aç");
  eylem.type = "button";
  eylem.addEventListener("click", () => ustSekmeSec("arka"));
  ust.append(eylem);
  kutu.append(ust);
  if (item.tur === "arka") {
    const son = item.mesajlar[item.mesajlar.length - 1].mesaj;
    const metin = shortText(ArkaOda.gorunen(son, { kod: !devTopicActive() }).metin, 220); // kod ve kip adları önizlemede de görünmez
    const onizleme = ustOge("p", "ust-onizleme", metin ? `${messageWho(son)}: ${metin}` : messageWho(son), true);
    kutu.append(onizleme);
  }
  return kutu;
}

function renderSadeBar(messages) {
  const team = arkaOdaUygun() && !ustSohbetUygun(); // katmanlı odada ekip zaten Arka plan sekmesindedir

  const can = ArkaOda.farkVar(messages, { ekip: team, kod: !devTopicActive() });
  ui.sadeBar.hidden = !can;
  if (!can) return;
  const hidden = team ? ArkaOda.gizlenen(messages) : 0;
  ui.sadeNot.textContent = sadeSohbet && hidden ? (hidden === 1 ? "1 mesaj arka odada" : `${hidden} mesaj arka odada`) : "";
  ui.sadeToggle.textContent = sadeSohbet ? "Hepsini göster" : "Sade göster";
}

ui.sadeToggle.addEventListener("click", () => {
  sadeSohbet = !sadeSohbet;
  try {
    window.localStorage.setItem(SADE_KEY, sadeSohbet ? "acik" : "kapali");
  } catch {
    /* tarayıcı saklamaya izin vermiyor: bu açılışta geçerli kalır */
  }
  renderMessages(lastMessages);
});

function renderMessages(messages) {
  lastMessages = messages;
  currentMessages = messages;
  renderBaslangic();
  const katman = ustSohbetUygun();
  const hide = katman ? false : arkaOdaGizlensin();
  const signature =
    messageSignature(messages) +
    (devTopicActive() ? "|gelistirme" : "") +
    (hide ? "|arka" : "") +
    (sadeSohbet ? "|sade" : "") +
    (katman ? `|katman:${ustSekme}` : "");
  if (signature === lastMessagesSignature) return;
  lastMessagesSignature = signature;
  ui.messages.replaceChildren();
  ui.emptyState.hidden = messages.length > 0;
  ui.messages.classList.toggle("sade", katman ? ustSekme === "sef" : hide);
  renderSadeBar(messages);

  if (katman) {
    const parcalar = ArkaOda.katmanla(messages, { ad: messageWho });
    renderUstSekmeler(parcalar);
    if (ustSekme === "sef") {
      for (const item of parcalar.ust) {
        ui.messages.append(item.tur === "mesaj" ? buildMessageNode(item.mesaj, { ust: true }) : buildUstSatir(item));
      }
    } else {
      for (const entry of parcalar.arka) ui.messages.append(buildMessageNode(entry.mesaj));
    }
  } else {
    renderUstSekmeler({ arka: [] });
    for (const item of ArkaOda.grupla(messages, { gizle: hide, ad: messageWho })) {
      ui.messages.append(item.tur === "arka" ? buildArkaOda(item) : buildMessageNode(item.mesaj));
    }
  }
  renderMeet();
  requestAnimationFrame(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }));
  voiceOnMessages();
}

// ---- Çağrı sınırı aşılınca onay ----
let lastApproval = "";
let approvalId = ""; // ekranda görünen onayın kimliği: cevap yalnız bu onaya gider (eski sayfa yeni onayı veremez)

function renderApproval(status) {
  const ask = status.phase === "onay" && status.onay ? status.onay : null;
  ui.approvalBox.hidden = !ask;
  if (!ask) {
    lastApproval = "";
    approvalId = "";
    return;
  }
  const signature = JSON.stringify(ask);
  if (signature === lastApproval) return;
  lastApproval = signature;
  approvalId = ask.id || "";
  for (const button of [ui.approveAll, ui.approveTrim, ui.approveNo]) button.disabled = false;
  ui.approveNo.textContent = "Vazgeç";
  if (ask.tur === "alt") {
    ui.approvalText.textContent = `Moderatör ${ask.oda} odasına görev vermek istiyor: en çok ${ask.en_cok} çağrı daha. Bu mesajda şimdiye kadar ${ask.harcanan} çağrı yapıldı, sınırın ${ask.sinir}.`;
    ui.approveAll.textContent = `Görevi ver · en çok ${ask.en_cok} çağrı`;
    ui.approveNo.textContent = "Verme";
    ui.approveTrim.hidden = true;
    return;
  }
  if (ask.tur === "ok") {
    ui.approvalText.textContent = `${ask.oda ? `${ask.oda}: ` : ""}${ask.kaynak} bitti. Haritada bu oktan geçmeden önce sorulsun dedin: ${ask.kisi} çalışsın mı? 1 çağrı.`;
    ui.approveAll.textContent = `Devam et · ${ask.kisi}`;
    ui.approveNo.textContent = "Bu adımı atla";
    ui.approveTrim.hidden = true;
    return;
  }
  if (ask.tur === "gecis") {
    ui.approvalText.textContent = `${ask.kaynak} odası bitti. Sonucu ${ask.oda} odasına geçireyim mi? O odanın moderatörü ve ekibi çalışır.`;
    ui.approveAll.textContent = `Geçir: ${ask.oda} →`;
    ui.approveNo.textContent = "Şimdi değil";
    ui.approveTrim.hidden = true;
    return;
  }
  const rounds = ask.tur > 1 ? ` (${ask.tur} tur)` : "";
  let text = `${ask.oda ? `${ask.oda}: ` : ""}Bu mesaj ${ask.toplam} çağrı istiyor, sınırın ${ask.sinir}.`;
  if (ask.yonetici) text += " Biri yöneticinin.";
  text += ` Konuşacaklar: ${ask.kisiler.join(", ")}${rounds}.`;
  const short = ask.kisa || [];
  if (short.length) {
    const shortTotal = short.length + (ask.yonetici ? 1 : 0);
    text += ` Sınıra indirirsem tek tur, ${shortTotal} çağrı: ${short.join(", ")}.`;
  }
  ui.approvalText.textContent = text;
  ui.approveAll.textContent = `Hepsi konuşsun · ${ask.toplam} çağrı`;
  ui.approveTrim.hidden = !short.length;
}

async function answerApproval(karar) {
  for (const button of [ui.approveAll, ui.approveTrim, ui.approveNo]) button.disabled = true;
  try {
    await api("/api/onay", { method: "POST", body: JSON.stringify({ karar, id: approvalId }) });
  } catch (error) {
    ui.statusText.textContent = error.message;
  }
  await refreshStatus();
}

ui.approveAll.addEventListener("click", () => answerApproval("evet"));
ui.approveTrim.addEventListener("click", () => answerApproval("kis"));
ui.approveNo.addEventListener("click", () => answerApproval("hayir"));

const OTHER_JOBS = ["kadro-oneri", "ekip-oneri", "guncelleme", "belge-yukleme"];
let lastStatus = null;
let dropNote = null; // bırakma sonucu: durum yoklaması her saniye "Hazır." yazar, not birkaç saniye görünür kalsın

function renderStatus(status) {
  running = Boolean(status.running);
  lastStatus = status;
  const otherJob = running && OTHER_JOBS.includes(status.job_id);
  renderApproval(status);
  const elsewhere = running && status.yer && status.yer.oda && status.yer.oda !== topicsState.aktif.oda && !otherJob;
  ui.statusText.textContent = (elsewhere ? `${status.yer.ad} odasında: ` : "") + (status.notice || "Hazır.");
  if (running && status.phase !== "onay" && typeof status.gecen === "number") {
    // Uzun işte "takıldı mı" sorusu olmasın: geçen süre ve (30 sn'den sonra) kısa bir not.
    ui.statusText.textContent += ` · ${Baslangic.sure(status.gecen, DIL.t)}`;
    const level = Baslangic.uzunNot(status.gecen);
    if (level === 1) ui.statusText.textContent += ` · ${DIL.t("Takılmadı, yanıt yazılıyor; bu iş biraz sürebilir.")}`;
    if (level === 2) {
      ui.statusText.textContent += ` · ${DIL.t("Hâlâ çalışıyor. Büyük işler birkaç dakika sürer; bir yapay zekâ 10 dakikada yanıt vermezse kendiliğinden durur. Beklemek istemezsen Durdur'a bas.")}`;
    }
  }
  if (Array.isArray(status.errors) && status.errors.length) {
    ui.statusText.textContent += ` Son hata: ${status.errors.at(-1)}`;
  }
  if (Array.isArray(status.notlar) && status.notlar.length) {
    ui.statusText.textContent += ` Not: ${status.notlar.at(-1)}`;
  }
  const held = Boolean(dropNote && !running && Date.now() < dropNote.until);
  if (held) ui.statusText.textContent = dropNote.text;
  ui.statusDot.classList.toggle("running", running);
  ui.statusDot.classList.toggle("error", (!running && ["failed"].includes(status.phase)) || (held && dropNote.error));
  ui.stop.hidden = !running || otherJob;
  // Toplantı sürerken söz alınır: mesaj hemen odaya düşer, sıradakiler duyar (ya da sıraya girer).
  ui.send.disabled = otherJob;
  ui.input.disabled = otherJob;
  ui.send.firstElementChild.textContent = running && !otherJob ? "Söz al" : "Gönder";
  ui.docAttach.disabled = running;
  for (const button of ui.docChips.querySelectorAll(".doc-remove")) button.disabled = running;
  document.querySelector("#bringAttach").disabled = running;
  document.body.classList.toggle("is-running", running);
  renderUpdateLock();
  ui.dictButton.disabled = otherJob;
  voiceButton.disabled = otherJob && !voice.on;
  if (topicsState.konular.length) renderRoomList();
  renderMeet();
}

// ---- Çağrı sayacı (kredi kontrolü) ----
let lastEstimate = null;
let callsSoFar = 0;
let callsDetail = { hata: 0, yedek: 0 };
let costTimer = null;

// Gerçek: bu açılışta yapılan çağrılar (hatalı ve yedeğe giden ek denemeler ayrıca yazılır). Tahmin: bu mesajın en çok kaç çağrı yapacağı.
function realCallsText() {
  let text = ` · gerçek: bu açılışta ${callsSoFar} çağrı yapıldı`;
  if (callsDetail.hata) text += ` · ${callsDetail.hata} hatalı`;
  if (callsDetail.yedek) text += ` · ${callsDetail.yedek} yedeğe gitti`;
  return text;
}

function renderProjectCost(label) {
  const project = lastEstimate.proje;
  let text;
  if (!project.moderator) {
    text = `${label}: ${lastEstimate.ozet} · ${lastEstimate.toplam} çağrı (moderatör çalışmaz)`;
  } else {
    text = `${label}: moderatör 1 çağrı`;
    if (project.ekip_en_cok) text += ` · ekip konuşursa en çok ${project.ekip_en_cok}`;
    if (project.alt.length) {
      const most = project.alt.reduce((sum, room) => sum + room.en_cok, 0);
      text += ` · alt odalara görev verirse en çok ${most} daha (${project.alt.map((r) => `${r.ad} ${r.en_cok}`).join(", ")})`;
    }
  }
  if (lastEstimate.sinir) text += ` · sınırın ${lastEstimate.sinir}: bütün zincir için, aşılacaksa önce sorulur`;
  text += realCallsText();
  ui.costLine.textContent = text;
  ui.costLine.classList.toggle("high", false);
  ui.costLine.title = "Moderatör kimin konuşacağını ve hangi alt odaya görev vereceğini seçer. @ad ile birini doğrudan çağırırsan moderatör çalışmaz.";
}

function renderCost() {
  if (!lastEstimate) return;
  if (lastEstimate.kapi && lastEstimate.ust && lastEstimate.motor) {
    // Üst sohbetin Şef sekmesi: Şef 1 çağrı; iş verirse ekibin harcayacağı en çok kadar ek çağrı
    const ekip = lastEstimate.ekip_en_cok ? ` · iş verirse ekip en çok ${lastEstimate.ekip_en_cok} çağrı daha` : "";
    ui.costLine.textContent = `Şef: 1 çağrı${ekip} · Arka plan sekmesinden yazarsan eskisi gibi (Moderatör + ekip)${realCallsText()}`;
    ui.costLine.classList.toggle("high", false);
    ui.costLine.title = "Şef sekmesinden yazdığın mesajı yalnız Şef yanıtlar. İş gerekirse Şef arka plana görev verir; bunun için ekip ek çağrı harcar (kartta ya da Şef'in kendiliğinden başlatma ayarında yazar).";
    return;
  }
  if (lastEstimate.santral) {
    // Santral odası: söz model çağırmadan telsize gider
    ui.costLine.textContent = "Santral: 0 çağrı · sözün model çağırmadan telsize gider";
    ui.costLine.classList.toggle("high", false);
    ui.costLine.title = "Alıcıyı başa söyle (örnek: kamera, ışığı kontrol et). Söylemezsen rol kartlarına bakılır.";
    return;
  }
  if (lastEstimate.kapi) {
    ui.costLine.textContent = lastEstimate.motor
      ? lastEstimate.oto
        ? `Şef: 1 çağrı · gerekince ekipleri kendisi başlatır${realCallsText()}`
        : `Şef: 1 çağrı · ekiplere iş vermeden önce sorar${realCallsText()}`
      : "Bağlı yapay zekâ yok: Şef yalnız yol gösterir (ücretsiz).";
    ui.costLine.classList.toggle("high", false);
    ui.costLine.title = "";
    return;
  }
  const label = ui.input.value.trim() ? "Bu mesaj (tahmin)" : "Normal mesaj (tahmin)";
  if (lastEstimate.proje) {
    renderProjectCost(label);
    return;
  }
  const moderated = Boolean(lastEstimate.yonetici && lastEstimate.yonetici.acik);
  const most = moderated ? 1 + lastEstimate.yonetici.en_cok : lastEstimate.toplam;
  let text;
  if (moderated) {
    text = `${label}: yönetici kimin konuşacağını seçecek · 1 + en çok ${lastEstimate.yonetici.en_cok} çağrı`;
  } else {
    text = lastEstimate.toplam
      ? `${label}: ${lastEstimate.ozet} · ${lastEstimate.toplam} çağrı`
      : `${label}: ${lastEstimate.ozet}`;
  }
  if (lastEstimate.kapali.length) text += ` · ${lastEstimate.kapali.join(", ")} kapalı`;
  if (!moderated && lastEstimate.bekleyen && lastEstimate.bekleyen.length) {
    text += ` · konusu geçince konuşacak: ${lastEstimate.bekleyen.join(", ")}`;
  }
  if (lastEstimate.sinir_asilir) text += ` · sınırın ${lastEstimate.sinir}: başlamadan önce sorulacak`;
  else if (moderated && lastEstimate.sinir && most > lastEstimate.sinir) {
    text += ` · sınırın ${lastEstimate.sinir}: aşılırsa önce sorulacak`;
  }
  const modeNames = { sirayla: "sırayla", bagimsiz: "önce bağımsız", devir: "adım adım devir" };
  if (lastEstimate.calisma_oto) {
    text += moderated
      ? " · çalışma şeklini yönetici seçecek"
      : ` · ${modeNames[lastEstimate.calisma] || lastEstimate.calisma} (otomatik)`;
  } else if (lastEstimate.calisma !== "sirayla") {
    text += ` · ${modeNames[lastEstimate.calisma] || lastEstimate.calisma}`;
  }
  if (lastEstimate.kartlar && lastEstimate.kartlar.length) text += ` · kartlar: ${lastEstimate.kartlar.join(", ")}`;
  const knowledge = lastEstimate.bilgi;
  if (knowledge && lastEstimate.toplam && (knowledge.mod === "kartlar" || knowledge.mod === "cekirdek")) {
    text += knowledge.kartlar.length ? ` · uzman bilgisi: ${knowledge.kartlar.join(", ")}` : " · uzman bilgisi: çekirdek ilkeler";
  }
  text += realCallsText();
  ui.costLine.textContent = text;
  const high = most >= 5 || Boolean(lastEstimate.sinir_asilir);
  ui.costLine.classList.toggle("high", high);
  ui.costLine.title = high
    ? "Çok çağrı = kredi hızlı biter. Oda ayarları'ndan tur sayısını düşürebilir, yönetici ya da çağrı sınırı açabilirsin."
    : "";
}

async function refreshCost() {
  try {
    lastEstimate = await api("/api/tahmin", { method: "POST", body: JSON.stringify(ustAktif() ? { message: ui.input.value, ust: true } : { message: ui.input.value }) });
    callsSoFar = lastEstimate.oturum;
    callsDetail = lastEstimate.oturum_ayrinti || callsDetail;
    renderCost();
  } catch {
    /* tahmin gösterilemezse sessizce geç */
  }
}

function scheduleCost() {
  clearTimeout(costTimer);
  costTimer = setTimeout(refreshCost, 350);
}

// ---- Dikte (konuşarak yaz) ve sesli okuma: tarayıcının kendi konuşma özelliği, kredi harcamaz ----
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
let recog = null;
let dictating = false;
let dictBase = "";
let dictFinal = "";
let dictAnahtar = ""; // dikte hangi odanın taslağında başladı (oda değişirse sonuç oraya yazılır, yeni kutuya girmez)
let dictFailed = false;

const lettersNot = "(?<![\\p{L}\\p{N}])";
const lettersEnd = "(?![\\p{L}\\p{N}])";
const DICT_COMMANDS = [
  ["soru işareti", "?"],
  ["ünlem işareti", "!"],
  ["ünlem", "!"],
  ["yeni paragraf", "\n\n"],
  ["yeni satır", "\n"],
  ["virgül", ","],
  ["nokta", "."],
].map(([word, mark]) => [new RegExp(`${lettersNot}${word}${lettersEnd}`, "giu"), mark]);

function applyDictCommands(text) {
  let out = text;
  for (const [pattern, mark] of DICT_COMMANDS) out = out.replace(pattern, mark);
  return out.replace(/\s+([.,!?])/g, "$1").replace(/[ \t]*\n[ \t]*/g, "\n");
}

function dictSay(text) {
  ui.dictStatus.textContent = text;
}

function renderDictation(interim = "") {
  const text = dictBase + dictFinal + interim;
  if (!taslak.sonuc(dictAnahtar, taslakAnahtar(), text)) {
    taslak.kalici(); // oda değişti: metin başladığı odanın taslağına yazıldı, yeni odanın kutusuna girmedi
    return;
  }
  ui.input.value = text;
  resizeInput();
  scheduleCost();
}

function stopDictation(message = "") {
  dictating = false;
  if (recog) {
    try {
      recog.stop();
    } catch {
      /* zaten durmuş */
    }
  }
  ui.dictButton.classList.remove("listening");
  ui.dictButton.setAttribute("aria-label", "Dikte: konuşarak yaz");
  dictSay(message);
}

function startDictation() {
  recog = new SpeechRec();
  recog.lang = DIL.tag();
  recog.continuous = true;
  recog.interimResults = true;
  dictBase = ui.input.value && !/\s$/.test(ui.input.value) ? `${ui.input.value} ` : ui.input.value;
  dictFinal = "";
  dictAnahtar = taslakAnahtar();
  dictFailed = false;
  recog.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const piece = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        const clean = applyDictCommands(piece.trim());
        if (/^[.,!?]/.test(clean)) dictFinal = dictFinal.replace(/\s+$/, "") + clean + " ";
        else if (/^\n/.test(clean)) dictFinal = dictFinal.replace(/[ \t]+$/, "") + clean;
        else if (clean) dictFinal += clean + " ";
      } else {
        interim += piece;
      }
    }
    renderDictation(interim);
  };
  recog.onerror = (event) => {
    if (event.error === "no-speech" || event.error === "aborted") return;
    dictFailed = true;
    const reasons = {
      "not-allowed": "Mikrofon izni verilmedi. Tarayıcıda bu sayfa için mikrofona izin ver.",
      "service-not-allowed": "Mikrofon izni verilmedi. Tarayıcıda bu sayfa için mikrofona izin ver.",
      network: "Konuşma tanıma servisine ulaşılamadı (internet var mı?).",
      "audio-capture": "Mikrofon bulunamadı.",
    };
    stopDictation(reasons[event.error] || `Dikte durdu (${event.error}).`);
  };
  recog.onend = () => {
    // Tarayıcı sessizlikte kendiliğinden bitirir: kullanıcı durdurmadıysa sürdür.
    if (dictating && !dictFailed) {
      try {
        recog.start();
      } catch {
        stopDictation();
      }
    }
  };
  try {
    recog.start();
  } catch (error) {
    dictSay(`Dikte başlamadı: ${error.message}`);
    return;
  }
  dictating = true;
  ui.dictButton.classList.add("listening");
  ui.dictButton.setAttribute("aria-label", "Dikteyi durdur");
  dictSay("Dinliyorum… (durdurmak için mikrofona yeniden bas)");
}

if (!SpeechRec) {
  // Opera gibi tarayıcılarda ses tanıma yok: düğme ölü kalmasın, Mac'in kendi diktesini göstersin.
  ui.dictButton.title = "Bu tarayıcıda ses tanıma yok: Mac diktesiyle yaz (🌐 / Fn iki kez).";
  ui.dictButton.addEventListener("click", () => {
    ui.input.focus();
    dictSay("Bu tarayıcıda (Opera gibi) ses tanıma yok. Mac'in diktesini kullan: imleç kutudayken 🌐 (Fn) tuşuna iki kez bas ve konuş. Kredi harcamaz.");
  });
} else {
  ui.dictButton.addEventListener("click", () => {
    if (voice.on) voiceStop("Sesli konuşma kapandı.");
    if (dictating) stopDictation("Dikte durdu.");
    else if (!running) startDictation();
  });
  // Dikte sırasında elle yazılırsa, konuşma yazılanın arkasına eklenir.
  ui.input.addEventListener("input", () => {
    if (dictating) {
      dictBase = ui.input.value && !/\s$/.test(ui.input.value) ? `${ui.input.value} ` : ui.input.value;
      dictFinal = "";
    }
  });
}

let readButton = null;

function stopReading() {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
  if (readButton) readButton.textContent = "🔊 Oku";
  readButton = null;
}

function toggleReadAloud(text, button) {
  const wasThis = readButton === button;
  stopReading();
  if (wasThis || !window.speechSynthesis) return;
  readButton = button;
  button.textContent = "⏹ Durdur";
  const sentences = text.replace(/\s+/g, " ").match(/[^.!?…]+[.!?…]*\s*/g) || [text];
  const chunks = [];
  for (const sentence of sentences) {
    const last = chunks.length - 1;
    if (last >= 0 && chunks[last].length + sentence.length < 200) chunks[last] += sentence;
    else chunks.push(sentence);
  }
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith(DIL.kisa()));
  chunks.forEach((chunk, index) => {
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = DIL.tag();
    if (voice) utterance.voice = voice;
    if (index === chunks.length - 1) {
      utterance.onend = () => {
        if (readButton === button) stopReading();
      };
    }
    utterance.onerror = () => {
      if (readButton === button) stopReading();
    };
    window.speechSynthesis.speak(utterance);
  });
}

// ---- Sesli konuşma: önce "Kimle konuşmak istersin?", sonra konuşursun, susunca gönderir, yanıtı okur, yine dinler ----
// Tanıma tarayıcının kendi özelliğidir (Chrome, Safari, Edge). Opera gibi tarayıcılarda yoktur: o zaman Mac'in
// kendi diktesi (🌐 / Fn iki kez) yazı kutusuna yazar, uygulama susunca gönderir. Okuma tarayıcının sesiyle.
// Tanıma ve okuma kredi harcamaz; bir yapay zekâyla konuşmak her seferinde 1 çağrıdır.
const VOICE_PAUSE_MS = 1800;
const VOICE_PAUSE_MAC_MS = 2400;
const VOICE_KEY = "sesliKim";
const VOICE_MODELS = ["claude", "gpt", "gemini"];
// Sesli toplantıda söz düzeni (kimler konuşur). Kimlikler sunucudaki konular.SESLI_DUZEN ile aynıdır.
const VOICE_DUZEN_KEY = "sesliDuzen";
const VOICE_DUZENLER = [
  { id: "moderator", label: "Yalnız Moderatör", note: "Moderatör konuşur; ekip yalnız adı geçince. 1 çağrı." },
  { id: "soz", label: "Moderatör söz verir", note: "Moderatör yanıtlar, gerekirse en çok 2 kişiye söz verir. 1-3 çağrı." },
  { id: "herkes", label: "Herkes kısa", note: "Odadaki herkes sırayla kısa konuşur. Çağrı: kişi sayısı + 1." },
];
const MAC_DICTATION = "🌐 (Fn) tuşuna iki kez bas";
const voice = {
  on: false, state: "kapali", engine: SpeechRec ? "tarayici" : "mac", kim: "claude",
  rec: null, timer: null, sentAt: 0, sentCount: 0, spoken: new Set(), queue: 0,
  utterances: [], watchdog: null, idle: 0, quickEnds: 0, note: "", localFails: 0,
  duzen: "soz", sendDuzen: null, heard: false,
};
try {
  voice.kim = window.localStorage.getItem(VOICE_KEY) || "claude";
  const savedOrder = window.localStorage.getItem(VOICE_DUZEN_KEY);
  if (VOICE_DUZENLER.some((d) => d.id === savedOrder)) voice.duzen = savedOrder;
} catch {
  /* tarayıcı saklamaya izin vermiyor */
}
const voiceButton = document.querySelector("#voiceButton");
const vp = {
  panel: document.querySelector("#voicePanel"),
  who: document.querySelector("#voiceWho"),
  duzen: document.querySelector("#voiceDuzen"),
  orb: document.querySelector("#voiceOrb"),
  state: document.querySelector("#voiceState"),
  live: document.querySelector("#voiceLive"),
  liveLabel: document.querySelector("#voiceLiveLabel"),
  help: document.querySelector("#voiceHelp"),
  pause: document.querySelector("#voicePause"),
  close: document.querySelector("#voiceClose"),
  safari: document.querySelector("#voiceSafari"),
  chrome: document.querySelector("#voiceChrome"),
  kur: document.querySelector("#voiceKur"),
};

function voiceName(kim = voice.kim) {
  if (kim === "oda") return projectState ? "Moderatör" : "Odadaki ekip";
  if (kim === "gpt" && actorNames.gpt === "GPT") return "ChatGPT";
  return actorNames[kim] || kim;
}

function voiceOptions() {
  const options = [{
    id: "oda",
    label: voiceName("oda"),
    note: projectState ? "işi dağıtır; çağrı mesaja göre" : "herkes konuşur; çağrı mesaja göre",
    ok: true,
  }];
  for (const model of VOICE_MODELS) {
    const state = lastAvailability ? connectionState(lastAvailability[model]) : { ready: true };
    options.push({
      id: model,
      label: voiceName(model),
      note: state.ready ? "her konuşma 1 çağrı" : `bağlı değil (${state.text})`,
      ok: state.ready,
    });
  }
  return options;
}

function renderVoiceWho() {
  const options = voiceOptions();
  if (!options.some((o) => o.id === voice.kim && o.ok)) voice.kim = (options.find((o) => o.id !== "oda" && o.ok) || options[0]).id;
  vp.who.replaceChildren();
  for (const option of options) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `vp-person ${option.id}`;
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(option.id === voice.kim));
    button.classList.toggle("active", option.id === voice.kim);
    button.disabled = !option.ok;
    const name = document.createElement("b");
    name.textContent = option.label;
    const note = document.createElement("small");
    note.textContent = option.note;
    button.append(name, note);
    button.addEventListener("click", () => voicePick(option.id));
    vp.who.append(button);
  }
  renderVoiceDuzen();
}

// Söz düzeni yalnız Moderatörlü projede, "Moderatör" ile konuşurken görünür.
function renderVoiceDuzen() {
  const show = voice.kim === "oda" && Boolean(projectState);
  vp.duzen.hidden = !show;
  vp.duzen.replaceChildren();
  if (!show) return;
  for (const option of VOICE_DUZENLER) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "vp-person";
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(option.id === voice.duzen));
    button.classList.toggle("active", option.id === voice.duzen);
    const name = document.createElement("b");
    name.textContent = option.label;
    const note = document.createElement("small");
    note.textContent = option.note;
    button.append(name, note);
    button.addEventListener("click", () => {
      voice.duzen = option.id;
      try {
        window.localStorage.setItem(VOICE_DUZEN_KEY, option.id);
      } catch {
        /* saklanamadı: bu açılışta geçerli */
      }
      renderVoiceDuzen();
    });
    vp.duzen.append(button);
  }
}

function voiceUi() {
  const open = voice.on || voice.state === "sec";
  vp.panel.hidden = !open;
  vp.panel.dataset.state = voice.state;
  voiceButton.classList.toggle("on", open);
  voiceButton.classList.toggle("listening", voice.on && voice.state === "dinle");
  voiceButton.setAttribute("aria-pressed", String(open));
  voiceButton.setAttribute("aria-label", open ? "Sesli konuşmayı kapat" : "Sesli konuşma");
  document.body.classList.toggle("voice-on", open);
  vp.pause.hidden = !voice.on;
  vp.pause.textContent = voice.state === "durdu" ? "Devam et" : "Duraklat";
  const mac = voice.engine === "mac";
  vp.safari.hidden = !mac;
  vp.chrome.hidden = !mac;
  renderLocalButtons();
}

// voice.note tek seferlik bir uyarıdır (ör. Mac diktesine geçildi): bir kez yardım satırının başında görünür.
function voiceSetState(state, text, help = "") {
  voice.state = state;
  vp.state.textContent = text;
  vp.help.textContent = [voice.note, help].filter(Boolean).join(" ");
  voice.note = "";
  if (state === "dinle") voiceCaption(ui.input.value.trim(), "", "Duyduğum"); // dinlerken her sohbette canlı yazı
  voiceUi();
}

// Canlı yazı: söylediğin cümle konuşurken anlık yazılır (kesinleşen parlak, tahmin sönük). Her odada, her sohbette
// sesli konuşma açıkken görünür; çalıştığını ve doğru duyulduğunu buradan görürsün.
function voiceCaption(said, interim = "", label = "Duyduğum") {
  vp.liveLabel.textContent = label;
  vp.live.replaceChildren();
  if (!said && !interim) {
    const hint = document.createElement("span");
    hint.className = "vp-empty";
    hint.textContent = "Konuş… cümlen burada anlık yazılır.";
    vp.live.append(hint);
    return;
  }
  if (said) {
    const done = document.createElement("span");
    done.className = "vp-said";
    done.textContent = said;
    vp.live.append(done);
  }
  if (interim) {
    const guess = document.createElement("span");
    guess.className = "vp-interim";
    guess.textContent = `${said ? " " : ""}${interim}`;
    vp.live.append(guess);
  }
  vp.live.scrollTop = vp.live.scrollHeight;
}

function voiceStopListening() {
  clearTimeout(voice.timer);
  localPause();
  const rec = voice.rec;
  voice.rec = null;
  if (rec) {
    try {
      rec.stop();
    } catch {
      /* zaten durmuş */
    }
  }
}

function voiceStopSpeaking() {
  clearInterval(voice.watchdog);
  voice.watchdog = null;
  voice.queue = 0;
  voice.utterances = [];
  if (window.speechSynthesis) window.speechSynthesis.cancel();
}

function voiceStop(message = "") {
  voice.on = false;
  voiceStopListening();
  localClose();
  voiceStopSpeaking();
  voice.state = "kapali";
  vp.live.replaceChildren();
  voiceUi();
  dictSay(message);
}

function voiceOpen() {
  if (dictating) stopDictation();
  stopReading();
  refreshLocalVoice(); // durum tazelenir (kurulum bitmiş olabilir); bu açılış eldeki bilgiyle başlar
  voiceChooseEngine();
  voice.localFails = 0;
  voice.note = voice.engine === "mac"
    ? `Bu tarayıcıda (Opera gibi) ses tanıma yok. ${localOffer()} Şimdilik Mac'in kendi diktesiyle konuşursun: ${MAC_DICTATION}.`
    : "";
  const start = voicePrefs().kim; // Ayarlar › Ses: "Her seferinde sor" değilse doğrudan başlar
  if (start !== "sor") voice.kim = start;
  renderVoiceWho();
  vp.live.replaceChildren();
  voiceSetState("sec", "Kimle konuşmak istersin?", "Seçince hemen dinlemeye başlarım. Tanıma ve okuma kredi harcamaz.");
  if (start !== "sor" && voice.kim === start) {
    voiceStart();
    return;
  }
  const active = vp.who.querySelector(".vp-person.active");
  if (active) active.focus();
}

function voicePick(kim) {
  voice.kim = kim;
  try {
    window.localStorage.setItem(VOICE_KEY, kim);
  } catch {
    /* saklanamadı: bu açılışta geçerli */
  }
  renderVoiceWho();
  if (!voice.on) {
    voiceStart();
    return;
  }
  if (voice.state === "dinle") vp.state.textContent = voice.engine === "mac" ? `${voiceName()} dinliyor: ${MAC_DICTATION} ve konuş` : `${voiceName()} dinliyor…`;
}

// Safari sesi ancak bir tıklamayla açar: ilk tıklamada sessiz, boş bir okuma yapılır.
function voiceUnlockSpeech() {
  if (!window.speechSynthesis) return;
  try {
    const silent = new SpeechSynthesisUtterance(" ");
    silent.volume = 0;
    window.speechSynthesis.speak(silent);
  } catch {
    /* okuma yok */
  }
}

function voiceStart() {
  voiceUnlockSpeech();
  voice.on = true;
  voice.quickEnds = 0;
  voiceResume();
}

// Sıradaki dinleme: tarayıcı tanıması ya da Mac diktesi. Toplantı sürüyorsa bitince dinler.
function voiceResume() {
  if (!voice.on) return;
  if (running) {
    voice.sentAt = Date.now();
    voice.sentCount = lastMessages.length;
    voice.spoken.clear();
    voiceSetState("bekle", "Toplantı sürüyor; bitince söz sende.");
    return;
  }
  if (voice.engine === "yerel") {
    localListen();
    return;
  }
  if (voice.engine === "mac") {
    voiceStopListening();
    voiceSetState("dinle", `${voiceName()} dinliyor: ${MAC_DICTATION} ve konuş`,
      `Mac diktesi kutuya yazar, susunca gönderirim. ${localOffer()} Dikte açılmıyorsa: Sistem Ayarları › Klavye › Dikte'yi aç, dili Türkçe seç.`);
    ui.input.focus();
    return;
  }
  voiceListen(false);
}

function voiceListen(resume) {
  if (!voice.on) return;
  if (!resume) voiceStopListening();
  const rec = new SpeechRec();
  rec.lang = DIL.tag();
  rec.continuous = true;
  rec.interimResults = true;
  voice.rec = rec;
  const base = ui.input.value.trim() ? `${ui.input.value.trim()} ` : "";
  const started = Date.now();
  let heard = false;
  let finals = "";
  rec.onresult = (event) => {
    if (voice.rec !== rec || voice.state !== "dinle") return;
    heard = true;
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const piece = event.results[i][0].transcript;
      if (event.results[i].isFinal) {
        const clean = applyDictCommands(piece.trim());
        if (clean) finals += (/^[.,!?]/.test(clean) ? "" : " ") + clean;
      } else {
        interim += piece;
      }
    }
    ui.input.value = (base + finals.trim() + (interim ? ` ${interim}` : "")).trim();
    resizeInput();
    voiceCaption((base + finals).trim(), interim.trim());
    clearTimeout(voice.timer);
    if (ui.input.value.trim()) voice.timer = setTimeout(voiceSend, voicePrefs().sure || VOICE_PAUSE_MS);
  };
  rec.onerror = (event) => {
    if (voice.rec !== rec || event.error === "no-speech" || event.error === "aborted") return;
    if (event.error === "audio-capture") {
      voiceStopListening();
      voiceSetState("hata", "Mikrofon bulunamadı.", "Mikrofonu takıp yeniden dene.");
      return;
    }
    if (event.error === "not-allowed") {
      voiceStopListening();
      voiceSetState("hata", "Mikrofon izni yok.",
        "Adres çubuğundaki kilit ya da mikrofon simgesinden bu sayfaya mikrofon izni ver, sonra daireye bas.");
      return;
    }
    // Tarayıcının tanıma servisi yok ya da kapalı (ör. Brave, Opera): Mac'in yerel tanımasına, o yoksa Mac diktesine geç.
    voiceStopListening();
    voiceFallback(`Tarayıcının ses tanıması çalışmadı (${event.error}).`);
  };
  rec.onend = () => {
    if (voice.rec !== rec) return;
    voice.rec = null;
    if (!voice.on || voice.state !== "dinle") return;
    // Tarayıcı sessizlikte kendiliğinden bitirir: yeni bir dinleyiciyle sürdür (bekleyen gönderme kalır).
    voice.quickEnds = !heard && Date.now() - started < 1500 ? voice.quickEnds + 1 : 0;
    if (voice.quickEnds >= 4) {
      voiceFallback("Tarayıcının ses tanıması hemen kapanıyor.");
      return;
    }
    setTimeout(() => {
      if (voice.on && voice.state === "dinle" && !voice.rec && voice.engine === "tarayici") voiceListen(true);
    }, 250);
  };
  try {
    rec.start();
  } catch (error) {
    voice.rec = null;
    voiceSetState("hata", `Dinleme başlamadı: ${error.message}`, "Daireye basıp yeniden dene.");
    return;
  }
  if (!resume) voiceSetState("dinle", `${voiceName()} dinliyor…`, "Konuş; susunca gönderirim. Duraklatmak için daireye bas.");
}

// ---- Yerel ses tanıma: mikrofonu tarayıcı alır (Opera dahil her tarayıcıda çalışır), ses 16 kHz parçalar olarak
// bu Mac'teki sunucuya gider, tanımayı Mac'in kendi Konuşma Tanıması yapar. Kredi ve (cihazda modeli varsa) internet gerekmez. ----
const localVoice = { loaded: false, mac: false, kurulu: false, araclar: false, yetki: "", kuruluyor: false, mesaj: "", hata: "", cihazda: null };
const local = {
  stream: null, ctx: null, node: null, source: null, mute: null, chunks: [], queued: 0, sending: false,
  poll: null, polling: false, since: 0, active: false, finals: "", partial: "", base: "", lastText: "", pos: 0, token: 0, failed: 0,
};

function localReady() {
  return localVoice.mac && localVoice.kurulu && localVoice.yetki === "authorized";
}

async function refreshLocalVoice() {
  try {
    Object.assign(localVoice, await api("/api/ses"));
  } catch {
    /* sunucu yanıt vermedi: kurulu değil sayılır */
  }
  localVoice.loaded = true;
  renderLocalButtons();
  return localVoice;
}

// Kurulum düğmesinin yazısı; boşsa düğme görünmez (kurulu ve izinli, ya da bu bir Mac değil).
function localButtonLabel() {
  if (!localVoice.mac) return "";
  if (localVoice.kuruluyor) return "Kuruluyor…";
  if (!localVoice.kurulu) return localVoice.araclar ? "Yerel ses tanımayı kur" : "Önce Apple araçlarını kur";
  return localVoice.yetki === "authorized" ? "" : "Konuşma izni ver";
}

function localOffer() {
  if (!localVoice.mac) return "";
  if (!localVoice.kurulu) return "Opera'da da eller serbest konuşmak için 'Yerel ses tanımayı kur'a bas (bir kez, kredi harcamaz).";
  return localVoice.yetki === "authorized" ? "" : "'Konuşma izni ver'e basıp Mac'te çıkan pencerede İzin Ver de.";
}

function renderLocalButtons() {
  const label = localButtonLabel();
  const browserOk = voice.engine === "tarayici";
  vp.kur.hidden = !label || browserOk;
  vp.kur.textContent = label;
  vp.kur.disabled = localVoice.kuruluyor;
  const row = document.querySelector("#vsKur");
  if (row) {
    row.hidden = !label || Boolean(SpeechRec);
    row.textContent = label;
    row.disabled = localVoice.kuruluyor;
  }
}

function localNote(text, bad = false) {
  if (!text) return;
  if (!vp.panel.hidden) vp.help.textContent = text;
  const settings = document.querySelector("#vsKurNot");
  if (settings) {
    settings.textContent = text;
    settings.classList.toggle("bad", bad);
  }
}

// Düğme: araçlar yoksa Apple'ın kurulum penceresi, varsa derleme + izin, kuruluysa yalnız izin.
async function localSetup() {
  try {
    await refreshLocalVoice();
    let result;
    if (!localVoice.kurulu) result = await api("/api/ses", { method: "POST", body: JSON.stringify({ islem: localVoice.araclar ? "kur" : "araclari" }) });
    else result = await api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "izin" }) });
    Object.assign(localVoice, result);
    renderLocalButtons();
    localNote(localVoice.mesaj || "Başladı…");
    for (let i = 0; i < 400 && localVoice.kuruluyor; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await refreshLocalVoice();
      localNote(localVoice.hata || localVoice.mesaj);
    }
  } catch (error) {
    localNote(error.message, true);
    return;
  }
  localNote(localVoice.hata || localVoice.mesaj || localOffer(), Boolean(localVoice.hata));
  if (localReady()) {
    if (voice.engine !== "tarayici") voice.engine = "yerel";
    renderVoiceSettings();
    if (voice.on && voice.engine === "yerel" && voice.state !== "dinle") voiceResume();
  }
}

function voiceChooseEngine() {
  if (SpeechRec && voice.engine === "tarayici") return;
  voice.engine = localReady() ? "yerel" : "mac";
}

function voiceFallback(reason, forceMac = false) {
  voice.engine = localReady() && !forceMac ? "yerel" : "mac";
  voice.note = voice.engine === "yerel"
    ? `${reason} Mac'in yerel ses tanımasına geçtim.`
    : `${reason} Mac'in diktesine geçtim: ${MAC_DICTATION}. ${localOffer()}`.trim();
  voiceResume();
}

async function localOpenMic() {
  if (local.stream && local.stream.active && local.ctx && local.ctx.state !== "closed") {
    if (local.ctx.state === "suspended") await local.ctx.resume().catch(() => {});
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    throw Object.assign(new Error("Bu tarayıcı mikrofona erişemiyor."), { name: "NotFoundError" });
  }
  const stream = await navigator.mediaDevices.getUserMedia({
    audio: { channelCount: 1, echoCancellation: true, noiseSuppression: true, autoGainControl: true },
  });
  const Context = window.AudioContext || window.webkitAudioContext;
  const ctx = new Context();
  if (ctx.state === "suspended") await ctx.resume().catch(() => {});
  const source = ctx.createMediaStreamSource(stream);
  const node = ctx.createScriptProcessor(4096, 1, 1);
  const mute = ctx.createGain();
  mute.gain.value = 0; // işlemci bağlı olmazsa bazı tarayıcılar çalıştırmaz; sesi hoparlöre verme
  source.connect(node);
  node.connect(mute);
  mute.connect(ctx.destination);
  node.onaudioprocess = (event) => localOnAudio(event.inputBuffer.getChannelData(0), ctx.sampleRate);
  Object.assign(local, { stream, ctx, source, node, mute, pos: 0 });
}

// Tarayıcı sesi (44,1 / 48 kHz, kayan nokta) → 16 kHz, tek kanal, 16 bit; her 250 ms'de sunucuya.
function localOnAudio(input, rate) {
  if (!local.active) return;
  const ratio = rate / 16000;
  const out = [];
  let pos = local.pos;
  while (pos + ratio <= input.length) {
    const start = Math.floor(pos);
    const end = Math.max(start + 1, Math.min(input.length, Math.floor(pos + ratio)));
    let sum = 0;
    for (let j = start; j < end; j++) sum += input[j];
    const v = Math.max(-1, Math.min(1, sum / (end - start)));
    out.push(Math.round(v < 0 ? v * 32768 : v * 32767));
    pos += ratio;
  }
  local.pos = Math.max(0, pos - input.length);
  if (!out.length) return;
  local.chunks.push(Int16Array.from(out));
  local.queued += out.length;
  if (local.queued >= 4000) localFlush();
}

async function localFlush() {
  if (local.sending || !local.queued) return;
  local.sending = true;
  try {
    while (local.queued && local.active) {
      const take = Math.min(local.queued, 30000); // en çok 60 KB (sunucu sınırı 64 KB)
      const merged = new Int16Array(take);
      let offset = 0;
      while (offset < take) {
        const head = local.chunks[0];
        const n = Math.min(head.length, take - offset);
        merged.set(head.subarray(0, n), offset);
        offset += n;
        if (n === head.length) local.chunks.shift();
        else local.chunks[0] = head.subarray(n);
      }
      local.queued -= take;
      await api("/api/ses/veri", { method: "POST", headers: { "Content-Type": "application/octet-stream" }, body: merged.buffer });
    }
    local.failed = 0;
  } catch (error) {
    local.chunks = [];
    local.queued = 0;
    local.failed += 1;
    if (local.failed >= 2 && local.active) localFail({ m: error.message });
  } finally {
    local.sending = false;
  }
}

async function localPoll() {
  if (local.polling || !local.active) return;
  local.polling = true;
  try {
    const data = await api(`/api/ses/olay?son=${local.since}`);
    if (!local.active) return;
    local.since = data.son;
    for (const event of data.olaylar) localOnEvent(event);
  } catch {
    /* bir sonraki yoklamada yeniden denenir */
  } finally {
    local.polling = false;
  }
}

function localOnEvent(event) {
  if (!local.active) return;
  if (event.t === "hazir") {
    localVoice.cihazda = event.cihazda;
    voice.localFails = 0;
    return;
  }
  if (event.t === "hata" || event.t === "bitti") {
    if (event.olumcul || event.t === "bitti") localFail(event);
    return;
  }
  if ((event.t !== "kismi" && event.t !== "kesin") || voice.state !== "dinle") return;
  voice.localFails = 0;
  const text = String(event.m || "").trim();
  if (event.t === "kesin") {
    const clean = applyDictCommands(text);
    if (clean) local.finals += (/^[.,!?]/.test(clean) ? "" : " ") + clean;
    local.partial = "";
  } else {
    local.partial = text;
  }
  const said = `${local.base}${local.finals}`.trim();
  const shown = `${said}${local.partial ? ` ${local.partial}` : ""}`.trim();
  ui.input.value = shown;
  resizeInput();
  voiceCaption(said, local.partial);
  if (shown !== local.lastText) { // yazı değişince susma sayacı yeniden başlar
    local.lastText = shown;
    clearTimeout(voice.timer);
    if (shown) voice.timer = setTimeout(voiceSend, voicePrefs().sure || VOICE_PAUSE_MS);
  }
}

function localFail(info) {
  const text = info.m || "Ses tanıma durdu.";
  localPause();
  if (info.yetki) {
    localVoice.yetki = info.yetki;
    renderLocalButtons();
    voiceFallback("Mac'in konuşma tanıma izni yok.");
    return;
  }
  voice.localFails += 1;
  if (voice.localFails >= 2) {
    voiceFallback(`Yerel ses tanıma çalışmadı (${text}).`, true);
    return;
  }
  voiceSetState("hata", "Ses tanıma durdu.", `${text} Daireye basıp yeniden dene.`);
}

async function localListen() {
  if (!voice.on) return;
  const token = ++local.token;
  voiceSetState("dinle", `${voiceName()} dinliyor…`, "Konuş; susunca gönderirim. Mikrofon bu tarayıcıdan, tanıma Mac'in içinde (kredi harcamaz).");
  try {
    await localOpenMic();
    const started = await api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "baslat" }) });
    if (token !== local.token || !voice.on || voice.state !== "dinle") return;
    local.since = started.son;
  } catch (error) {
    if (token !== local.token) return;
    const name = error.name || "";
    if (name === "NotAllowedError" || name === "SecurityError") {
      voiceSetState("hata", "Mikrofon izni yok.",
        "Adres çubuğundaki kilit ya da mikrofon simgesinden bu sayfaya mikrofon izni ver, sonra daireye bas.");
    } else if (name === "NotFoundError" || name === "OverconstrainedError") {
      voiceSetState("hata", "Mikrofon bulunamadı.", "Mikrofonu takıp yeniden dene.");
    } else {
      localFail({ m: error.message });
    }
    return;
  }
  local.base = ui.input.value.trim() ? `${ui.input.value.trim()} ` : "";
  local.finals = "";
  local.partial = "";
  local.lastText = ui.input.value.trim();
  local.chunks = [];
  local.queued = 0;
  local.pos = 0;
  local.failed = 0;
  local.active = true;
  clearInterval(local.poll);
  local.poll = setInterval(localPoll, 250);
}

// Dinlemeyi bırakır (gönderildi ya da duraklatıldı): ses akmaz, tanıma sıfırlanır. Mikrofon açık kalır.
function localPause() {
  local.token += 1;
  const wasActive = local.active;
  local.active = false;
  clearInterval(local.poll);
  local.poll = null;
  local.chunks = [];
  local.queued = 0;
  if (wasActive) api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "yeni" }) }).catch(() => {});
}

// Mikrofonu bırakır ve yardımcıyı kapatır (sesli konuşma bitti ya da duraklatıldı).
function localClose() {
  const hadMic = Boolean(local.stream);
  localPause();
  if (local.stream) for (const track of local.stream.getTracks()) track.stop();
  if (local.node) local.node.onaudioprocess = null;
  if (local.ctx && local.ctx.state !== "closed") local.ctx.close().catch(() => {});
  Object.assign(local, { stream: null, ctx: null, node: null, source: null, mute: null });
  if (hadMic || localVoice.calisiyor) api("/api/ses", { method: "POST", body: JSON.stringify({ islem: "dur" }) }).catch(() => {});
}

vp.kur.addEventListener("click", localSetup);
refreshLocalVoice();

function voiceSend() {
  if (!voice.on || voice.state !== "dinle" || !ui.input.value.trim()) return;
  ui.composer.requestSubmit(); // durum geçişini gönderme işleyicisi yapar
}

// Gönderme işleyicisinden: dinleme durur, yanıt beklenir. Dönen: istekte "kime" (yapay zekâ seçildiyse).
function voiceOnSubmit() {
  voice.sendDuzen = null;
  if (!voice.on || voice.state !== "dinle") return null;
  voice.sendDuzen = voice.kim === "oda" ? voice.duzen : null; // odaya sesle konuşuldu: yanıtlar kısa olsun
  voice.heard = false;
  voiceStopListening();
  if (voice.engine === "mac") ui.input.blur(); // Mac diktesi kapanır; okunan yanıtı yazmasın
  voice.sentAt = Date.now();
  voice.sentCount = lastMessages.length;
  voice.spoken.clear();
  const sent = ui.input.value.trim();
  voiceSetState("bekle", `${voiceName()} düşünüyor…`);
  voiceCaption(sent, "", "Gönderdim");
  return VOICE_MODELS.includes(voice.kim) ? voice.kim : null;
}

// Okumadan önce: markdown, bağlantı, ok ve simgeler sesli okumada anlamsız; çıkarılır.
function speechText(text) {
  return String(text)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/https?:\/\/\S+/g, "bağlantı")
    .replace(/^\s*#{1,6}\s*/gm, "")
    .replace(/^\s*(?:[-*•]|\d+[.)])\s+/gm, "")
    .replace(/[*_~>#|]/g, "")
    .replace(/[↓↑→←⇒•·]/g, " ")
    .replace(/\p{Extended_Pictographic}/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

let turkishVoice = null; // seçilen dilin sesi (adı eski kaldı)
function pickTurkishVoice() {
  if (!window.speechSynthesis) return;
  const all = window.speechSynthesis.getVoices();
  const chosen = voicePrefs().ses; // Ayarlar › Ses › Okuma sesi
  turkishVoice = SesSec.sec(all, DIL.kisa(), chosen); // seçilen ad, yoksa en doğal yerel ses
}
if (window.speechSynthesis) {
  pickTurkishVoice();
  window.speechSynthesis.addEventListener("voiceschanged", pickTurkishVoice);
  window.addEventListener("dil", pickTurkishVoice);
}

function voiceSpeakDone() {
  clearInterval(voice.watchdog);
  voice.watchdog = null;
  voice.queue = 0;
  voice.utterances = [];
  if (voice.on && voice.state === "oku") voiceResume();
}

function voiceSpeak(text, who = "") {
  const clean = speechText(text);
  const persona = who ? personVoice(who) : null; // Moderatör asıl sesle, ekip üyeleri kendi sesiyle konuşur
  if (!window.speechSynthesis || !clean) return;
  const sentences = clean.match(/[^.!?…]+[.!?…]*\s*/g) || [clean];
  const chunks = [];
  for (const sentence of sentences) {
    const last = chunks.length - 1;
    if (last >= 0 && chunks[last].length + sentence.length < 180) chunks[last] += sentence;
    else chunks.push(sentence);
  }
  for (const chunk of chunks) {
    const utterance = new SpeechSynthesisUtterance(chunk);
    utterance.lang = DIL.tag();
    utterance.rate = persona ? persona.rate * (voicePrefs().hiz || 1) : voicePrefs().hiz || 1;
    if (persona) utterance.pitch = persona.pitch;
    if (persona && persona.voice) utterance.voice = persona.voice;
    else if (turkishVoice) utterance.voice = turkishVoice;
    voice.queue += 1;
    voice.utterances.push(utterance); // Chrome, tutulmayan okumanın bitişini bildirmeyebiliyor
    const done = () => {
      voice.queue = Math.max(0, voice.queue - 1);
      if (voice.queue === 0 && voice.state === "oku") voiceSpeakDone();
    };
    utterance.onend = done;
    utterance.onerror = done;
    window.speechSynthesis.speak(utterance);
  }
  // Bitiş haberi gelmezse (bazı tarayıcılar) okuma durunca yine dinlemeye dön.
  clearInterval(voice.watchdog);
  voice.idle = 0;
  voice.watchdog = setInterval(() => {
    const busy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    voice.idle = busy ? 0 : voice.idle + 1;
    if (voice.idle >= 3 && voice.state === "oku") voiceSpeakDone();
  }, 700);
}

function voiceRead(message, who = "") {
  voiceCaption(speechText(message.text).slice(0, 300), "", `${message.label || actorNames[message.actor] || voiceName()} diyor`);
  voiceSpeak(message.text, who);
}

// Toplantı sesi ("Moderatör" / "Odadaki ekip"): her yanıt geldikçe, söyleyenin kendi sesiyle sırayla okunur;
// bütün yanıtlar okunup toplantı bitince söz sana geçer. Moderatör asıl sesle, ekip üyeleri kendi sesiyle konuşur.
function voiceRoomMessages(fresh) {
  let started = false;
  for (const x of fresh) {
    if (voice.spoken.has(x.index)) continue;
    voice.spoken.add(x.index);
    voice.heard = true;
    started = true;
    const label = x.message.label || "";
    const chair = label === MODERATOR_NAME || label === "Moderatör" || label === "Şef";
    const report = label.endsWith(" raporu");
    const firstTwo = (text) => (speechText(text).match(/[^.!?…]+[.!?…]*\s*/g) || [speechText(text)]).slice(0, 2).join("");
    const clipped = report ? { ...x.message, text: firstTwo(x.message.text) } : x.message; // uzun rapor: ilk iki cümle
    voiceRead(clipped, chair ? "" : label || actorNames[x.message.actor] || "");
  }
  if (started) voiceSetState("oku", "Toplantı konuşuyor…", "Sözünü kesmek için daireye bas.");
  if (running || Date.now() - voice.sentAt < 1200) return;
  if (!voice.heard) {
    voice.note = `Yanıt gelmedi. ${ui.statusText.textContent || ""}`.trim();
    voiceResume();
    return;
  }
  if (voice.queue === 0) {
    if (voice.state === "oku") voiceSpeakDone();
    else voiceResume();
  }
}

// Bir yapay zekâyla konuşurken (Claude, ChatGPT, Gemini) onun yanıtı okunur; odayla konuşurken yukarıdaki toplantı sesi çalışır.
function voiceOnMessages() {
  if (!voice.on) return;
  if (voice.state !== "bekle" && !(voice.kim === "oda" && voice.state === "oku")) return; // toplantıda okurken de yeni yanıt gelir
  const fresh = lastMessages
    .map((message, index) => ({ message, index }))
    .slice(voice.sentCount)
    .filter((x) => x.message.actor !== "fatih");
  if (voice.kim === "oda") {
    voiceRoomMessages(fresh);
    return;
  }
  if (running || Date.now() - voice.sentAt < 1200) return;
  if (!voice.spoken.size && fresh.length) {
    const own = fresh.filter((x) => x.message.actor === voice.kim);
    const pick = own.length ? own[own.length - 1] : fresh[fresh.length - 1];
    voice.spoken.add(pick.index);
    voiceRead(pick.message);
  }
  if (!voice.spoken.size) {
    voice.note = `Yanıt gelmedi. ${ui.statusText.textContent || ""}`.trim();
    voiceResume();
    return;
  }
  voiceSetState("oku", `${voiceName()} konuşuyor…`, "Sözünü kesmek için daireye bas.");
  if (voice.queue === 0) voiceSpeakDone();
}

// Daire: dinlerken duraklatır, konuşurken sözü keser, duraklamışken ya da hatada yeniden dinler.
vp.orb.addEventListener("click", () => {
  if (voice.state === "sec") {
    voicePick(voice.kim);
  } else if (voice.state === "oku") {
    voiceStopSpeaking();
    voiceResume();
  } else if (voice.state === "dinle") {
    voiceStopListening();
    localClose();
    voiceSetState("durdu", "Duraklatıldı.", "Devam etmek için daireye bas.");
  } else if (voice.state === "durdu" || voice.state === "hata") {
    voice.quickEnds = 0;
    voiceResume();
  }
});
vp.pause.addEventListener("click", () => {
  if (voice.state === "durdu") {
    voiceResume();
  } else {
    voiceStopListening();
    localClose();
    voiceStopSpeaking();
    voiceSetState("durdu", "Duraklatıldı.", "Devam etmek için daireye bas.");
  }
});
vp.close.addEventListener("click", () => voiceStop("Sesli konuşma kapandı."));
for (const [button, which] of [[vp.safari, "safari"], [vp.chrome, "chrome"]]) {
  button.addEventListener("click", async () => {
    try {
      const data = await api("/api/tarayici", { method: "POST", body: JSON.stringify({ ad: which }) });
      vp.help.textContent = data.mesaj;
    } catch (error) {
      vp.help.textContent = error.message;
    }
  });
}
// Mac diktesi kutuya yazdıkça: susunca gönder. Yanıt beklenirken ya da okunurken gelen yazı okunan sestir, atılır.
ui.input.addEventListener("input", () => {
  if (!voice.on || voice.engine !== "mac") return;
  if (voice.state === "bekle" || voice.state === "oku") {
    ui.input.value = "";
    resizeInput();
    return;
  }
  if (voice.state !== "dinle") return;
  voiceCaption(ui.input.value.trim(), "");
  clearTimeout(voice.timer);
  if (ui.input.value.trim()) voice.timer = setTimeout(voiceSend, Math.max(VOICE_PAUSE_MAC_MS, (voicePrefs().sure || 0) + 600));
});
voiceButton.addEventListener("click", () => {
  if (voice.on || voice.state === "sec") voiceStop("Sesli konuşma kapandı.");
  else voiceOpen();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && (voice.on || voice.state === "sec")) voiceStop("Sesli konuşma kapandı.");
});

// ---- Kartlar (karakter / yer / kural) ----
const CARD_KINDS = [["karakter", "Karakter"], ["yer", "Yer"], ["kural", "Kural / ton"]];
const CARD_MODES = [["ad", "Adı geçince gönder"], ["hep", "Hep gönder"], ["kapali", "Kapalı"]];
const CARD_HINTS = {
  karakter: "Yaş, meslek, ne istiyor, neyden korkuyor, nasıl konuşuyor (kısa cümle mi?), diğerleriyle ilişkisi…",
  yer: "Nasıl görünüyor, atmosferi, önemli eşyalar, kim girip çıkıyor…",
  kural: "Ton, dil, yasaklar, dünya kuralları. Ör: Diyaloglar kısa, mizah kuru, anlatıcı yargılamaz.",
};
let cardLimits = { en_cok: 40, metin: 1500, istem: 6000 };
let cardsSaveTimer = null;

function cardStatusText(text) {
  ui.cardsStatus.textContent = text;
}

function makeSelect(options, value, className) {
  const select = document.createElement("select");
  select.className = className;
  for (const [optionValue, label] of options) {
    const option = document.createElement("option");
    option.value = optionValue;
    option.textContent = label;
    select.append(option);
  }
  select.value = value;
  return select;
}

function updateCardsSummary() {
  const rows = [...ui.cardList.children];
  const always = rows.filter((row) => row.querySelector(".card-mode").value === "hep");
  const chars = always.reduce((sum, row) => sum + row.querySelector(".card-text").value.length, 0);
  ui.cardsSummary.textContent = rows.length
    ? `${rows.length} kart · her çağrıya giren: ${always.length} kart, yaklaşık ${chars} karakter (çağrı başına sınır ${cardLimits.istem}).`
    : "Henüz kart yok. Aşağıdan bir karakter, yer ya da kural kartı ekle.";
}

function addCardRow(card) {
  const row = document.createElement("div");
  row.className = "card-row";
  row.dataset.id = card.id || "";

  const head = document.createElement("div");
  head.className = "card-head";
  const kind = makeSelect(CARD_KINDS, card.tur || "karakter", "card-kind");
  const name = document.createElement("input");
  name.type = "text";
  name.className = "card-name";
  name.maxLength = 40;
  name.placeholder = "Ad (ör. Ayşe)";
  name.value = card.ad || "";
  const mode = makeSelect(CARD_MODES, card.mod || "ad", "card-mode");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "ghost-button small";
  remove.textContent = "Sil";
  head.append(kind, name, mode, remove);

  const aliases = document.createElement("input");
  aliases.type = "text";
  aliases.className = "card-aliases";
  aliases.maxLength = 120;
  aliases.placeholder = "Diğer adlar, virgülle (ör. Ayşecik, Hemşire Ayşe)";
  aliases.value = card.diger_adlar || "";

  const text = document.createElement("textarea");
  text.className = "card-text";
  text.rows = 4;
  text.maxLength = cardLimits.metin;
  text.value = card.metin || "";
  const counter = document.createElement("small");
  counter.className = "card-counter";

  const refresh = () => {
    text.placeholder = CARD_HINTS[kind.value];
    counter.textContent = `${text.value.length} / ${cardLimits.metin}`;
    updateCardsSummary();
  };
  for (const element of [kind, name, mode, aliases, text]) {
    element.addEventListener("input", () => {
      refresh();
      scheduleCardsSave();
    });
    element.addEventListener("change", () => {
      refresh();
      scheduleCardsSave();
    });
  }
  remove.addEventListener("click", () => {
    row.remove();
    updateCardsSummary();
    scheduleCardsSave(0);
  });
  refresh();
  row.append(head, aliases, text, counter);
  ui.cardList.append(row);
  return row;
}

function collectCards() {
  return [...ui.cardList.children].map((row) => ({
    id: row.dataset.id || undefined,
    tur: row.querySelector(".card-kind").value,
    ad: row.querySelector(".card-name").value,
    diger_adlar: row.querySelector(".card-aliases").value,
    metin: row.querySelector(".card-text").value,
    mod: row.querySelector(".card-mode").value,
  }));
}

function scheduleCardsSave(delay = 700) {
  cardStatusText("Yazılıyor…");
  clearTimeout(cardsSaveTimer);
  cardsSaveTimer = setTimeout(saveCards, delay);
}

async function saveCards() {
  clearTimeout(cardsSaveTimer);
  try {
    const data = await api("/api/kartlar", { method: "POST", body: JSON.stringify({ kartlar: collectCards() }) });
    // Sunucunun verdiği kimlikleri satırlara yaz (adı dolu olanlar sırayla eşleşir).
    const named = [...ui.cardList.children].filter((row) => row.querySelector(".card-name").value.trim());
    named.forEach((row, index) => {
      if (data.kartlar[index]) row.dataset.id = data.kartlar[index].id;
    });
    cardStatusText("Kaydedildi.");
    refreshCost();
    return true;
  } catch (error) {
    cardStatusText(error.message);
    return false;
  }
}

async function openCards() {
  ui.cardsBackdrop.hidden = false;
  ui.cardsPanel.classList.add("open");
  ui.cardsPanel.setAttribute("aria-hidden", "false");
  cardStatusText("");
  try {
    const data = await api("/api/kartlar");
    cardLimits = data.sinirlar;
    ui.cardList.replaceChildren();
    for (const card of data.kartlar) addCardRow(card);
    updateCardsSummary();
  } catch (error) {
    cardStatusText(error.message);
  }
}

function closeCards() {
  saveCards();
  ui.cardsPanel.classList.remove("open");
  ui.cardsPanel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { ui.cardsBackdrop.hidden = true; }, 180);
}

ui.cardsButton.addEventListener("click", openCards);
ui.closeCards.addEventListener("click", closeCards);
ui.cardsBackdrop.addEventListener("click", closeCards);
for (const button of document.querySelectorAll("[data-add-card]")) {
  button.addEventListener("click", () => {
    if (ui.cardList.children.length >= cardLimits.en_cok) {
      cardStatusText(`En fazla ${cardLimits.en_cok} kart olabilir.`);
      return;
    }
    const kind = button.dataset.addCard;
    const row = addCardRow({ tur: kind, mod: kind === "kural" ? "hep" : "ad" });
    updateCardsSummary();
    row.querySelector(".card-name").focus();
  });
}

// ---- Temiz metin ----
let cleanSaveTimer = null;
let cleanBefore = null;

function cleanStatusText(text) {
  ui.cleanStatus.textContent = text;
}

async function loadClean() {
  try {
    const data = await api("/api/temiz");
    ui.cleanText.value = data.metin;
    cleanBefore = null;
    ui.cleanUndo.hidden = true;
  } catch (error) {
    cleanStatusText(error.message);
  }
}

async function saveClean() {
  clearTimeout(cleanSaveTimer);
  try {
    await api("/api/temiz", { method: "POST", body: JSON.stringify({ metin: ui.cleanText.value }) });
    cleanStatusText("Kaydedildi.");
    if (yolState && yolState.yol) refreshYol(); // aşamanın temiz metni hazırsa "geçelim mi" sorulur
    return true;
  } catch (error) {
    cleanStatusText(error.message);
    return false;
  }
}

function openClean() {
  ui.cleanBackdrop.hidden = false;
  ui.cleanPanel.classList.add("open");
  ui.cleanPanel.setAttribute("aria-hidden", "false");
  cleanStatusText("");
  loadClean();
}

function closeClean() {
  saveClean();
  ui.cleanPanel.classList.remove("open");
  ui.cleanPanel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { ui.cleanBackdrop.hidden = true; }, 180);
}

async function setClean(text) {
  cleanBefore = ui.cleanText.value;
  ui.cleanText.value = text;
  ui.cleanUndo.hidden = cleanBefore === "" || cleanBefore === text;
  if (await saveClean()) cleanStatusText("Temiz metne alındı ve kaydedildi.");
}

async function takeIntoClean(text) {
  if (!ui.cleanPanel.classList.contains("open")) {
    ui.cleanBackdrop.hidden = false;
    ui.cleanPanel.classList.add("open");
    ui.cleanPanel.setAttribute("aria-hidden", "false");
    await loadClean();
  }
  await setClean(text);
}

function download(name, type, text) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

ui.cleanButton.addEventListener("click", openClean);
ui.closeClean.addEventListener("click", closeClean);
ui.cleanBackdrop.addEventListener("click", closeClean);
ui.cleanText.addEventListener("input", () => {
  cleanStatusText("Yazılıyor…");
  clearTimeout(cleanSaveTimer);
  cleanSaveTimer = setTimeout(saveClean, 700);
});
ui.cleanLast.addEventListener("click", async () => {
  const { messages } = await api("/api/chat");
  const last = [...messages].reverse().find((m) => m.actor !== "fatih");
  if (!last) {
    cleanStatusText("Henüz bir cevap yok.");
    return;
  }
  await setClean(last.text);
});
ui.cleanUndo.addEventListener("click", async () => {
  if (cleanBefore === null) return;
  ui.cleanText.value = cleanBefore;
  cleanBefore = null;
  ui.cleanUndo.hidden = true;
  if (await saveClean()) cleanStatusText("Geri alındı.");
});
ui.cleanCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ui.cleanText.value);
    cleanStatusText("Kopyalandı.");
  } catch {
    ui.cleanText.select();
    cleanStatusText("Metin seçildi; ⌘ + C ile kopyala.");
  }
});
ui.cleanTxt.addEventListener("click", () => download("temiz-metin.txt", "text/plain;charset=utf-8", ui.cleanText.value));
ui.cleanFountain.addEventListener("click", () => download("temiz-metin.fountain", "text/plain;charset=utf-8", ui.cleanText.value));
ui.cleanWord.addEventListener("click", async () => {
  if (!(await saveClean())) return;
  const link = document.createElement("a");
  link.href = "/api/temiz.docx";
  link.download = "temiz-metin.docx";
  document.body.append(link);
  link.click();
  link.remove();
});

// ---- Güncelleme ----
let updateState = { surum: "", son: null, hata: null };
let updateDismissed = false;
let updateWaiting = ""; // sunucunun son bildirdiği bekleyen yeni sürüm
let updating = false;

function renderUpdate(data) {
  if (data) updateState = data;
  const found = updateState.son && updateState.son.var ? updateState.son : null;
  ui.versionText.textContent = updateState.surum ? `Sürüm ${updateState.surum}` : "";
  ui.sideVersion.textContent = updateState.surum ? `Sürüm ${updateState.surum}` : "";
  if (updateState.son && !updateState.son.var) ui.versionText.textContent += " · güncel";
  else if (found) ui.versionText.textContent += ` · yeni sürüm ${found.uzak} var`;
  else if (updateState.hata) ui.versionText.textContent += ` · ${updateState.hata}`;
  ui.updateBar.hidden = !found || updateDismissed || updating;
  document.body.classList.toggle("has-update", !ui.updateBar.hidden); // dar ekranda ☰ üstünde nokta
  if (found) {
    ui.updateText.textContent = `Yeni sürüm ${found.uzak} var${found.notlar ? `: ${found.notlar}` : "."}`;
    if (updateState.oto && updateState.oto.acik) ui.updateText.textContent += " Uygulama boştayken kendiliğinden kurulur.";
    ui.updateNow.hidden = false;
    ui.updateText.title = ui.updateText.textContent;
    ui.updateLater.textContent = "Sonra"; // "kendiliğinden kuruldu" kutusundan kalan "Tamam" burada kalmasın
    ui.updateLater.onclick = null;
  }
  renderUpdateLock();
}

// Bir iş sürerken Güncelle kilitlenir (yarım iş yarıda kalmasın). Sebep yalnız ipucunda kalmaz, kutuda yazar.
function updateWhyText() {
  if (!running || updating) return "";
  const status = lastStatus || {};
  if (status.phase === "onay") return DIL.t("Bir iş onayını bekliyor. Onaylayınca ya da Durdur'a basınca Güncelle açılır.");
  const what = String(status.notice || "").replace(/[\s.…]+$/, "");
  if (OTHER_JOBS.includes(status.job_id)) { // kısa işler: Durdur düğmesi yok
    return what ? DIL.t("Bir işlem sürüyor ({0}). Bitince Güncelle açılır.", what) : DIL.t("Bir işlem sürüyor. Bitince Güncelle açılır.");
  }
  return what
    ? DIL.t("Bir iş sürüyor ({0}). Bitince Güncelle açılır; beklemek istemezsen Durdur'a bas.", what)
    : DIL.t("Bir iş sürüyor. Bitince Güncelle açılır; beklemek istemezsen Durdur'a bas.");
}

function renderUpdateLock() {
  const why = updateWhyText();
  ui.updateNow.disabled = running || updating;
  ui.updateNow.title = why;
  ui.updateWhy.textContent = why;
  ui.updateWhy.hidden = !why || ui.updateNow.hidden || ui.updateBar.hidden;
}

async function applyUpdate() {
  if (updating) return;
  updating = true;
  ui.updateBar.hidden = false;
  ui.updateNow.disabled = true;
  ui.updateLater.hidden = true;
  ui.updateText.textContent = "Güncelleniyor…";
  try {
    const result = await api("/api/guncelleme", { method: "POST", body: JSON.stringify({ islem: "uygula" }) });
    if (!result.yeniden_basliyor) {
      updating = false;
      ui.updateLater.hidden = false;
      if (result.ertelendi) { // sunucu önbelleği eski dosya verdi: hata değil, birkaç dakika sonra kendiliğinden yeniden denenir
        ui.updateNow.disabled = false;
        ui.updateText.textContent = result.mesaj;
        return;
      }
      ui.updateText.textContent = "Zaten güncel.";
      return;
    }
    ui.updateText.textContent = "Güncellendi, yeniden başlıyor…";
    for (let i = 0; i < 40; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      try {
        const data = await api("/api/guncelleme");
        if (data.surum === result.uzak) {
          location.reload();
          return;
        }
      } catch {
        /* sunucu yeniden açılıyor */
      }
    }
    ui.updateText.textContent = "Güncellendi. Sayfayı yenile (uygulama açılmazsa Durdur'a basıp yeniden aç).";
  } catch (error) {
    updating = false;
    ui.updateLater.hidden = false;
    ui.updateNow.disabled = false;
    ui.updateText.textContent = `Güncellenemedi: ${error.message}`;
  }
}

ui.updateNow.addEventListener("click", applyUpdate);
ui.updateLater.addEventListener("click", () => {
  updateDismissed = true;
  renderUpdate();
});
ui.checkUpdate.addEventListener("click", async () => {
  ui.checkUpdate.disabled = true;
  ui.versionText.textContent = "Kontrol ediliyor…";
  try {
    updateDismissed = false;
    renderUpdate(await api("/api/guncelleme", { method: "POST", body: JSON.stringify({ islem: "kontrol" }) }));
  } catch (error) {
    ui.versionText.textContent = error.message;
  } finally {
    ui.checkUpdate.disabled = false;
  }
});

// ---- Konular ve odalar ----
let topicsState = { konular: [], aktif: { konu: null, oda: null } };

// ---- Oda taslakları (static/taslak.js): kutudaki yazı çıkılan odanın taslağı olur, girilen odanın taslağı kutuya gelir ----
// Yalnız tarayıcıda (sessionStorage) durur; sunucu, ağ ve model çağrısı yok. Ana odada Şef ve Arka plan sekmesinin taslağı ayrıdır.
const taslak = Taslak.yarat((() => {
  try {
    return window.sessionStorage;
  } catch {
    return null; // tarayıcı saklamaya izin vermiyor: taslaklar bu sayfa açıkken bellekte kalır
  }
})());
let taslakGosterilen = ""; // kutuda şu an hangi anahtarın taslağı duruyor
let taslakOdaAdi = ""; // proje ve oda (sekmesiz): kutu yalnız bu değişince değiş tokuş edilir
let taslakZaman = null;

function taslakOda() {
  return Taslak.anahtar(topicsState.aktif.konu, topicsState.aktif.oda);
}

function taslakAnahtar() {
  return Taslak.anahtar(topicsState.aktif.konu, topicsState.aktif.oda, ustSohbetUygun() ? ustSekme : "");
}

// Yazdıkça o odanın taslağı güncellenir; depoya kısa bir beklemeyle yazılır.
function taslakYaz() {
  const anahtar = taslakAnahtar();
  if (!anahtar || anahtar !== taslakGosterilen) return;
  taslak.kaydet(anahtar, ui.input.value);
  window.clearTimeout(taslakZaman);
  taslakZaman = window.setTimeout(() => taslak.kalici(), 400);
}

// Kutudaki yazı eski anahtarın taslağı olur, yeni anahtarın taslağı (yoksa boş) kutuya gelir. Dikte ve sesli dinleme eski odanın
// metnini yeni kutuya taşımasın diye durur ya da yeni kutudan yeniden başlar.
function taslakDegis(yeni) {
  ui.input.value = taslak.degistir(taslakGosterilen, yeni, ui.input.value);
  taslakGosterilen = yeni;
  resizeInput();
  scheduleCost();
  taslak.kalici();
  if (dictating) stopDictation("Oda değişti; dikte durdu.");
  if (voice.on && voice.state === "dinle") {
    voiceStopListening();
    voiceResume();
  }
}

// Oda ya da proje değişince (renderTopics): yalnız Şef/Arka plan eki değiştiyse (ör. kadro geç yüklendi) kutuya dokunulmaz.
function taslakSenkron() {
  const oda = taslakOda();
  const anahtar = taslakAnahtar();
  if (!oda || !anahtar || anahtar === taslakGosterilen) return;
  if (!taslakGosterilen) {
    // ilk açılış: tarayıcının kutuya geri yüklediği yazı bu odanın taslağı olur, yoksa kayıtlı taslak gelir
    taslakGosterilen = anahtar;
    taslakOdaAdi = oda;
    if (ui.input.value.trim()) taslakYaz();
    else {
      ui.input.value = taslak.oku(anahtar);
      resizeInput();
      scheduleCost();
    }
    return;
  }
  if (oda === taslakOdaAdi) {
    taslakGosterilen = anahtar;
    return;
  }
  taslakOdaAdi = oda;
  taslakDegis(anahtar);
}

// Şef ve Arka plan sekmesi arasında geçiş: iki sekmenin taslağı karışmaz.
function taslakSekme() {
  const anahtar = taslakAnahtar();
  if (!anahtar || !taslakGosterilen || anahtar === taslakGosterilen) return;
  taslakOdaAdi = taslakOda();
  taslakDegis(anahtar);
}

ui.input.addEventListener("input", taslakYaz);
window.addEventListener("pagehide", () => {
  taslakYaz();
  taslak.kalici();
});

function setSidebar(open) {
  ui.sidebar.classList.toggle("open", open);
  ui.sideBackdrop.hidden = !open;
}

const RECENT_SHOWN = 8;
let recentAll = false;

// "5 dk", "3 sa", "2 g": Claude'daki gibi kısa süre.
function ago(seconds) {
  if (!seconds) return "";
  const diff = Math.max(0, Date.now() / 1000 - seconds);
  if (diff < 60) return "şimdi";
  if (diff < 3600) return `${Math.floor(diff / 60)} dk`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} sa`;
  if (diff < 86400 * 30) return `${Math.floor(diff / 86400)} g`;
  return new Date(seconds * 1000).toLocaleDateString(DIL.tag(), { day: "numeric", month: "short" });
}

function topicMark(name) {
  const mark = document.createElement("span");
  mark.className = "topic-mark";
  const letter = (String(name).trim().charAt(0) || "?").toLocaleUpperCase(DIL.kisa());
  mark.textContent = letter;
  let hash = 0;
  for (const ch of String(name)) hash = (hash * 31 + ch.codePointAt(0)) >>> 0;
  mark.classList.add(`hue-${hash % 6}`);
  mark.setAttribute("aria-hidden", "true");
  return mark;
}

function roomPath(topic, roomId) {
  const byId = new Map(topic.rooms.map((r) => [r.id, r]));
  const path = [];
  let room = byId.get(roomId);
  const seen = new Set();
  while (room && !seen.has(room.id)) {
    seen.add(room.id);
    path.unshift(room);
    room = room.ust ? byId.get(room.ust) : null;
  }
  return path;
}

function renderCrumb(topic, roomId) {
  ui.crumb.replaceChildren();
  if (!topic) {
    ui.topicTitle.textContent = "85 Dialab";
    return;
  }
  ui.topicTitle.textContent = topic.name;
  if (topic.kapi) {
    const here = document.createElement("span");
    here.className = "crumb-part here";
    here.textContent = "Tek muhatabın: ne istediğini söyle, gerisini o kurar";
    ui.crumb.append(here);
    return;
  }
  const path = roomPath(topic, roomId);
  path.forEach((room, index) => {
    if (index) {
      const sep = document.createElement("span");
      sep.className = "crumb-sep";
      sep.textContent = "›";
      ui.crumb.append(sep);
    }
    const last = index === path.length - 1;
    const part = document.createElement(last ? "span" : "button");
    part.className = "crumb-part" + (last ? " here" : "");
    part.textContent = room.id === topic.ana_oda ? `◆ ${room.name}` : room.name;
    if (!last) {
      part.type = "button";
      part.title = "Bu odaya dön";
      part.addEventListener("click", () => topicAction({ islem: "sec", konu: topic.id, oda: room.id }));
    }
    ui.crumb.append(part);
  });
}

function renderTopics(konular, aktif) {
  topicsState = { konular: konular || [], aktif: aktif || { konu: null, oda: null } };
  const activeTopic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  const activeRoom = activeTopic && activeTopic.rooms.find((r) => r.id === topicsState.aktif.oda);
  renderCrumb(activeTopic, topicsState.aktif.oda);
  document.title = activeTopic ? `${activeRoom ? activeRoom.name : ""} · ${activeTopic.name} · 85 Dialab` : "85 Dialab";
  renderTopicList();
  renderRoomList();
  renderFrontButton();
  taslakSenkron();
}

function topicRow(topic) {
  const isActive = topic.id === topicsState.aktif.konu;
  const row = makeRow("topic-row" + (isActive ? " active" : ""), "topic-name", topic.name, {
    onOpen: () => topicAction({ islem: "sec", konu: topic.id }),
    onRename: (name) => topicAction({ islem: "konu_ad", konu: topic.id, ad: name }),
    onArchive: () => confirmArchive(topic.name, "konu") && topicAction({ islem: "konu_arsiv", konu: topic.id }),
    canArchive: topicsState.konular.length > 1,
  });
  // Ad kendi kutusunda kısalır (…); uzun ad satırı genişletip düğmeleri dışarı itmez.
  const open = row.firstElementChild;
  const label = document.createElement("span");
  label.className = "topic-label";
  label.textContent = topic.name;
  open.replaceChildren(topicMark(topic.name), label);
  const pin = document.createElement("button");
  pin.type = "button";
  pin.className = "row-btn" + (topic.sabit ? " pinned" : "");
  pin.textContent = topic.sabit ? "◉" : "○";
  pin.title = topic.sabit ? "Sabitlemeyi kaldır" : "Sabitle (listenin üstünde kalır)";
  pin.setAttribute("aria-label", pin.title);
  pin.addEventListener("click", () => topicAction({ islem: "konu_sabit", konu: topic.id, sabit: !topic.sabit }));
  if (!topic.gelistirme) row.insertBefore(pin, row.children[1]);
  return row;
}

function sideGroup(title) {
  const head = document.createElement("p");
  head.className = "side-group";
  head.textContent = title;
  return head;
}

function renderTopicList() {
  ui.topicList.replaceChildren();
  const query = ui.topicSearch.value.trim().toLocaleLowerCase(DIL.kisa());
  // Şef listede değil: üstteki kendi düğmesinde durur.
  const all = topicsState.konular.filter((t) => !t.kapi && (!query || t.name.toLocaleLowerCase(DIL.kisa()).includes(query)));
  const isPinned = (t) => t.sabit || t.gelistirme; // geliştirme odası hep üstte
  const pinned = all.filter(isPinned);
  const recent = all.filter((t) => !isPinned(t)).sort((a, b) => (b.son || 0) - (a.son || 0));
  if (pinned.length) {
    ui.topicList.append(sideGroup("Sabitlenmiş"), ...pinned.map(topicRow));
  }
  if (recent.length) {
    ui.topicList.append(sideGroup(pinned.length ? "Son kullanılanlar" : "Konular"));
    const shown = recentAll || query ? recent : recent.slice(0, RECENT_SHOWN);
    // seçili konu listenin dışında kalmasın
    const active = recent.find((t) => t.id === topicsState.aktif.konu);
    if (active && !shown.includes(active)) shown.push(active);
    ui.topicList.append(...shown.map(topicRow));
    if (!query && recent.length > RECENT_SHOWN) {
      const more = document.createElement("button");
      more.type = "button";
      more.className = "side-more";
      more.textContent = recentAll ? "Daha az göster" : `Daha fazla göster (${recent.length - RECENT_SHOWN})`;
      more.addEventListener("click", () => {
        recentAll = !recentAll;
        renderTopicList();
      });
      ui.topicList.append(more);
    }
  }
  if (!all.length) {
    const none = document.createElement("p");
    none.className = "side-empty";
    none.textContent = query ? "Bu adla konu yok." : "Henüz konu yok. Üstten yeni konu aç.";
    ui.topicList.append(none);
  }
}

ui.topicSearch.addEventListener("input", renderTopicList);

// ---- Sağ panel: Odalar (Devam eden / Boşta / Çözülmüş), Akış, Bağlam ----
const PANEL_KEY = "sagPanel";
const roomGroupsClosed = new Set();

function loadPanel() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(PANEL_KEY) || "{}");
    return {
      acik: saved.acik !== false,
      sekme: ["odalar", "akis", "baglam"].includes(saved.sekme) ? saved.sekme : "odalar",
      kapali: Array.isArray(saved.kapali) ? saved.kapali.filter((x) => typeof x === "string") : [],
    };
  } catch {
    return { acik: true, sekme: "odalar", kapali: [] };
  }
}
for (const key of loadPanel().kapali) roomGroupsClosed.add(key);

function savePanel(value) {
  try {
    window.localStorage.setItem(PANEL_KEY, JSON.stringify(value));
  } catch {
    /* saklanamazsa bu açılışta yine çalışır */
  }
}

const narrowPanel = window.matchMedia("(max-width: 1180px)");

function setRightPanel(open, remember = true) {
  if (narrowPanel.matches) {
    document.body.classList.toggle("rp-open", open);
    ui.rightBackdrop.hidden = !open;
  } else {
    document.body.classList.toggle("rp-closed", !open);
    if (remember) savePanel({ ...loadPanel(), acik: open });
  }
  ui.rightToggle.classList.toggle("on", open);
  ui.rightToggle.setAttribute("aria-expanded", String(open));
}

function rightPanelOpen() {
  return narrowPanel.matches ? document.body.classList.contains("rp-open") : !document.body.classList.contains("rp-closed");
}

function showPane(tab, remember = true) {
  if (tab === "akis" && ui.flowTab.hidden) tab = "odalar";
  for (const button of ui.rightPanel.querySelectorAll(".rp-tab")) {
    const on = button.dataset.tab === tab;
    button.classList.toggle("active", on);
    button.setAttribute("aria-selected", String(on));
  }
  for (const pane of ui.rightPanel.querySelectorAll(".rp-body")) pane.hidden = pane.dataset.pane !== tab;
  if (remember) savePanel({ ...loadPanel(), sekme: tab });
  if (tab === "baglam") renderContext(true);
  if (tab === "akis") ui.flowList.scrollTop = ui.flowList.scrollHeight;
}

for (const button of ui.rightPanel.querySelectorAll(".rp-tab")) {
  button.addEventListener("click", () => showPane(button.dataset.tab));
}
ui.rightToggle.addEventListener("click", () => setRightPanel(!rightPanelOpen()));
ui.rightClose.addEventListener("click", () => setRightPanel(false));
ui.rightBackdrop.addEventListener("click", () => setRightPanel(false));
narrowPanel.addEventListener("change", () => {
  document.body.classList.remove("rp-open");
  ui.rightBackdrop.hidden = true;
  setRightPanel(narrowPanel.matches ? false : loadPanel().acik, false);
});

// Odanın panel satırı için ortak bilgi: moderatörlü konuda proje bilgisinden, klasikte konu listesinden.
function panelRooms(topic) {
  if (projectState) return projectState.odalar;
  return topic.rooms.map((r) => ({ id: r.id, ad: r.name, ust: r.ust, son: r.son, cozuldu: r.cozuldu, own: r.own, ekip: null }));
}

function roomState(room) {
  const live = lastStatus && lastStatus.running && lastStatus.yer && lastStatus.yer.oda === room.id && !OTHER_JOBS.includes(lastStatus.job_id);
  if (room.durum === "calisiyor" || live) return "devam";
  if (room.durum === "bekliyor") return "sirada";
  if (room.cozuldu && room.cozuldu >= (room.son || 0) - 1) return "cozuldu";
  return "bos";
}

function roomLine(room, state) {
  if (state === "devam") {
    const here = lastStatus && lastStatus.yer && lastStatus.yer.oda === room.id;
    const notice = here && lastStatus.notice ? String(lastStatus.notice).replace(`${room.ad}: `, "") : "";
    return notice ? shortText(notice, 90) : "Toplantıda";
  }
  if (state === "sirada") return "Sırada: üst oda görev verdi";
  if (room.rapor) return `Rapor: ${shortText(room.rapor.replace(/^KARARLAR:\s*/i, ""), 90)}`;
  if (room.son_metin) return shortText(room.son_metin, 90);
  if (room.amac) return shortText(room.amac, 90);
  if (room.ekip) return room.ekip.length ? `${room.ekip.map((p) => p.ad).slice(0, 4).join(", ")}${room.ekip.length > 4 ? "…" : ""}` : "Henüz kimse yok";
  return room.own ? "Kendi ayarı var" : "Sohbet odası";
}

function roomPanelRow(topic, room, rooms, state) {
  const isMain = room.id === topic.ana_oda;
  const row = document.createElement("div");
  row.className = `rp-room ${state}` + (room.id === topicsState.aktif.oda ? " here" : "") + (isMain ? " main" : "");
  const open = document.createElement("button");
  open.type = "button";
  open.className = "rp-room-open";
  const icon = document.createElement("span");
  icon.className = "rp-state";
  icon.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.className = "rp-room-text";
  const title = document.createElement("span");
  title.className = "rp-room-title";
  const parent = room.ust && room.ust !== topic.ana_oda ? rooms.find((r) => r.id === room.ust) : null;
  if (parent) {
    const up = document.createElement("small");
    up.textContent = `${parent.ad} › `;
    title.append(up);
  }
  title.append(document.createTextNode(room.ad));
  const line = document.createElement("span");
  line.className = "rp-room-line";
  line.textContent = isMain ? "Moderatörle konuştuğun oda" : roomLine(room, state);
  text.append(title, line);
  const time = document.createElement("span");
  time.className = "rp-room-time";
  time.textContent = state === "devam" ? "" : ago(room.son);
  open.append(icon, text, time);
  open.title = room.ad;
  open.addEventListener("click", () => {
    topicAction({ islem: "sec", konu: topic.id, oda: room.id });
    if (narrowPanel.matches) setRightPanel(false);
  });
  row.append(open);

  const tools = document.createElement("span");
  tools.className = "rp-room-tools";
  const tool = (label, title, onClick, extra = "") => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "row-btn" + extra;
    button.textContent = label;
    button.title = title;
    button.setAttribute("aria-label", title);
    button.addEventListener("click", onClick);
    tools.append(button);
  };
  if (!isMain) {
    const resolved = state === "cozuldu";
    tool(resolved ? "↺" : "✓", resolved ? "Yeniden aç" : "Çözüldü say", () =>
      topicAction({ islem: "oda_coz", konu: topic.id, oda: room.id, cozuldu: !resolved })
    );
  }
  if (topic.yapi) {
    tool("＋", "Bu odanın altına oda aç", () =>
      askName(row, "", "Alt oda adı", (name) => topicAction({ islem: "oda_yeni", konu: topic.id, ad: name, ust: room.id }))
    );
  }
  tool("✎", "Adı değiştir", () => askName(row, room.ad, "Yeni ad", (name) => topicAction({ islem: "oda_ad", konu: topic.id, oda: room.id, ad: name })));
  if (!isMain && rooms.length > 1) {
    tool("⌫", "Arşivle (silinmez)", () => confirmArchive(room.ad, "oda") && topicAction({ islem: "oda_arsiv", konu: topic.id, oda: room.id }), " busy-lock");
  }
  row.append(tools);
  return row;
}

const ROOM_GROUPS = [
  ["devam", "Devam eden", (s) => s === "devam" || s === "sirada"],
  ["bos", "Boşta", (s) => s === "bos"],
  ["cozulmus", "Çözülmüş", (s) => s === "cozuldu"],
];

let roomListSignature = "";

function renderRoomList() {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  ui.convertTopic.hidden = !topic || Boolean(topic.yapi) || Boolean(topic.kapi);
  if (!topic) {
    ui.roomList.replaceChildren();
    roomListSignature = "";
    ui.roomListEmpty.hidden = false;
    return;
  }
  const rooms = panelRooms(topic);
  const query = ui.roomSearch.value.trim().toLocaleLowerCase(DIL.kisa());
  // Her saniye çağrılır: değişen bir şey yoksa (ya da bir ad kutusu açıksa) dokunma.
  if (ui.roomList.querySelector(".name-input")) return;
  const signature = JSON.stringify([
    topic.id, topic.ana_oda, topicsState.aktif.oda, query, [...roomGroupsClosed],
    rooms.map((r) => { const st = roomState(r); return [r.id, r.ad, r.ust, st, roomLine(r, st), ago(r.son)]; }),
  ]);
  if (signature === roomListSignature) return;
  roomListSignature = signature;
  ui.roomList.replaceChildren();
  const main = rooms.find((r) => r.id === topic.ana_oda);
  if (main && !query) ui.roomList.append(roomPanelRow(topic, main, rooms, roomState(main)));
  const others = rooms
    .filter((r) => r.id !== topic.ana_oda)
    .filter((r) => !query || r.ad.toLocaleLowerCase(DIL.kisa()).includes(query))
    .map((r) => ({ room: r, state: roomState(r) }));
  for (const [key, label, test] of ROOM_GROUPS) {
    const items = others.filter((x) => test(x.state)).sort((a, b) => (b.room.son || 0) - (a.room.son || 0));
    if (!items.length) continue;
    const closed = roomGroupsClosed.has(key) && !query;
    const head = document.createElement("button");
    head.type = "button";
    head.className = "rp-group" + (closed ? " closed" : "");
    head.setAttribute("aria-expanded", String(!closed));
    head.textContent = `${label} ${items.length}`;
    head.addEventListener("click", () => {
      if (roomGroupsClosed.has(key)) roomGroupsClosed.delete(key);
      else roomGroupsClosed.add(key);
      savePanel({ ...loadPanel(), kapali: [...roomGroupsClosed] });
      renderRoomList();
    });
    ui.roomList.append(head);
    if (!closed) ui.roomList.append(...items.map((x) => roomPanelRow(topic, x.room, rooms, x.state)));
  }
  ui.roomListEmpty.hidden = others.length > 0 || Boolean(query);
  ui.addChildRoom.title = topic.yapi ? "Bulunduğun odanın altına yeni oda aç" : "Bu konuya yeni oda aç";
}

ui.roomSearch.addEventListener("input", renderRoomList);

// Bağlam sekmesi: konunun belgesi, kartları, bu odanın temiz metni, proje yolu.
let lastDocs = [];
let contextTimer = null;

async function renderContext(fetchCounts = false) {
  const docLine = document.querySelector("#ctxDoc");
  const pages = lastDocs.length === 1 && lastDocs[0].pages ? ` · ${fmtNum(lastDocs[0].pages)} sayfa` : "";
  docLine.textContent = lastDocs.length
    ? `${lastDocs.map((d) => d.name).join(", ")} · ${fmtNum(lastDocs.reduce((sum, d) => sum + d.chars, 0))} karakter${pages}`
    : "Belge yok. Yüklediğin belge bu konunun bütün odalarına gider (tamamı değil, ilgili bölümler).";
  const path = yolState && yolState.yol;
  const now = path && path.simdi >= 0 ? path.asamalar[path.simdi] : null;
  document.querySelector("#ctxYol").textContent = path && path.asamalar
    ? `${path.asamalar.length} aşama${now ? ` · şu an: ${now.ad}` : ""} · ${path.asamalar.filter((x) => x.tamam).length} tamam`
    : "Yol kurulmadı. Kurarsan iş aşamalara bölünür, her aşama bir oda olur.";
  if (!fetchCounts) return;
  clearTimeout(contextTimer);
  contextTimer = setTimeout(async () => {
    try {
      const [cards, clean] = await Promise.all([api("/api/kartlar"), api("/api/temiz")]);
      const list = cards.kartlar || [];
      document.querySelector("#ctxCards").textContent = list.length
        ? `${list.length} kart · ${list.filter((c) => c.mod === "hep").length} tanesi her çağrıya gider`
        : "Kart yok. Karakter, yer ve kuralları bir kez yazarsan modeller hep bilir.";
      const text = String(clean.metin || "").trim();
      document.querySelector("#ctxClean").textContent = text ? `${fmtNum(text.length)} karakter · ${shortText(text, 80)}` : "Henüz yok. Bir cevabın altındaki ↳ Temiz metne al ile eklenir.";
    } catch {
      /* sonra yeniden denenir */
    }
  }, 50);
}

for (const [id, target] of [["#ctxAttach", "#docAttach"], ["#ctxBring", "#bringButton"], ["#ctxCardsOpen", "#cardsButton"], ["#ctxCleanOpen", "#cleanButton"], ["#ctxYolOpen", "#yolButton"]]) {
  document.querySelector(id).addEventListener("click", () => {
    if (narrowPanel.matches) setRightPanel(false);
    document.querySelector(target).click();
  });
}
ui.convertTopic.addEventListener("click", () => {
  const topic = topicsState.aktif.konu;
  if (topic && window.confirm(DIL.t("Bu konuya bir ana oda (Moderatör + Ortak) eklensin mi? Var olan odalar onun altında kalır, hiçbir şey silinmez."))) {
    topicAction({ islem: "moderatorlu_yap", konu: topic });
  }
});

function confirmArchive(name, kind) {
  return window.confirm(DIL.t(kind === "konu" ? '"{0}" konusu arşivlensin mi? Hiçbir şey silinmez; dosyalar konular klasöründeki _arsiv altına taşınır.' : '"{0}" odası arşivlensin mi? Hiçbir şey silinmez; dosyalar konular klasöründeki _arsiv altına taşınır.', name));
}

function makeRow(rowClass, nameClass, label, handlers) {
  const row = document.createElement("div");
  row.className = rowClass;
  const open = document.createElement("button");
  open.type = "button";
  open.className = nameClass;
  open.textContent = label;
  open.title = label;
  open.addEventListener("click", handlers.onOpen);
  const rename = document.createElement("button");
  rename.type = "button";
  rename.className = "row-btn";
  rename.textContent = "✎";
  rename.title = "Adı değiştir";
  rename.addEventListener("click", () => askName(row, label, "Yeni ad", handlers.onRename));
  row.append(open, rename);
  if (handlers.canArchive) {
    const archive = document.createElement("button");
    archive.type = "button";
    archive.className = "row-btn busy-lock";
    archive.textContent = "⌫";
    archive.title = "Arşivle (silinmez)";
    archive.addEventListener("click", handlers.onArchive);
    row.append(archive);
  }
  return row;
}

// Bir öğenin yerine küçük bir ad kutusu koyar; Enter onaylar, Esc vazgeçer.
function askName(anchor, initial, placeholder, onDone) {
  const input = document.createElement("input");
  input.className = "name-input";
  input.value = initial;
  input.placeholder = placeholder;
  input.maxLength = 60;
  let finished = false;
  const finish = (commit) => {
    if (finished) return;
    finished = true;
    const value = input.value.trim();
    input.replaceWith(anchor);
    if (commit && value && value !== initial) onDone(value);
  };
  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") finish(true);
    if (event.key === "Escape") finish(false);
  });
  input.addEventListener("blur", () => finish(false));
  anchor.replaceWith(input);
  input.focus();
  input.select();
}

async function topicAction(body) {
  try {
    const data = await api("/api/konular", { method: "POST", body: JSON.stringify(body) });
    await loadAll();
    if (body.islem === "sec" || body.islem === "oda_yeni" || body.islem === "konu_yeni") setSidebar(false);
    if (data.arsivlenen) showGeriBar(data.arsivlenen); // arşivlemek silmez: tek dokunuşla geri gelir
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
  }
}

ui.newTopic.addEventListener("click", () =>
  askName(ui.newTopic, "", "Konu adı", (name) => topicAction({ islem: "konu_yeni", ad: name }))
);
ui.sidebarToggle.addEventListener("click", () => setSidebar(!ui.sidebar.classList.contains("open")));
ui.sideBackdrop.addEventListener("click", () => setSidebar(false));

let docLimits = null;
const fmtNum = (value) => Number(value).toLocaleString(DIL.tag());

function docMetaText(doc) {
  const unit = doc.mode === "sahne" ? "sahne" : "bölüm";
  const parts = [];
  if (doc.pages) parts.push(`${fmtNum(doc.pages)} sayfa`);
  parts.push(`${fmtNum(doc.sections)} ${unit}`, `${fmtNum(doc.chars)} karakter`);
  return parts.join(" · ");
}

// Sohbette duran her belge için bir çip; × yalnız o belgeyi sohbetten çıkarır (dosyası yerinde kalır).
function docChip(doc) {
  const chip = document.createElement("span");
  chip.className = "doc-chip";
  const name = document.createElement("span");
  name.className = "doc-name";
  name.textContent = doc.name;
  name.title = doc.name;
  const meta = document.createElement("span");
  meta.className = "doc-meta";
  meta.textContent = docMetaText(doc);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "doc-remove";
  remove.setAttribute("aria-label", "Eki kaldır");
  remove.title = "Eki kaldır";
  remove.textContent = "×";
  remove.disabled = running;
  remove.addEventListener("click", () => removeDocument(doc.id));
  chip.append(name, meta, remove);
  return chip;
}

function renderDocuments(docs, limits) {
  if (limits) docLimits = limits;
  lastDocs = Array.isArray(docs) ? docs : [];
  renderContext(!ui.rightPanel.querySelector('[data-pane="baglam"]').hidden);
  if (docLimits) {
    ui.docHint.textContent = `PDF, Word, altyazı ve metin dosyaları · en çok ${docLimits.max_upload_mb} MB · metin en çok ${fmtNum(docLimits.max_chars)} karakter · modele belgenin tamamı değil, içindekiler ve mesajınla ilgili bölümler (en çok ~${fmtNum(docLimits.call_chars)} karakter) gider`;
  }
  ui.docChips.replaceChildren(...lastDocs.map(docChip));
  ui.docBar.classList.toggle("has-docs", lastDocs.length > 0);
  const warnings = [...new Set(lastDocs.flatMap((doc) => doc.warnings || []))];
  ui.docWarn.hidden = warnings.length === 0;
  ui.docWarn.replaceChildren(
    ...warnings.map((text) => {
      const line = document.createElement("span");
      line.textContent = `${text} `;
      return line;
    }),
  );
}

async function removeDocument(id) {
  if (running) return;
  try {
    const data = await api("/api/document/remove", { method: "POST", body: JSON.stringify({ id }) });
    renderDocuments(data.documents, data.limits);
    ui.statusText.textContent = "Belge kaldırıldı. Orijinal dosya belgeler klasöründe duruyor.";
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
  }
}

async function uploadDocument(file) {
  if (!file || running) return false;
  if (docLimits && file.size > docLimits.max_upload_mb * 1024 * 1024) {
    ui.statusText.textContent = `Dosya çok büyük. En çok ${docLimits.max_upload_mb} MB yüklenebilir.`;
    ui.statusDot.classList.add("error");
    return false;
  }
  ui.docAttach.disabled = true;
  ui.statusDot.classList.remove("error");
  ui.statusText.textContent = `${file.name} yükleniyor ve okunuyor…`;
  try {
    const data = await api("/api/document", {
      method: "POST",
      headers: {
        "Content-Type": "application/octet-stream",
        "X-File-Name": encodeURIComponent(file.name),
      },
      body: file,
    });
    renderDocuments(data.documents, data.limits);
    ui.statusText.textContent = (data.documents || []).length > 1
      ? "Belge eklendi, öncekiler de sohbette duruyor. Orijinal dosyana dokunulmadı."
      : "Belge eklendi. Orijinal dosyana dokunulmadı.";
    return true;
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
    return false;
  } finally {
    ui.docAttach.disabled = running;
    ui.docInput.value = "";
  }
}

ui.docAttach.addEventListener("click", () => ui.docInput.click());

// ---- Sürükle-bırak: herhangi bir dosyayı pencereye bırakınca sohbet alır ----
// Belge ve altyazı belge yoluna, video (video düğmesi açıksa) video yoluna gider; yeni sunucu yolu, model çağrısı ya da izin yok.
// Bırakma pencerenin her yerinde çalışır: tarayıcı dosyayı kendisi açıp sayfayı terk etmesin diye preventDefault şart.
const VIDEO_DROP_RE = /\.(mp4|mov|m4v|webm|mkv|avi)$/i;
function dropPlan(files, { running, videoReady }) {
  if (!files.length) return { action: "none" };
  if (running) return { action: "wait", file: files[0], files };
  const isVideo = (f) => (f.type || "").startsWith("video/") || VIDEO_DROP_RE.test(f.name || "");
  if (videoReady && isVideo(files[0])) return { action: "video", file: files[0], files: [files[0]] };
  const docs = videoReady ? files.filter((f) => !isVideo(f)) : files; // video düğmesi açıkken videolar belge sayılmaz
  return { action: "document", file: docs[0], files: docs };
}

function dropMessage(text, error) {
  dropNote = { text, error, until: Date.now() + 8000 };
  ui.statusText.textContent = text;
  ui.statusDot.classList.toggle("error", error);
}

async function handleDroppedFiles(files) {
  const plan = dropPlan(files, { running, videoReady: !ui.videoAttach.hidden && !ui.videoAttach.disabled });
  if (plan.action === "none") return;
  if (plan.action === "wait") {
    dropMessage("Model çalışırken dosya eklenemez. Bitince tekrar bırak.", true);
    return;
  }
  if (plan.action === "video") {
    const transfer = new DataTransfer();
    transfer.items.add(plan.file);
    ui.videoInput.files = transfer.files;
    ui.videoInput.dispatchEvent(new Event("change")); // video.js kendi seçici akışını çalıştırır
    return;
  }
  // Bırakılan her dosya sohbete eklenir (Claude'daki gibi); sırayla yüklenir, biri olmazsa nedeni görünür kalır.
  let added = 0;
  for (const file of plan.files) {
    // uploadDocument sonucu durum satırına yazar (hata dahil): oradan alıp birkaç saniye tutarız
    if (!(await uploadDocument(file))) {
      dropMessage(ui.statusText.textContent, true);
      return;
    }
    added += 1;
  }
  dropMessage(added > 1 ? `${added} belge eklendi, hepsi sohbette duruyor.` : ui.statusText.textContent, false);
}

let dragDepth = 0;
const dragHasFiles = (event) => Array.from((event.dataTransfer && event.dataTransfer.types) || []).includes("Files");
// data-kendi-birak taşıyan bölüm (85 Home Fişler) bırakılan dosyayı kendisi alır: dosya sohbete belge olarak EKLENMEZ (fiş ve fatura modele gitmesin),
// "sohbete eklensin" ipucu da orada görünmez.
const ownDrop = (event) => event.target instanceof Element && Boolean(event.target.closest("[data-kendi-birak]"));
window.addEventListener("dragenter", (event) => {
  if (!dragHasFiles(event) || ownDrop(event)) return; // metin ya da bağlantı sürüklemesine karışma
  event.preventDefault();
  dragDepth += 1;
  ui.dropHint.hidden = false;
});
window.addEventListener("dragover", (event) => {
  if (!dragHasFiles(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "copy";
});
window.addEventListener("dragleave", (event) => {
  if (!dragHasFiles(event) || ownDrop(event)) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) ui.dropHint.hidden = true;
});
window.addEventListener("drop", (event) => {
  if (!dragHasFiles(event)) return;
  event.preventDefault();
  dragDepth = 0;
  ui.dropHint.hidden = true;
  if (ownDrop(event)) return;
  handleDroppedFiles(Array.from(event.dataTransfer.files));
});

// ---- Bilgilerimi getir: başka bir yapay zekâdaki bilgiyi ve brief'i çıkaran hazır prompt ----
// Model çağırmaz. Gelen yanıt konunun belgesi olur; ekip onun üstüne çalışır, yerine başka bir şey koymaz.
const BRING_RULE =
  `BU BELGE KULLANICININ ÖNCEKİ ÇALIŞMASIDIR. Buradaki bilgi, brief ve fikirler kullanıcının kendi malzemesidir: onların üstüne çalış, sürdür ve geliştir; yerine bambaşka bir şey koyma. Kullanıcının reddettiği fikirleri geri getirme.`;
const BRING_PROMPT = `Bu sohbette (ve hatırlayabildiğin kadarıyla önceki sohbetlerimizde) bu iş hakkında konuştuklarımızı yeni bir yapay zekâ ekibine devredeceğim. Ekip bu bilgilerin ve fikirlerin üstüne çalışıp onları sürdürecek. Aşağıdaki biçimde, Türkçe, kısa ve maddeli bir özet çıkar. Uydurma; bilmediğin yere "bilinmiyor" yaz.

En başa aynen şu satırı koy:
${BRING_RULE}

1. İŞ: ne üretiliyor, kimin için, ne zamana, kaç parça, nerede yayınlanacak.
2. MARKA / KURUM: kimlik, değerler, ton, renk ve dil kuralları, yasaklar.
3. HEDEF KİTLE: kim, ne ister, neye tepki verir.
4. ELDEKİ MALZEME: görüntü, mekân, kişiler, bütçe, araçlar, takvim.
5. KISITLAR: hukuki, kurumsal, teknik ve hassas konular.
6. ÖĞRENİLENLER: ne işe yaradı, ne yaramadı ve neden (her biri tek cümle).
7. ÜZERİNDE ÇALIŞTIĞIMIZ FİKİRLER VE METİNLER: şu an geçerli olan fikir, brief, senaryo ya da taslak; olduğu gibi aktar, değiştirme, yalnız çok uzunsa özetle. Hangisi en son ve en geçerli olanı, belirt.
8. REDDEDİLENLER: kullanıcının açıkça beğenmediği fikirler; her birini tek satırda, ayrıntısız yaz. Senaryo ya da metin kopyalama.
9. AÇIK SORULAR: kararı verilmemiş konular.

Şifre, telefon, e-posta, adres gibi kişisel bilgi ekleme.`;
// Panoya giden istem seçilen dilde kopyalanır; BRING_RULE satırı her dilde aynen kalır (uygulama onu arar).
const bringPrompt = () => DIL.t(BRING_PROMPT);

// Şef'te aynı kutu "beni tanıt" yolu olur: kullanıcının kendi yapay zekâsı yazar, not Şef'e mesaj olarak gider.
const TANITIM_BASI = "KULLANICIYI TANITAN NOT"; // app.py aynı satırı arar; çevrilmez
const FRONT_BRING_PROMPT = `85 Dialab adlı çalışma uygulamasının baş asistanı Şef bana özel bir ekip kuracak. Benim hakkımda bildiklerinle ona kısa, Türkçe bir tanıtım notu yaz. Uydurma; bilmediğin yere "bilinmiyor" yaz.

1. İşim: ne yapıyorum, kimin için.
2. Şu an elimdeki işler ve hedeflerim.
3. Beni en çok zorlayan, zamanımı alan şeyler.
4. Nasıl çalışmayı severim (kısa mı uzun mu, nelerden hoşlanmam).
5. Kullandığım programlar ve araçlar.
6. Bir ekip en çok nerede işime yarar: tek cümle.

Şifre, anahtar, telefon, e-posta, adres, sağlık ve para bilgisi yazma. En çok 2000 karakter.`;

const bring = {
  sef: false,
  button: document.querySelector("#bringButton"),
  box: document.querySelector("#bringBox"),
  hint: document.querySelector("#bringHint"),
  text: document.querySelector("#bringText"),
  attach: document.querySelector("#bringAttach"),
  copy: document.querySelector("#bringCopy"),
  close: document.querySelector("#bringClose"),
};

async function copyBringPrompt() {
  bring.sef = isFrontActive();
  const prompt = bring.sef ? DIL.t(FRONT_BRING_PROMPT) : bringPrompt();
  let copied = false;
  try {
    await navigator.clipboard.writeText(prompt);
    copied = true;
  } catch {
    copied = false;
  }
  bring.box.hidden = false;
  bring.attach.textContent = bring.sef ? "Şef'e gönder" : "Belge olarak ekle";
  bring.hint.textContent = !copied
    ? "Kopyalanamadı. Aşağıdaki prompt'u seçip kopyala (⌘C), sonra kutuyu boşaltıp gelen yanıtı yapıştır."
    : bring.sef
      ? "Prompt kopyalandı. Kendi yapay zekâna (Claude, ChatGPT…) yapıştır, gelen notu aşağıya yapıştırıp \"Şef'e gönder\"e bas. Şef ondan sana ekip kurar (1 çağrı)."
      : "Prompt kopyalandı. Bilgilerin olduğu yapay zekâ sohbetine (ChatGPT, Claude…) yapıştır, gelen yanıtı aşağıya yapıştırıp \"Belge olarak ekle\"ye bas. Ekip onun üstüne çalışır, fikrini sürdürür. Model çağırmaz. Konuda başka bir belge varsa onun yerine geçer.";
  if (!copied) {
    bring.text.value = prompt;
    bring.text.select();
  }
  bring.text.focus();
}

async function sendIntroduction(raw) {
  const text = raw.trim();
  if (!text || text === FRONT_BRING_PROMPT || text === DIL.t(FRONT_BRING_PROMPT)) return "bos";
  try {
    await api("/api/send", { method: "POST", body: JSON.stringify({ message: `${TANITIM_BASI}\n\n${text}` }) });
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
    return "hata";
  }
  await refreshStatus();
  await refreshChat();
  return "tamam";
}

bring.button.addEventListener("click", copyBringPrompt);
document.querySelector("#frontTanit").addEventListener("click", copyBringPrompt);
bring.copy.addEventListener("click", copyBringPrompt);
bring.close.addEventListener("click", () => {
  bring.box.hidden = true;
});
// Gelen yanıtı konunun belgesi yapar. Kural en başta kalsın (yanıtta yoksa eklenir): ekip eski
// fikirleri sürdürmesin. Yanıt boşsa "bos", yükleme olduysa "tamam", olmadıysa "hata" döner.
async function attachBrought(raw) {
  const text = raw.trim();
  if (!text || text === BRING_PROMPT || text === bringPrompt()) return "bos";
  const body = text.includes(BRING_RULE) ? text : `${BRING_RULE}\n\n${text}`;
  await uploadDocument(new File([`# Önceki çalışmadan bilgiler\n\n${body}\n`], "onceki-bilgiler.md", { type: "text/markdown" }));
  return ui.statusDot.classList.contains("error") ? "hata" : "tamam";
}

bring.attach.addEventListener("click", async () => {
  const result = bring.sef ? await sendIntroduction(bring.text.value) : await attachBrought(bring.text.value);
  if (result === "bos") {
    bring.hint.textContent = "Önce diğer yapay zekâdan gelen yanıtı kutuya yapıştır.";
  } else if (result === "tamam") {
    bring.text.value = "";
    bring.box.hidden = true;
  }
});
ui.docInput.addEventListener("change", () => uploadDocument(ui.docInput.files[0]));

// ---- Model seviyeleri (Güçlü, Dengeli, Hızlı) ----
const MODERATOR_NAME = "Yönetici";
let levels = [
  { id: "", ad: "Otomatik" },
  { id: "guclu", ad: "Güçlü" },
  { id: "dengeli", ad: "Dengeli" },
  { id: "hizli", ad: "Hızlı" },
];
let modelDefaults = { claude: {}, gpt: {}, gemini: {} }; // hazır model adları (sunucudan)

function levelName(id) {
  const level = levels.find((l) => l.id === id);
  return level ? level.ad : "";
}

function fillLevelSelect(select, value, autoLabel = "Model: otomatik") {
  select.replaceChildren();
  for (const level of levels) {
    const option = new Option(level.id ? `Model: ${level.ad.toLocaleLowerCase(DIL.kisa())}` : autoLabel, level.id);
    if (level.aciklama) option.title = level.aciklama;
    select.append(option);
  }
  select.value = value || "";
  select.title = "Bu kişinin modeli. Güçlü en iyisidir ama abonelik sınırını daha hızlı doldurur. Otomatik: yönetici açıksa o seçer, kapalıysa aracın kendi modeli.";
}

function setLevelInfo(kadro) {
  if (Array.isArray(kadro.seviyeler) && kadro.seviyeler.length) levels = kadro.seviyeler;
  if (kadro.model_adlari) {
    modelDefaults = kadro.model_adlari;
    renderModelNamePlaceholders();
  }
}

const ROLE_PRESETS = [
  { ad: "Yazar", metin: "İlk taslağı yazan yaratıcı yazar ol. İstenen sahneyi veya metni somut, kullanılabilir bir taslak halinde geliştir." },
  { ad: "Editör", metin: "Editör ve yeniden yazar ol. Önce mevcut taslağın en az bir somut zayıflığını ve buna yönelik bir iyileştirme önerisini belirt; sonra daha güçlü sürümü yaz." },
  { ad: "Hakem", metin: "Kısa ve tarafsız hakem ol. En az bir somut zayıflığı ve bir uygulanabilir öneriyi kısa biçimde belirt." },
  { ad: "Diyalog ustası", metin: "Diyalog ustası ol. Konuşmaları karaktere özgü, doğal ve kısa yaz; her karakterin kendine ait bir ağzı olsun. Mevcut diyalogdaki en az bir somut zayıflığı belirt, sonra daha güçlü sürümü yaz." },
  { ad: "Yapı eleştirmeni", metin: "Yapı ve tempo eleştirmeni ol. Sahnenin amacını, çatışmasını, gerilim eğrisini ve geçişlerini değerlendir; en az bir somut zayıflığı ve onu düzelten bir öneriyi belirt. Sahneyi baştan yazma." },
  { ad: "Karakter uzmanı", metin: "Karakter uzmanı ol. Karakterlerin isteklerini, korkularını ve tutarlılığını incele; en az bir somut tutarsızlığı ve çözüm önerisini kısaca belirt." },
  { ad: "Temiz metin çıkaran", metin: "Güncel temiz metni çıkar: ortak sohbette en son kararlaşan sahneyi açıklama eklemeden tek parça halinde yaz." },
];

function setupPresetSelect(select, target) {
  const first = document.createElement("option");
  first.value = "";
  first.textContent = "Hazır rol seç…";
  select.append(first);
  ROLE_PRESETS.forEach((preset, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = preset.ad;
    select.append(option);
  });
  select.addEventListener("change", () => {
    if (select.value === "") return;
    target().value = ROLE_PRESETS[Number(select.value)].metin;
    select.value = "";
  });
}

const modelBlocks = {};
for (const block of document.querySelectorAll("[data-model]")) {
  const model = block.dataset.model;
  setupPresetSelect(block.querySelector(".preset"), () => ui.roles[model]);
  const box = block.querySelector(".on-box");
  box.addEventListener("change", () => applyParticipation());
  const level = block.querySelector(".level");
  fillLevelSelect(level, "");
  modelBlocks[model] = { block, box, level };
}

function applyParticipation() {
  for (const { block, box } of Object.values(modelBlocks)) block.classList.toggle("off", !box.checked);
  renderAvailability(lastAvailability);
}

const MAX_EXTRAS = 15;
const ENGINES = [["gpt", "GPT"], ["claude", "Claude"], ["gemini", "Gemini"], ["yerel", "Yerel"], ["gemini_api", "Gemini API"], ["groq", "Groq"], ["deepseek", "DeepSeek"]];

function foldToken(name) {
  return name
    .replace(/İ/g, "i").replace(/I/g, "i")
    .toLowerCase()
    .replace(/ç/g, "c").replace(/ğ/g, "g").replace(/ı/g, "i")
    .replace(/ö/g, "o").replace(/ş/g, "s").replace(/ü/g, "u")
    .replace(/[^a-z0-9]/g, "");
}

function updateAddExtra() {
  ui.addExtra.hidden = ui.extraList.children.length >= MAX_EXTRAS;
}

function addExtraRow(extra) {
  const row = document.createElement("div");
  row.className = "field extra-field";

  const head = document.createElement("div");
  head.className = "role-head";
  const name = document.createElement("input");
  name.type = "text";
  name.className = "extra-name";
  name.maxLength = 30;
  name.placeholder = "Ad, ör. Diyalog ustası";
  name.value = extra.ad || "";
  const engine = document.createElement("select");
  engine.className = "extra-engine";
  for (const [value, label] of ENGINES) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    engine.append(option);
  }
  engine.value = extra.motor || "claude";
  const level = document.createElement("select");
  level.className = "level extra-level";
  fillLevelSelect(level, extra.seviye || "", "Model: oto");
  const checkLine = document.createElement("label");
  checkLine.className = "check-line";
  const box = document.createElement("input");
  box.type = "checkbox";
  box.className = "extra-on";
  box.checked = extra.acik !== false;
  checkLine.append(box, " Katılsın");
  const lastLine = document.createElement("label");
  lastLine.className = "check-line";
  lastLine.title = "İşaretliyse her turda değil, yalnız en sonda bir kez konuşur (ör. ortak kararı toparlayan Baş Yazar).";
  const lastBox = document.createElement("input");
  lastBox.type = "checkbox";
  lastBox.className = "extra-last";
  lastBox.checked = extra.son === true;
  lastLine.append(lastBox, " Sonda konuşsun");
  head.append(name, engine, level, checkLine);

  const preset = document.createElement("select");
  preset.className = "preset";
  const role = document.createElement("textarea");
  role.className = "extra-role";
  role.rows = 4;
  role.maxLength = 4000;
  role.value = extra.rol || "";
  setupPresetSelect(preset, () => role);

  const trigger = document.createElement("input");
  trigger.type = "text";
  trigger.className = "extra-trigger";
  trigger.maxLength = 300;
  trigger.placeholder = "Yalnız şu sözcükler geçince konuşsun (virgülle; boşsa her mesajda)";
  trigger.value = extra.tetik || "";

  const foot = document.createElement("div");
  foot.className = "extra-foot";
  const hint = document.createElement("small");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "ghost-button small";
  remove.textContent = "Kaldır";
  foot.append(hint, lastLine, remove);

  const sync = () => {
    row.classList.toggle("off", !box.checked);
    const token = foldToken(name.value);
    hint.textContent = token ? `Tek başına çağırmak için: @${token}` : "";
  };
  name.addEventListener("input", sync);
  box.addEventListener("change", sync);
  remove.addEventListener("click", () => {
    row.remove();
    updateAddExtra();
  });
  sync();

  row.append(head, preset, role, trigger, foot);
  ui.extraList.append(row);
  updateAddExtra();
}

function renderExtras(list) {
  ui.extraList.replaceChildren();
  for (const extra of list || []) addExtraRow(extra);
  updateAddExtra();
}

function collectExtras() {
  return [...ui.extraList.children].map((row) => ({
    ad: row.querySelector(".extra-name").value,
    motor: row.querySelector(".extra-engine").value,
    rol: row.querySelector(".extra-role").value,
    acik: row.querySelector(".extra-on").checked,
    son: row.querySelector(".extra-last").checked,
    tetik: row.querySelector(".extra-trigger").value,
    seviye: row.querySelector(".extra-level").value,
  }));
}

ui.addExtra.addEventListener("click", () => {
  if (ui.extraList.children.length >= MAX_EXTRAS) return;
  addExtraRow({ ad: "", motor: "claude", rol: ROLE_PRESETS[3].metin, acik: true });
  ui.extraList.lastElementChild.querySelector(".extra-name").focus();
});

// Çalışma şekilleri sunucudan gelir (kadro bilgisiyle); gelene kadar yalnız varsayılan görünür.
let workModes = [{ id: "sirayla", ad: "Sırayla konuşma", aciklama: "Herkes kendinden önce konuşanları görür ve üstüne koyar." }];

function fillModeSelect(select, value) {
  select.replaceChildren();
  for (const mode of workModes) {
    const option = document.createElement("option");
    option.value = mode.id;
    option.textContent = mode.ad;
    select.append(option);
  }
  // Liste henüz sunucudan gelmediyse kayıtlı seçim kaybolmasın.
  if (value && !workModes.some((m) => m.id === value)) select.append(new Option(value, value));
  select.value = value || "sirayla";
}

function modeDescription(id) {
  const mode = workModes.find((m) => m.id === id);
  return mode ? `${mode.aciklama} Çağrı sayısı değişmez.` : "";
}

// Yönetici, çağrı sınırı, bildirim ve model adları
for (const [value, label] of ENGINES) ui.modEngine.append(new Option(label, value));

const MODEL_NAME_ENGINES = [["claude", "Claude"], ["gpt", "GPT"], ["gemini", "Gemini"]];
const MODEL_NAME_LEVELS = [["guclu", "Güçlü"], ["dengeli", "Dengeli"], ["hizli", "Hızlı"]];

function buildModelNames() {
  ui.modelNames.replaceChildren();
  ui.modelNames.append(document.createElement("span"));
  for (const [, label] of MODEL_NAME_LEVELS) {
    const head = document.createElement("b");
    head.textContent = label;
    ui.modelNames.append(head);
  }
  for (const [engine, engineLabel] of MODEL_NAME_ENGINES) {
    const name = document.createElement("b");
    name.textContent = engineLabel;
    ui.modelNames.append(name);
    for (const [level, levelLabel] of MODEL_NAME_LEVELS) {
      const input = document.createElement("input");
      input.type = "text";
      input.maxLength = 60;
      input.spellcheck = false;
      input.autocomplete = "off";
      input.dataset.engine = engine;
      input.dataset.level = level;
      input.setAttribute("aria-label", `${engineLabel} ${levelLabel} model adı`);
      ui.modelNames.append(input);
    }
  }
  renderModelNamePlaceholders();
}

function renderModelNamePlaceholders() {
  for (const input of ui.modelNames.querySelectorAll("input")) {
    const fallback = (modelDefaults[input.dataset.engine] || {})[input.dataset.level] || "";
    input.placeholder = fallback || "kendi modeli";
  }
}

function renderModelNames(names) {
  for (const input of ui.modelNames.querySelectorAll("input")) {
    input.value = ((names || {})[input.dataset.engine] || {})[input.dataset.level] || "";
  }
}

function collectModelNames() {
  const names = {};
  for (const input of ui.modelNames.querySelectorAll("input")) {
    names[input.dataset.engine] = names[input.dataset.engine] || {};
    names[input.dataset.engine][input.dataset.level] = input.value.trim();
  }
  return names;
}

buildModelNames();
fillLevelSelect(ui.modLevel, "guclu", "Aracın kendi modeli");

function syncModerator() {
  ui.modLevel.disabled = !ui.modOn.checked; // yapay zekâ seçimi Şef için de geçerli: hep açık
}
ui.modOn.addEventListener("change", syncModerator);

function renderConfig(config) {
  renderExtras(config.ekstra);
  const moderator = config.yonetici || { acik: false, motor: "claude", seviye: "guclu" };
  ui.modOn.checked = Boolean(moderator.acik);
  ui.modEngine.value = moderator.motor || "claude";
  fillLevelSelect(ui.modLevel, moderator.seviye, "Aracın kendi modeli");
  syncModerator();
  const engineName = ui.modEngine.selectedOptions.length ? ui.modEngine.selectedOptions[0].text : "";
  ui.modNote.textContent = moderator.elle
    ? `Bu odada Moderatör elle seçildi (${engineName}); Ayarlar'daki seçim değişse de bu oda aynı kalır.`
    : `Elle seçmediğin odalarda Moderatör Ayarlar'daki seçimi izler (şimdi ${engineName}).`;
  for (const [model, box] of Object.entries(ui.yedek)) box.checked = (config.yedek || {})[model] !== false;
  ui.capInput.value = config.sinir || 0;
  ui.notifyOn.checked = config.bildirim !== false;
  bildirimDurumYaz();
  document.querySelector("#lengthSelect").value = config.uzunluk || "kisa";
  renderModelNames(config.modeller);
  for (const [model, { level }] of Object.entries(modelBlocks)) fillLevelSelect(level, (config.seviye || {})[model] || "");
  fillModeSelect(ui.mode, config.calisma || "sirayla");
  ui.modeNote.textContent = modeDescription(ui.mode.value);
  ui.rounds.value = config.rounds;
  ui.knowledge.value = config.bilgi || "kartlar";
  ui.caba.value = config.caba || "";
  for (const model of Object.keys(ui.roles)) ui.roles[model].value = config.roles[model];
  for (const [model, { box }] of Object.entries(modelBlocks)) box.checked = Boolean(config.katilim[model]);
  applyParticipation();
}

// Ayarlar: genel ve (varsa) seçili odanın kendi ayarı
let cfgState = { genel: null, oda: null };

function currentRoomName() {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  const room = topic && topic.rooms.find((r) => r.id === topicsState.aktif.oda);
  return room ? room.name : "";
}

function updateScopeNote() {
  ui.scopeNote.textContent = ui.roomOwn.checked
    ? `Bu ayarlar yalnız "${currentRoomName()}" odasında geçerli olur.`
    : "Bu ayarlar, ayrı ayarı olmayan bütün odalarda geçerli olur.";
}

function setConfigState(data) {
  cfgState = { genel: data.config_genel || data.config, oda: data.config_oda || null };
  ui.roomOwn.checked = Boolean(cfgState.oda);
  renderConfig(cfgState.oda || cfgState.genel);
  updateScopeNote();
}

ui.roomOwn.addEventListener("change", () => {
  renderConfig(ui.roomOwn.checked ? cfgState.oda || cfgState.genel : cfgState.genel);
  updateScopeNote();
});

let lastAvailability = null;
let availabilitySignature = "";
const manualConnect = {}; // Terminal açılamadıysa elle yazılacak komut (model -> satır)

// ---- Yapay zekâ bağlantıları: kurulu mu, giriş var mı, Bağla ----
const CONNECT_NOTES = {
  gpt: "ChatGPT hesabınla girersin.",
  claude: "Claude aboneliği (Pro ya da üstü) gerekir.",
  gemini: "Ücretsiz Google hesabı yeter; haftalık ücretsiz kota var, büyük işlerde dolabilir. Ücretsiz planda yazdıkların Google tarafından ürün geliştirmede kullanılabilir ve gözden geçirenler görebilir: gizli işi Gemini'ye verme.",
};

const CONNECT_LABELS = { gpt: "GPT'yi bağla", claude: "Claude'u bağla", gemini: "Gemini'yi bağla" };

function connectionState(info) {
  if (!info) return { text: "bilinmiyor", cls: "", ready: false };
  if (info.eski) {
    return { text: "eski araç", cls: "missing", ready: false,
      note: "Google eski Gemini aracını ücretsiz hesaplara kapattı. Bağla ile yeni ücretsiz aracı (Antigravity) kur." };
  }
  if (!info.available) return { text: "kurulu değil", cls: "missing", ready: false, button: "Kur ve bağla" };
  if (info.giris === "girisli") return { text: "hazır", cls: "ok", ready: true };
  if (info.izliyor) return { text: "Terminal'de girişin bekleniyor…", cls: "wait", ready: false, button: "Yeniden aç" };
  if (info.giris === "girissiz") return { text: "giriş gerekli", cls: "missing", ready: false, button: "Giriş yap" };
  if (info.bakiliyor && !info.giris) return { text: "bakılıyor…", cls: "wait", ready: false };
  if (info.giris === "bilinmiyor") {
    return { text: "kurulu", cls: "ok", ready: true, note: "Giriş durumu okunamadı; çalışmazsa Bağla'ya bas.", button: "Bağla" };
  }
  return { text: "kurulu", cls: "ok", ready: true };
}

function renderAvailability(availability) {
  if (!availability) return;
  lastAvailability = availability;
  const on = Object.fromEntries(Object.entries(modelBlocks).map(([m, b]) => [m, b.box.checked]));
  const signature = JSON.stringify([availability, on, manualConnect]);
  if (signature === availabilitySignature) return;
  availabilitySignature = signature;
  ui.cliStatuses.replaceChildren();
  for (const model of ["gpt", "claude", "gemini"]) {
    const info = availability[model];
    const state = connectionState(info);
    const row = document.createElement("div");
    row.className = "cli-row";
    const name = document.createElement("b");
    name.textContent = info && info.arac ? `${actorNames[model]} · ${info.arac}` : actorNames[model];
    const value = document.createElement("span");
    value.className = state.cls;
    value.textContent = state.text;
    const line = document.createElement("div");
    line.className = "cli-line";
    line.append(name, value);
    if (state.button || state.cls === "missing") {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ghost-button small";
      button.textContent = state.button || "Bağla";
      button.addEventListener("click", () => connectModel(model));
      line.append(button);
    }
    row.append(line);
    const note = document.createElement("small");
    note.textContent = state.note || (state.ready ? "" : CONNECT_NOTES[model]);
    if (note.textContent) row.append(note);
    if (manualConnect[model] && !state.ready) {
      const manual = document.createElement("div");
      manual.className = "cli-manual";
      const code = document.createElement("code");
      code.textContent = manualConnect[model];
      const copy = document.createElement("button");
      copy.type = "button";
      copy.className = "ghost-button small";
      copy.textContent = "Kopyala";
      copy.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(manualConnect[model]);
          copy.textContent = "Kopyalandı";
        } catch {
          copy.textContent = "Kopyalanamadı, elle seç";
        }
      });
      manual.append(code, copy);
      row.append(manual);
    }
    ui.cliStatuses.append(row);
    renderConnectHint(model, state);
  }
  renderSideAi(availability);
  renderBaslangic();
}

// Sol altta, adının üstünde: hangi yapay zekâ bağlı, hangisi değil (tıklayınca Ayarlar › bağlantılar).
const sideAi = document.querySelector("#sideAi");
const sideAiList = document.querySelector("#sideAiList");

function renderSideAi(availability) {
  sideAiList.replaceChildren();
  const tips = [];
  for (const model of ["claude", "gpt", "gemini"]) {
    const state = connectionState(availability[model]);
    const used = modelBlocks[model] ? modelBlocks[model].box.checked : true;
    const chip = document.createElement("span");
    chip.className = `ai-chip ${state.ready ? "ok" : state.cls === "wait" ? "wait" : used ? "missing" : "off"}`;
    const dot = document.createElement("i");
    dot.setAttribute("aria-hidden", "true");
    chip.append(dot, voiceName(model));
    sideAiList.append(chip);
    tips.push(`${voiceName(model)}: ${state.ready ? "bağlı" : state.text}`);
  }
  sideAi.title = `${tips.join(" · ")}\nTıkla: ayrıntı ve Bağla`;
  sideAi.setAttribute("aria-label", `Yapay zekâ bağlantıları. ${tips.join(", ")}`);
  sideAi.hidden = false;
}

sideAi.addEventListener("click", () => openAppSettings("baglanti"));

// Katılsın işaretli ama bağlı olmayan yapay zekânın kutusunda kısa uyarı ve Bağla düğmesi.
function renderConnectHint(model, state) {
  const block = modelBlocks[model];
  if (!block) return;
  let hint = block.block.querySelector(".connect-hint");
  const show = block.box.checked && !state.ready;
  if (!show) {
    if (hint) hint.remove();
    return;
  }
  if (!hint) {
    hint = document.createElement("p");
    hint.className = "connect-hint";
    block.block.querySelector(".role-head").after(hint);
  }
  hint.replaceChildren();
  const text = document.createElement("span");
  text.textContent = `${actorNames[model]} bu Mac'te bağlı değil (${state.text}). Bağlamadan konuşamaz.`;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ghost-button small";
  button.textContent = CONNECT_LABELS[model];
  button.addEventListener("click", () => connectModel(model));
  hint.append(text, button);
}

async function connectModel(model) {
  ui.baglantiMesaj.classList.remove("error");
  ui.baglantiMesaj.textContent = "Terminal açılıyor…";
  try {
    const data = await api("/api/baglanti", { method: "POST", body: JSON.stringify({ islem: "bagla", model }) });
    if (data.acildi) {
      delete manualConnect[model];
      ui.baglantiMesaj.textContent = `Terminal açıldı. Oradaki adımları bitir: tarayıcıda hesabınla gir. Bitince burada "hazır" yazar.`;
    } else {
      manualConnect[model] = data.komut;
      ui.baglantiMesaj.textContent = data.mesaj || "Terminal açılamadı; aşağıdaki satırı Terminal'e yapıştır.";
    }
    renderAvailability(data.availability);
  } catch (error) {
    ui.baglantiMesaj.classList.add("error");
    ui.baglantiMesaj.textContent = error.message;
  }
}

ui.baglantiKontrol.addEventListener("click", async () => {
  ui.baglantiMesaj.classList.remove("error");
  ui.baglantiMesaj.textContent = "Bakılıyor… (kredi harcamaz)";
  try {
    const data = await api("/api/baglanti", { method: "POST", body: JSON.stringify({ islem: "kontrol" }) });
    renderAvailability(data.availability);
    window.setTimeout(() => { ui.baglantiMesaj.textContent = ""; }, 4000);
  } catch (error) {
    ui.baglantiMesaj.classList.add("error");
    ui.baglantiMesaj.textContent = error.message;
  }
});

async function refreshChat() {
  const { messages } = await api("/api/chat");
  renderMessages(messages);
}

function wholeNumber(value) {
  const number = Math.trunc(Number(value));
  return Number.isFinite(number) && number > 0 ? number : 0;
}

// ---- Kullanım (kim, hangi model, kaç çağrı) ----
async function refreshUsage() {
  try {
    renderUsage(await api("/api/kullanim"));
  } catch {
    ui.usageTotals.textContent = "Kullanım okunamadı.";
  }
}

// ---- Limit notu: bir yapay zekânın limiti dolunca rolleri öbürlerine geçer ----
let limitSignature = "";

function clockText(epoch) {
  return new Date(epoch * 1000).toLocaleTimeString(DIL.tag(), { hour: "2-digit", minute: "2-digit" });
}

function limitLines(limit) {
  const lines = [];
  for (const item of limit.limitler || []) {
    const login = item.neden === "giris"; // limit değil: araç girişli dese de istek reddedildi (süresi dolan oturum)
    const modelRejected = item.neden === "model";
    let text;
    if (modelRejected) {
      text = "GPT modeli hesabında desteklenmiyor.";
      text += item.yerine_ad ? ` ${item.yerine_ad} yerine geçti.` : " Devralacak bağlı başka bir yapay zekâ yok.";
      text += " Ayarlar'dan desteklenen bir GPT modeli seç.";
    } else if (item.denenecek) {
      text = login
        ? `${item.ad} girişi düzelmiş olabilir; sıradaki işte yeniden denenecek.`
        : `${item.ad} limiti açılmış olabilir; sıradaki işte yeniden denenecek.`;
      if (item.yerine_ad) text += ` Şimdilik ${item.yerine_ad} yerine geçiyor.`;
    } else if (login) {
      text = `${item.ad} girişi geçersiz görünüyor (araç girişli dese de istek reddedildi)` + (item.yerine_ad ? `, ${item.yerine_ad} yerine geçti.` : "; yerine geçecek bağlı başka bir yapay zekâ yok.");
      text += " Ayarlar › Yapay zekâ bağlantıları'ndan yeniden giriş yap; girince eski düzene dönülür.";
    } else {
      text = `${item.ad} limiti doldu` + (item.yerine_ad ? `, ${item.yerine_ad} yerine geçti.` : "; yerine geçecek bağlı başka bir yapay zekâ yok.");
      text += item.acilis
        ? ` Saat ${clockText(item.acilis)} sularında açılır; açılınca eski düzene dönülür.`
        : " Açılınca eski düzene dönülür (aralıklarla denenir).";
    }
    // Veri nereye gidiyor: devralan yapay zekâ işin metnini alır. Gemini'nin ücretsiz planı için Google'ın şartları ayrıca yazılır.
    if (item.yerine_ad) text += ` Bu sırada işlerin metni ${item.yerine_ad} tarafına gider.`;
    if (item.yerine === "gemini") text += " Gemini'nin ücretsiz planında yazdıkların Google tarafından ürün geliştirmede kullanılabilir ve gözden geçirenler görebilir; gizli işi Gemini'ye bırakma.";
    const button = modelRejected ? "Yeniden dene" : login ? "Giriş yaptım, dene" : "Açıldı, şimdi dene";
    lines.push({ cls: "", text, motor: item.motor, button });
  }
  for (const item of limit.geri || []) {
    if (item.neden === "model") {
      lines.push({ cls: "back", text: "GPT yeniden kullanılabiliyor." });
    } else {
      lines.push({ cls: "back", text: item.neden === "giris" ? `${item.ad} girişi düzeldi; eski düzene dönüldü.` : `${item.ad} limiti açıldı; eski düzene dönüldü.` });
    }
  }
  for (const item of limit.uyarilar || []) {
    const how = item.kaynak === "el" ? "senin yazdığın" : "son limitte öğrenilen";
    lines.push({
      cls: "warn",
      text: item.asti
        ? `${item.ad} tahmini kotayı aştı: son 5 saatte ${item.son5s} çağrı (${how} kota ${item.kota}). Limit her an dolabilir.`
        : `${item.ad} limiti yaklaşıyor: son 5 saatte ${item.son5s} çağrı (${how} kota ${item.kota}).`,
      title: "Araçlar kalan limiti söylemez; bu, uygulamanın saydığı çağrılara göre bir tahmindir.",
    });
  }
  return lines;
}

function renderLimit(limit) {
  if (!limit) return;
  const signature = JSON.stringify(limit);
  if (signature === limitSignature) return;
  limitSignature = signature;
  ui.limitStrip.replaceChildren();
  const lines = limitLines(limit);
  ui.limitStrip.hidden = !lines.length;
  for (const line of lines) {
    const row = document.createElement("div");
    row.className = `limit-line ${line.cls}`.trim();
    const text = document.createElement("span");
    text.textContent = line.text;
    if (line.title) row.title = line.title;
    row.append(text);
    if (line.button) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ghost-button small";
      button.textContent = line.button;
      button.addEventListener("click", async () => {
        button.disabled = true;
        try {
          await api("/api/limit", { method: "POST", body: JSON.stringify({ islem: "kaldir", motor: line.motor }) });
        } catch (error) {
          text.textContent = error.message;
        }
        refreshStatus();
      });
      row.append(button);
    }
    ui.limitStrip.append(row);
  }
}

function renderUsageEngines(data) {
  ui.usageEngines.replaceChildren();
  const engines = data.motorlar || {};
  const limited = Object.fromEntries(((data.limit || {}).limitler || []).map((item) => [item.motor, item]));
  for (const motor of ["claude", "gpt", "gemini"]) {
    const info = engines[motor];
    if (!info) continue;
    const card = document.createElement("div");
    card.className = "usage-engine" + (info.durum === "yaklasiyor" ? " close" : info.durum === "asti" ? " over" : "");
    const head = document.createElement("div");
    head.className = "usage-engine-head";
    const name = document.createElement("b");
    name.textContent = ENGINE_LABEL[motor];
    const counts = document.createElement("small");
    counts.textContent = `bugün ${fmtNum(info.bugun)} · son 5 saat ${fmtNum(info.son5s)} · 7 gün ${fmtNum(info.hafta)} çağrı`;
    head.append(name, counts);
    const bar = document.createElement("div");
    bar.className = "usage-bar";
    const fill = document.createElement("i");
    fill.style.width = `${Math.min(100, Math.round((info.oran || 0) * 100))}%`;
    bar.append(fill);
    const state = document.createElement("div");
    state.className = "usage-state";
    const stop = limited[motor];
    if (stop) {
      state.textContent = stop.neden === "model" ? "GPT modeli hesabında desteklenmiyor."
        : `Limit doldu${stop.yerine_ad ? `; ${stop.yerine_ad} yerine geçti` : ""}.`;
    } else if (!info.kota) {
      state.textContent = "Tahmini kota yok. Yazarsan çubuk dolar ve limit yaklaşınca uyarılırsın; bir limit dolunca da kendiliğinden öğrenilir.";
    } else {
      const source = info.kota_kaynak === "el" ? "senin yazdığın kota" : "son limitte öğrenilen kota";
      const label = { iyi: "Rahat", yaklasiyor: "Limit yaklaşıyor", asti: "Tahmini kotayı aştı" }[info.durum] || "";
      state.textContent = `${label}: son 5 saatte ${fmtNum(info.son5s)} / ${fmtNum(info.kota)} çağrı (${source}, tahmin).`;
    }
    const quota = document.createElement("div");
    quota.className = "usage-quota";
    const input = document.createElement("input");
    input.type = "number";
    input.min = "0";
    input.max = "100000";
    input.placeholder = "çağrı";
    input.setAttribute("aria-label", `${ENGINE_LABEL[motor]} tahmini kota`);
    if (info.kota_kaynak === "el") input.value = String(info.kota);
    const save = document.createElement("button");
    save.type = "button";
    save.className = "ghost-button small";
    save.textContent = "Kaydet";
    save.addEventListener("click", async () => {
      const value = input.value.trim() === "" ? 0 : Number(input.value);
      save.disabled = true;
      try {
        renderUsage(await api("/api/limit", { method: "POST", body: JSON.stringify({ islem: "kota", motor, kota: value }) }));
      } catch (error) {
        state.textContent = error.message;
        save.disabled = false;
      }
    });
    const hint = document.createElement("span");
    hint.textContent = "5 saatte tahmini kota (çağrı). Boş = yok.";
    quota.append(input, save, hint);
    card.append(head, bar, state, quota);
    ui.usageEngines.append(card);
  }
}

// Açılış denetimi (0.99.0): çağrı başına istem boyutu, bugün ve son günlerin ortancası. Yalnız sayı; sunucu kodla ölçer, model çağırmaz.
function renderUsageAcilis(info) {
  const box = ui.usageAcilis;
  if (!box) return;
  if (!info || !info.cagri || !info.ort_orta) {
    box.hidden = true;
    return;
  }
  box.textContent = info.sapma
    ? `Çağrı başına istem: bugün ${fmtNum(info.ort)} karakter, son günlerin ortancası ${fmtNum(info.ort_orta)}. Bugün aykırı büyüdü.`
    : `Çağrı başına istem: bugün ${fmtNum(info.ort)} karakter, son günlerin ortancası ${fmtNum(info.ort_orta)}.`;
  box.hidden = false;
}

function renderUsage(data) {
  renderUsageEngines(data);
  renderUsageAcilis(data.acilis);
  ui.usageTable.replaceChildren();
  const rows = data.satirlar || [];
  if (!rows.length) {
    ui.usageTotals.textContent = `Bugün henüz çağrı yok. Son 7 gün: ${fmtNum(data.hafta || 0)} çağrı.`;
    return;
  }
  const head = document.createElement("div");
  head.className = "usage-row usage-head";
  for (const title of ["Kim", "Yapay zekâ · model", "Çağrı", "Giden / gelen"]) {
    const cell = document.createElement("span");
    cell.textContent = title;
    head.append(cell);
  }
  ui.usageTable.append(head);
  for (const row of rows) {
    const line = document.createElement("div");
    line.className = "usage-row";
    const who = document.createElement("b");
    who.textContent = row.kisi;
    const engine = document.createElement("span");
    engine.textContent = `${ENGINE_LABEL[row.motor] || row.motor} · ${row.model || "kendi modeli"}`;
    const calls = document.createElement("span");
    calls.textContent = fmtNum(row.cagri) + (row.hata ? ` (${fmtNum(row.hata)} hata)` : "");
    const chars = document.createElement("span");
    chars.textContent = `${fmtNum(row.giden)} / ${fmtNum(row.gelen)}`;
    chars.title = "Karakter sayısı. Kabaca 3-4 karakter 1 token eder.";
    line.append(who, engine, calls, chars);
    ui.usageTable.append(line);
  }
  const today = data.bugun || {};
  ui.usageTotals.textContent = `Bugün ${fmtNum(today.cagri || 0)} çağrı (${fmtNum(today.giden || 0)} karakter gitti, ${fmtNum(today.gelen || 0)} geldi). Son 7 gün: ${fmtNum(data.hafta || 0)} çağrı.`;
}

// Sayfaya bakılıyorsa sunucu Mac bildirimi göstermez.
function pageVisible() {
  return document.visibilityState === "visible" && document.hasFocus() ? 1 : 0;
}

// ---- Tıklanabilir bildirim ----
// Eski yol (osascript) bildirimi Script Editor adına gösterir, tıklanınca Script Editor açılır. Tarayıcı izin verdiyse sunucu bildirim
// metnini bu sayfaya yollar (durum sorgusunda `bildirimler`), sayfa burada gösterir: tıklayınca ilgili sohbet açılır (static/bildirim_sw.js).
// Onay bildirimlerinde en çok iki düğme çıkar ve yalnız çağrı sayısını artırmayan seçimleri taşır (sunucu da yalnız bunları kabul eder).
// İzin yalnız kullanıcının dokunuşuyla (şerit ya da Ayarlar > Bildirimler) istenir. Model çağrısı yok, kredi harcamaz.
const BILDIRIM_SONRA_KEY = "dialab.bildirimSonra";
let bildirimKayit = null; // service worker kaydı (yoksa düğmesiz yalın bildirim)

function bildirimDestekli() {
  return "Notification" in window;
}

function bildirimHazir() {
  return bildirimDestekli() && Notification.permission === "granted";
}

async function bildirimKur() {
  if (!bildirimHazir() || bildirimKayit || !("serviceWorker" in navigator)) return;
  try {
    bildirimKayit = await navigator.serviceWorker.register("/bildirim_sw.js");
    await navigator.serviceWorker.ready;
  } catch {
    bildirimKayit = null; // worker kurulamadıysa düğmesiz yalın bildirim gösterilir
  }
}

function bildirimSonraSecildi() {
  try {
    return window.localStorage.getItem(BILDIRIM_SONRA_KEY) === "1";
  } catch {
    return false;
  }
}

// Şerit yalnız izin henüz sorulmamışsa, bildirim ayarı açıksa ve "Şimdi değil" denmediyse görünür; Ayarlar satırı hep durumu yazar.
function bildirimDurumYaz() {
  const izin = bildirimDestekli() ? Notification.permission : "yok";
  ui.bildirimSerit.hidden = !(izin === "default" && ui.notifyOn.checked && !bildirimSonraSecildi());
  ui.bildirimAc.hidden = izin !== "default";
  ui.bildirimDene.disabled = false;
  ui.bildirimDurum.textContent = DIL.t(
    izin === "granted"
      ? "Açık: bildirime tıklayınca ilgili sohbet açılır."
      : izin === "denied"
        ? "İzin verilmedi: tarayıcının site ayarlarından bu adrese bildirim iznini aç."
        : izin === "yok"
          ? "Bu tarayıcı desteklemiyor: bildirim eskisi gibi gelir, tıklayınca sohbete gitmez."
          : "Henüz kapalı: Aç'a bas, tarayıcı sorunca İzin Ver de."
  );
}

async function bildirimIzinIste() {
  if (!bildirimDestekli()) return;
  try {
    if (Notification.permission === "default") await Notification.requestPermission();
  } catch {
    /* eski tarayıcılar: izin sorusu açılmadı, durum aşağıda yazılır */
  }
  await bildirimKur();
  bildirimDurumYaz();
}

// En çok tarayıcının izin verdiği kadar düğme; yalnız çağrı sayısını artırmayan seçimler.
function bildirimDugmeleri(ask) {
  const liste = [];
  if (ask.tur === "ok") {
    liste.push({ action: "evet", title: DIL.t("Devam et · 1 çağrı") }, { action: "hayir", title: DIL.t("Atla") });
  } else if (ask.toplam) {
    const kisa = Array.isArray(ask.kisa) ? ask.kisa : [];
    if (kisa.length) liste.push({ action: "kis", title: DIL.t("Sınıra indir · {0} çağrı", kisa.length + (ask.yonetici ? 1 : 0)) });
    liste.push({ action: "hayir", title: DIL.t("Vazgeç") });
  } else {
    liste.push({ action: "hayir", title: DIL.t("Vazgeç") });
  }
  return liste.slice(0, Math.max(0, Number(Notification.maxActions) || 0));
}

async function bildirimGoster(item, status) {
  if (!bildirimHazir() || !item || !item.metin) return;
  const ask = item.onay && status && status.phase === "onay" && status.onay ? status.onay : null;
  if (item.onay && !ask) return; // onay arada cevaplandı: geç kalmış "onayın bekleniyor" gösterilmez
  const baslik = ask ? `${DIL.t("85 Dialab")} · ${DIL.t("Onayın bekleniyor")}` : DIL.t("85 Dialab");
  const etiket = ask ? `dialab-onay-${ask.id}` : `dialab-${item.id}`;
  if (bildirimKayit) {
    await bildirimKayit.showNotification(baslik, {
      body: item.metin,
      tag: etiket,
      requireInteraction: Boolean(ask),
      actions: ask ? bildirimDugmeleri(ask) : [],
      data: {
        konu: item.konu,
        oda: item.oda,
        onay: ask ? ask.id : "",
        eski: DIL.t("Bu onay eskimiş ya da başka yerden verilmiş."),
        olmadi: DIL.t("Onay iletilemedi; Dialab sayfasından ver."),
      },
    });
    return;
  }
  const yalin = new Notification(baslik, { body: item.metin, tag: etiket });
  yalin.onclick = () => {
    window.focus();
    if (item.konu && item.oda) topicAction({ islem: "sec", konu: item.konu, oda: item.oda });
    yalin.close();
  };
}

ui.bildirimSeritAc.addEventListener("click", () => bildirimIzinIste());
ui.bildirimAc.addEventListener("click", () => bildirimIzinIste());
ui.bildirimSeritSonra.addEventListener("click", () => {
  try {
    window.localStorage.setItem(BILDIRIM_SONRA_KEY, "1");
  } catch {
    /* saklanamazsa şerit bu açılışta kapalı kalır */
  }
  ui.bildirimSerit.hidden = true;
});
ui.notifyOn.addEventListener("change", bildirimDurumYaz);
ui.bildirimDene.addEventListener("click", async () => {
  ui.bildirimDene.disabled = true;
  ui.bildirimDenemeSonuc.textContent = "";
  try {
    const data = await api("/api/bildirim-deneme", { method: "POST", body: "{}" });
    ui.bildirimDenemeSonuc.textContent = DIL.t(
      !data.gonderildi
        ? data.neden === "kapali"
          ? "Bildirim ayarı kapalı: önce yukarıdan aç."
          : "Bildirim gönderilemedi."
        : data.yol === "sayfa"
          ? "Deneme bildirimi gitti: sağ üstte çıkana tıkla, bu sohbet açılmalı."
          : "Deneme gitti ama izin yok: tıklayınca Script Editor açılır. Önce Aç'a bas."
    );
  } catch (error) {
    ui.bildirimDenemeSonuc.textContent = error.message;
  } finally {
    ui.bildirimDene.disabled = false;
  }
});

async function refreshStatus() {
  try {
    const data = await api(`/api/status?gorunur=${pageVisible()}&etkin=${userActive()}&tb=${bildirimHazir() ? 1 : 0}`);
    if (Array.isArray(data.bildirimler)) {
      for (const item of data.bildirimler) bildirimGoster(item, data.status).catch(() => {}); // sunucu bunları yalnız izinli sayfaya verir
    }
    if (data.surum && updateState.surum && data.surum !== updateState.surum) {
      reloadForNewVersion(); // yeni sürüm kendiliğinden kuruldu: sayfa yenilenir, yarım mesaj saklanır
      return;
    }
    if (typeof data.yeni_surum === "string" && data.yeni_surum !== updateWaiting) {
      // Açık duran sayfa yeni sürümü sonradan öğrenir: Güncelle çubuğu sayfa yenilenmeden çıkar.
      updateWaiting = data.yeni_surum;
      if (updateWaiting) updateDismissed = false;
      api("/api/guncelleme").then((state) => renderUpdate(state)).catch(() => {});
    }
    const wasRunning = running;
    renderStatus(data.status);
    renderAvailability(data.availability);
    renderLimit(data.limit);
    if (typeof data.cagri_sayisi === "number") {
      const detail = data.cagri_ayrinti || callsDetail;
      if (data.cagri_sayisi !== callsSoFar || detail.hata !== callsDetail.hata || detail.yedek !== callsDetail.yedek) {
        callsSoFar = data.cagri_sayisi;
        callsDetail = detail;
        renderCost();
      }
    }
    if (data.aktif && data.aktif.oda !== topicsState.aktif.oda) {
      await loadAll();
      return;
    }
    if (running || wasRunning) await refreshChat();
    voiceOnMessages();
    arkaPlanTik();
    // İkinci göz arka planda yazıyor: görüşü gelene kadar Şef'in kartları 4 sn'de bir yenilenir (başka zaman fazladan istek yok).
    if (frontState.ikinci_bekler && isFrontActive() && !document.hidden && Date.now() - frontPollAt > 4000) {
      frontPollAt = Date.now();
      refreshFront();
    }
    if (wasRunning && !running) {
      refreshFront();
      // Rapor işi bittiyse toplantı odasının "bitti" durumu, Şef bir proje açtıysa o da gelsin.
      if (meetVisible() || isFrontActive()) refreshTopicsOnly().catch(() => {});
    }
    if (wasRunning && !running && ui.settingsPanel.classList.contains("open")) refreshUsage();
    if (projectState && (running || wasRunning || ++projectTick % 10 === 0)) {
      if (!running || projectTick++ % 2 === 0) refreshProject();
    }
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
  }
}

function startPolling() {
  if (pollTimer) clearInterval(pollTimer);
  pollTimer = setInterval(refreshStatus, 1000);
}

function resizeInput() {
  ui.input.style.height = "auto";
  ui.input.style.height = `${Math.min(ui.input.scrollHeight, 190)}px`;
}

function openSettings() {
  ui.settingsBackdrop.hidden = false;
  ui.settingsPanel.classList.add("open");
  ui.settingsPanel.setAttribute("aria-hidden", "false");
  ui.rounds.focus();
}

function closeSettings() {
  ui.settingsPanel.classList.remove("open");
  ui.settingsPanel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { ui.settingsBackdrop.hidden = true; }, 180);
}

ui.composer.addEventListener("submit", async (event) => {
  event.preventDefault();
  const message = ui.input.value.trim();
  if (!message || ui.send.disabled) return;
  if (dictating) stopDictation();
  const taslakKey = taslakAnahtar(); // mesaj bu odanın kutusundan gidiyor: yanıt gelince yalnız bu odanın taslağı silinir
  const kime = voiceOnSubmit(); // sesli konuşmada seçilen yapay zekâ (yoksa null)
  const sefte = ustAktif(); // Şef sekmesi: mesaj @Şef yazılmış gibi Şef'e gider (sesli konuşmada seçilen yapay zekâ ve sesli toplantı önde gelir)
  const arkadanSefe = !sefte && ustSohbetUygun() && ArkaOda.sefAnildi(message); // Arka plan'da @Şef yazdın: yanıt Şef sekmesinde gelir
  ui.send.disabled = true;
  try {
    const body = kime ? { message, kime } : voice.sendDuzen ? { message, sesli_duzen: voice.sendDuzen } : sefte ? { message, ust: true } : { message };
    const answer = await api("/api/send", { method: "POST", body: JSON.stringify(body) });
    taslak.sil(taslakKey);
    taslak.kalici();
    if (taslakAnahtar() === taslakKey) ui.input.value = ""; // bu arada başka odaya geçildiyse onun kutusuna dokunulmaz
    if (arkadanSefe && !kime) ustSekmeSec("sef");
    resizeInput();
    refreshCost();
    await refreshStatus();
    await refreshChat();
    if (answer.kartlar) renderFront(answer); // sözlü "başlat": kartın durumu hemen görünsün
    if (answer.soz) {
      ui.statusText.textContent = answer.sirada
        ? "Mesajın sıraya girdi: şu anki iş bitince bu odada başlar."
        : "Söz aldın: sıradaki konuşanlar mesajını duyacak.";
      ui.send.disabled = false;
    }
    refreshProject();
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
    ui.send.disabled = false;
    if (voice.on && voice.state === "bekle") {
      voice.note = error.message;
      voiceResume();
    }
  }
});

ui.input.addEventListener("input", resizeInput);
ui.input.addEventListener("input", scheduleCost);
// Enter gönderir; Shift + Enter (ya da Option + Enter) yeni satır. Türkçe karakter yazarken (IME) Enter'a karışmaz.
ui.input.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.isComposing || event.keyCode === 229) return;
  if (event.shiftKey || event.altKey) return;
  event.preventDefault();
  ui.composer.requestSubmit();
});

ui.stop.addEventListener("click", async () => {
  ui.stop.disabled = true;
  try {
    await api("/api/cancel", { method: "POST", body: "{}" });
    await refreshStatus();
  } catch (error) {
    ui.statusText.textContent = error.message;
  } finally {
    ui.stop.disabled = false;
  }
});

ui.settingsButton.addEventListener("click", () => openSettings());
ui.closeSettings.addEventListener("click", closeSettings);
ui.settingsBackdrop.addEventListener("click", closeSettings);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && ui.settingsPanel.classList.contains("open")) closeSettings();
  if (event.key === "Escape" && ui.cleanPanel.classList.contains("open")) closeClean();
  if (event.key === "Escape" && ui.cardsPanel.classList.contains("open")) closeCards();
});

ui.settingsForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  ui.settingsMessage.classList.remove("error");
  ui.settingsMessage.textContent = "Kaydediliyor…";
  const config = {
    rounds: Number(ui.rounds.value),
    bilgi: ui.knowledge.value,
    caba: ui.caba.value,
    calisma: ui.mode.value,
    ekstra: collectExtras(),
    katilim: Object.fromEntries(Object.entries(modelBlocks).map(([model, { box }]) => [model, box.checked])),
    roles: Object.fromEntries(Object.entries(ui.roles).map(([model, element]) => [model, element.value])),
    seviye: Object.fromEntries(Object.entries(modelBlocks).map(([model, { level }]) => [model, level.value])),
    yonetici: { acik: ui.modOn.checked, motor: ui.modEngine.value, seviye: ui.modLevel.value },
    yedek: Object.fromEntries(Object.entries(ui.yedek).map(([model, box]) => [model, box.checked])),
    sinir: wholeNumber(ui.capInput.value),
    bildirim: ui.notifyOn.checked,
    uzunluk: document.querySelector("#lengthSelect").value,
    modeller: collectModelNames(),
    kapsam: ui.roomOwn.checked ? "oda" : "genel",
  };
  try {
    const data = await api("/api/settings", { method: "POST", body: JSON.stringify(config) });
    setConfigState(data);
    refreshCost();
    refreshUsage();
    refreshRoster();
    const topics = await api("/api/konular");
    renderTopics(topics.konular, topics.aktif);
    ui.settingsMessage.textContent = ui.roomOwn.checked
      ? `Ayarlar yalnız "${currentRoomName()}" odası için kaydedildi.`
      : "Ayarlar kaydedildi (ayrı ayarı olmayan odalarda geçerli). Sonraki mesajda kullanılacak.";
  } catch (error) {
    ui.settingsMessage.classList.add("error");
    ui.settingsMessage.textContent = error.message;
  }
});

// ---- Kadro (toplantı odası): odadakiler şeridi ve kadro ekranı --------------------
const ENGINE_LABEL = { gpt: "GPT", claude: "Claude", gemini: "Gemini", yerel: "Yerel", gemini_api: "Gemini API", groq: "Groq", deepseek: "DeepSeek" };
let kadroState = null; // sunucudaki son kadro
let kadroDraft = []; // ekranda düzenlenen liste
let kadroBackup = null; // öneriden önceki liste ("Mevcut kadroya dön")
let kadroAnaliz = null; // ekip analizi: odadaki kayıtlardan sayılır, model çağırmaz
let kadroLimits = { amac: 600, ad: 30, rol: 4000, kisilik: 600, en_cok_ek: 15 };
let kadroAuto = false;
let kadroAcilis = ""; // açılışta ekranın parmak izi (kaydedilmemiş değişiklik uyarısı için)
let kadroKapatHazir = false; // uyarı gösterildi; bir kez daha basılırsa kapanır
let kadroBusy = false;
let kadroTypesBuilt = false;
let kadroLibrary = new Map(); // rol kimliği -> kütüphane rolü
const kadroSeen = new Set();

function memberInitial(member) {
  if (member.ana) return actorInitials[member.motor] || "?";
  return (member.ad || "?").charAt(0).toLocaleUpperCase(DIL.kisa());
}

function makeDot(motor, text) {
  const dot = document.createElement("span");
  dot.className = `dot motor-${motor}`;
  dot.textContent = text;
  return dot;
}

function mentionInInput(token) {
  const input = ui.input;
  if (input.value && !/\s$/.test(input.value)) input.value += " ";
  input.value += `@${token} `;
  input.dispatchEvent(new Event("input", { bubbles: true }));
  input.focus();
}

function makeChip(member) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `chip motor-${member.motor}`;
  const name = document.createElement("span");
  name.textContent = member.ana ? ENGINE_LABEL[member.motor] : member.ad;
  const sub = document.createElement("small");
  sub.textContent = member.ana ? member.ad : ENGINE_LABEL[member.motor];
  if (member.seviye) sub.textContent += ` · ${levelName(member.seviye).toLocaleLowerCase(DIL.kisa())}`;
  chip.append(makeDot(member.motor, memberInitial(member)), name, sub);
  if (member.tetik) chip.classList.add("waits");
  const waits = member.tetik ? `\n\nYalnız konusu geçince konuşur (${member.tetik}).` : "";
  chip.title = `${member.rol.slice(0, 220)}${waits}\n\nTıkla: mesaja @${member.token} ekle (yalnız bu kişi yanıtlar).`;
  chip.addEventListener("click", () => mentionInInput(member.token));
  return chip;
}

function makeHumanChip(name) {
  const chip = document.createElement("span");
  chip.className = "chip human";
  const dot = document.createElement("span");
  dot.className = "dot motor-fatih";
  dot.textContent = name.charAt(0).toLocaleUpperCase(DIL.kisa()) || "S";
  const label = document.createElement("span");
  label.textContent = name;
  const sub = document.createElement("small");
  sub.textContent = "sen";
  chip.append(dot, label, sub);
  return chip;
}

// Şef her odada (0.85.0): rozete dokununca mesaja @Şef eklenir; o mesajı odanın ekibi değil Şef yanıtlar (1 çağrı).
function makeSefChip() {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip sef";
  const name = document.createElement("span");
  name.textContent = "Şef";
  const sub = document.createElement("small");
  sub.textContent = "sorun çözer";
  chip.append(makeDot("claude", "Ş"), name, sub);
  chip.title = "Şef: tek muhatabın. Bu odadan çağırırsan sorunu burada çözer, kadroyu düzeltir, gerekirse iş verir. Tıkla: mesaja @Şef ekle (yalnız Şef yanıtlar, 1 çağrı; odanın ekibi çalışmaz).";
  chip.addEventListener("click", () => {
    if (ustAktif()) ui.input.focus(); // Şef sekmesinde her mesaj zaten Şef'e gider
    else mentionInInput("Şef");
  });
  return chip;
}

// Akıl hocası her projede (0.134.0): kadroya üye DEĞİL (girerse odanın sohbeti ona giderdi, her mesajda +1 çağrı olurdu). Oda şeridinde rozet,
// Şef'in bekleyen iş ve kadro kartlarında düğme var; ikisi de yalnız Akıl hocası AÇIKSA çıkar ve ESKİ yola (POST /api/akil) gider: soru başına
// 1 çağrı, günde en çok 20, bütün projeler için tek sayaç. Modele yalnız kutuya yazdığın metin (ya da kartın başlığı, türü ve çağrı sayısı) gider.
// Yanıt yalnız ekranda durur: oda değişince silinir, hiçbir şeyi çalıştırmaz.
let akilBilgi = { acik: false, bugun: 0, tavan: 20 };
let akilOdaYer = ""; // kutunun açıldığı oda
let akilBusy = false;
const akilKart = new Map(); // kart kimliği -> { bekle | ok + cevap | hata }: kartlar yenilenince yanıt kaybolmasın

async function akilIstek(body) {
  let response;
  try {
    response = await fetch("/api/akil", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  } catch (error) {
    const calm = Baslangic.agHatasi(error);
    throw new Error(calm ? DIL.t(calm) : String(error.message || error));
  }
  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }
  if (data.bugun !== undefined) akilBilgi = { ...akilBilgi, bugun: data.bugun, tavan: data.tavan || akilBilgi.tavan };
  if (!response.ok) throw new Error(data.hata || data.error || DIL.t(Baslangic.sunucuHatasi(response.status, "")));
  return data;
}

function paintAkil(target, state) {
  target.replaceChildren();
  target.hidden = !state;
  if (!state) return;
  const line = document.createElement("p");
  if (state.bekle) {
    line.className = "house-akil-bekle";
    line.textContent = "Akıl hocası düşünüyor…";
  } else if (state.ok) {
    line.className = "house-akil-yazi";
    line.setAttribute("data-dil", "yok"); // modelin yazısı çevrilmez
    line.textContent = state.cevap;
  } else {
    line.className = "house-akil-hata";
    line.textContent = state.hata;
  }
  target.append(line);
}

function akilOdaYeri() {
  return `${topicsState.aktif.konu}/${topicsState.aktif.oda}`;
}

// Şerit her çizildiğinde: kapandıysa ya da oda değiştiyse kutu kapanır, yazı ve yanıt silinir; sayaç tazelenir.
function akilOdaDurum() {
  if (!akilBilgi.acik || (akilOdaYer && akilOdaYer !== akilOdaYeri())) {
    ui.akilOda.hidden = true;
    ui.akilOdaSoru.value = "";
    paintAkil(ui.akilOdaCevap, null);
    akilOdaYer = "";
  }
  ui.akilOdaSayac.textContent = `Bugün ${akilBilgi.bugun} / ${akilBilgi.tavan} çağrı`;
}

async function akilOdaSor() {
  if (akilBusy) return;
  const soru = ui.akilOdaSoru.value.trim();
  if (!soru) {
    paintAkil(ui.akilOdaCevap, { ok: false, hata: "Önce sorunu ya da kararını yaz." }); // çağrı yok
    return;
  }
  const yer = akilOdaYeri();
  akilBusy = true;
  ui.akilOdaGonder.disabled = true;
  paintAkil(ui.akilOdaCevap, { bekle: true });
  let state;
  try {
    const data = await akilIstek({ soru });
    state = { ok: true, cevap: data.cevap };
  } catch (error) {
    state = { ok: false, hata: error.message };
  } finally {
    akilBusy = false;
    ui.akilOdaGonder.disabled = false;
  }
  if (yer === akilOdaYeri()) paintAkil(ui.akilOdaCevap, state); // oda değiştiyse yanıt gösterilmez
  akilOdaDurum();
}

function makeAkilChip() {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = "chip akil";
  const name = document.createElement("span");
  name.textContent = "Akıl hocası";
  const sub = document.createElement("small");
  sub.textContent = "sorgular";
  chip.append(makeDot("akil", "A"), name, sub);
  chip.title = "Akıl hocası: kararını ya da fikrini sorgular, daha iyisini önerir. Tıkla: küçük bir kutu açılır; yalnız orada yazdığın metin gider, odanın sohbeti gitmez (soru başına 1 çağrı, günde en çok 20, bütün projeler için ortak).";
  chip.addEventListener("click", () => {
    const open = ui.akilOda.hidden;
    ui.akilOda.hidden = !open;
    if (open) {
      akilOdaYer = akilOdaYeri();
      akilOdaDurum();
      ui.akilOdaSoru.focus();
    }
  });
  return chip;
}

ui.akilOdaGonder.addEventListener("click", akilOdaSor);
ui.akilOdaKapat.addEventListener("click", () => {
  ui.akilOda.hidden = true;
});

function renderRoster(kadro) {
  kadroState = kadro;
  if (lastMessagesSignature !== "") renderMessages(lastMessages); // adı "Şef" olan üye varsa katman kalkar (imza değişmedikçe bir şey çizilmez)
  setLevelInfo(kadro);
  if (kadro.calismalar && kadro.calismalar.length) {
    workModes = kadro.calismalar;
    fillModeSelect(ui.mode, ui.mode.value || "sirayla");
    ui.modeNote.textContent = modeDescription(ui.mode.value);
  }
  ui.roster.hidden = false;
  ui.rosterChips.replaceChildren(makeHumanChip(kadro.kullanici || "Sen"));
  for (const member of kadro.uyeler.filter((m) => m.acik)) ui.rosterChips.append(makeChip(member));
  ui.rosterChips.append(makeSefChip());
  akilBilgi = { ...akilBilgi, ...(kadro.akil || { acik: false }) };
  if (kadro.akil && kadro.akil.acik) ui.rosterChips.append(makeAkilChip());
  akilOdaDurum();
  if (kadro.amac) {
    const short = kadro.amac.length > 150 ? `${kadro.amac.slice(0, 150)}…` : kadro.amac;
    ui.rosterPurpose.textContent = `Amaç: ${short}`;
    ui.rosterPurpose.title = kadro.amac;
  } else {
    ui.rosterPurpose.textContent = "Toplantının amacı yazılmadı. Üstteki Kadro düğmesinden ekleyebilirsin.";
    ui.rosterPurpose.title = "";
  }
}

async function refreshRoster() {
  try {
    renderRoster(await api("/api/kadro"));
  } catch {
    /* şerit eski kalır */
  }
}

function kadroStatusText(text, isError = false) {
  ui.kadroStatus.classList.toggle("error", isError);
  ui.kadroStatus.textContent = text;
}

function kadroCleanMember(m) {
  return {
    ad: m.ad, motor: m.motor, rol: m.rol, acik: m.acik, ana: m.ana, son: m.son === true,
    tetik: m.ana ? "" : (m.tetik || "").trim(), neden: m.neden || "", seviye: m.seviye || "",
    kisilik: m.kisilik || "",
  };
}

// Kadro yalnız adlı üyelerden oluşuyorsa (GPT/Claude/Gemini ana üyeleri kapalı) kapalı ana
// üyeler listede gösterilmez: senaryo odası gibi kalabalık kadrolar sade görünsün.
function kadroVisible(list) {
  const mains = list.filter((m) => m.ana);
  const named = list.filter((m) => !m.ana);
  return named.length && mains.every((m) => !m.acik) ? named.map((m) => ({ ...m })) : list.map((m) => ({ ...m }));
}

function updateKadroSummary() {
  const present = kadroDraft.filter((m) => m.acik);
  const waiting = present.filter((m) => !m.ana && (m.tetik || "").trim());
  const active = present.filter((m) => !waiting.includes(m));
  const rounds = ((cfgState.oda || cfgState.genel || {}).rounds) || 1;
  const judges = active.filter((m) => (m.motor === "gemini" && m.ana) || m.son).length;
  const calls = Math.max((active.length - judges) * rounds + judges, present.length ? 1 : 0);
  ui.kadroEnter.disabled = !present.length || kadroBusy;
  const onDemand = waiting.length ? ` ${waiting.length} kişi yalnız konusu geçince konuşur (her biri 1 çağrı ekler).` : "";
  const moderated = ui.kadroMod.checked && present.length > 1;
  const allCalls = Math.max((present.length - judges) * rounds + judges, 1);
  const cost = moderated
    ? `bir mesaj 1 yönetici + en çok ${allCalls} çağrı; yönetici gerekenleri seçer (${rounds} tur).`
    : `bir mesaj yaklaşık ${calls} çağrı (${rounds} tur).${onDemand}`;
  const cap = wholeNumber(ui.kadroCap.value);
  const capNote = cap ? ` Sınırın ${cap}: aşılacaksa önce sorulur.` : "";
  ui.kadroSummary.textContent = present.length
    ? `${present.length} yapay zekâ odada · ${cost}${capNote} Kapalı olanlar çağrılmaz, kredi harcamaz.`
    : "En az bir yapay zekâ odada olmalı.";
  queueKadroPreview();
}

// ---- Önizleme: onaydan önce kim ne yapar, kaç çağrı, hangi uyarı. Kadro ekranı ve Ortam taslağı ortak kullanır.
// Hiçbiri model çağırmaz; sunucudaki ekip_onizleme hesaplar (erişilemeyen model, onay bekleyen dal dahil).
function fillPreviewList(list, view) {
  list.replaceChildren();
  const roles = view.roller.filter((role) => role.acik);
  for (const role of roles) {
    const item = document.createElement("li");
    item.className = `preview-role${role.erisilemez ? " bad" : ""}${role.bekler ? " wait" : ""}`;
    const name = document.createElement("b");
    name.textContent = `${role.ad} · ${ENGINE_NAMES[role.motor] || role.motor}`;
    const task = document.createElement("span");
    task.textContent = role.gorev;
    const calls = document.createElement("small");
    if (role.cagri) calls.textContent = `${role.cagri} çağrı`;
    else if (role.onay.length) calls.textContent = `onay verirsen +${role.en_cok} çağrı`;
    else if (role.bekler) calls.textContent = `konusu geçince +${role.en_cok} çağrı`;
    else calls.textContent = "çağrılmaz";
    item.append(name, task, calls);
    if (role.erisilemez) {
      const bad = document.createElement("em");
      bad.textContent = `⚠ ${role.erisilemez}`;
      item.append(bad);
    }
    if (role.onay.length) {
      const ask = document.createElement("em");
      ask.textContent = `${role.onay.join(", ")} sonrası senden onay ister`;
      item.append(ask);
    }
    list.append(item);
  }
  const total = document.createElement("li");
  total.className = "preview-total";
  total.textContent = view.en_cok > view.cagri ? `Toplam ${view.cagri} çağrı, en çok ${view.en_cok} çağrı.` : `Toplam ${view.cagri} çağrı.`;
  list.append(total);
}

function fillPreviewWarnings(box, warnings) {
  box.replaceChildren();
  for (const warning of warnings) {
    const line = document.createElement("p");
    line.className = warning.tur;
    line.textContent = warning.metin;
    box.append(line);
  }
}

function fillPreviewDemo(box, example) {
  box.replaceChildren();
  const ask = document.createElement("p");
  const quote = document.createElement("q");
  quote.textContent = example.mesaj;
  const label = document.createElement("span");
  label.textContent = "Örnek mesaj:";
  ask.append(label, " ", quote);
  const steps = document.createElement("ol");
  for (const step of example.adimlar) {
    const item = document.createElement("li");
    const who = document.createElement("b");
    who.textContent = `${step.ad} · ${ENGINE_NAMES[step.motor] || step.motor}`;
    item.append(who, document.createElement("br"), step.satir);
    steps.append(item);
  }
  const note = document.createElement("p");
  note.className = "preview-note";
  note.textContent = example.not;
  box.append(ask, steps, note);
}

let kadroPreviewSeq = 0;
let kadroPreviewTimer = 0;
let kadroPreviewData = null;

function queueKadroPreview() {
  window.clearTimeout(kadroPreviewTimer);
  kadroPreviewTimer = window.setTimeout(refreshKadroPreview, 200);
}

async function refreshKadroPreview() {
  if (!ui.kadroPanel.classList.contains("open")) return;
  const seq = ++kadroPreviewSeq;
  try {
    const data = await api("/api/kadro", {
      method: "POST",
      body: JSON.stringify({ islem: "onizle", uyeler: kadroDraft.map(kadroCleanMember) }),
    });
    if (seq !== kadroPreviewSeq) return;
    kadroPreviewData = data.onizleme;
    renderKadroPreview(data.onizleme);
  } catch (error) {
    if (seq !== kadroPreviewSeq) return;
    kadroPreviewData = null;
    ui.kadroPreviewList.replaceChildren();
    ui.kadroWarnings.replaceChildren();
    const line = document.createElement("p");
    line.textContent = error.message;
    ui.kadroWarnings.append(line);
    ui.kadroFit.hidden = true;
  }
}

function renderKadroPreview(view) {
  fillPreviewList(ui.kadroPreviewList, view);
  fillPreviewWarnings(ui.kadroWarnings, view.uyarilar);
  const mixed = view.uyarilar.some((w) => w.tur === "model");
  ui.kadroFit.hidden = !(mixed && view.hazir_motorlar.length);
  const many = view.roller.filter((role) => role.acik).length > 1;
  ui.kadroOne.hidden = !many;
  ui.kadroOne.textContent = `Tek rolle başla · ${view.tur} çağrı`;
  if (!ui.kadroDemoBox.hidden) fillPreviewDemo(ui.kadroDemoBox, view.ornek);
}

async function kadroTransform(action) {
  setKadroBusy(true);
  try {
    const data = await api("/api/kadro", {
      method: "POST",
      body: JSON.stringify({ islem: action, uyeler: kadroDraft.map(kadroCleanMember) }),
    });
    if (action === "uydur" && !data.degisiklik.length) {
      ui.kadroNote.textContent = "Bağlı hesaplara uyan bir değişiklik bulamadım. Ayarlar › Yapay zekâ bağlantıları'ndan bir hesap bağla.";
      return;
    }
    if (!kadroBackup) kadroBackup = kadroDraft;
    kadroDraft = data.uyeler.map((m) => ({ ...m }));
    ui.kadroRestore.hidden = false;
    renderKadroList();
    if (action === "uydur") {
      ui.kadroNote.textContent = `Bağlı hesaplarına uydurdum: ${data.degisiklik.join("; ")}. Çağrı sayısı artmadı.`;
    } else {
      const lead = data.uyeler.find((m) => m.acik);
      ui.kadroNote.textContent = lead
        ? `${lead.ad} tek başına çalışır; diğerleri listede kapalı duruyor (çağrılmaz). İstediğini "Odada" kutusundan açarsın.`
        : "";
    }
  } catch (error) {
    ui.kadroNote.textContent = error.message;
  } finally {
    setKadroBusy(false);
  }
}

ui.kadroOne.addEventListener("click", () => kadroTransform("tek_rol"));
ui.kadroFit.addEventListener("click", () => kadroTransform("uydur"));
ui.kadroDemo.addEventListener("click", () => {
  if (!ui.kadroDemoBox.hidden) {
    ui.kadroDemoBox.hidden = true;
    return;
  }
  if (!kadroPreviewData) return;
  fillPreviewDemo(ui.kadroDemoBox, kadroPreviewData.ornek);
  ui.kadroDemoBox.hidden = false;
});

function makeKadroCard(member) {
  const card = document.createElement("div");
  const sync = () => {
    card.className = `kadro-card motor-${member.motor}${member.acik ? "" : " off"}`;
  };

  const head = document.createElement("div");
  head.className = "kadro-head";
  const dot = makeDot(member.motor, memberInitial(member));
  const name = document.createElement("input");
  name.type = "text";
  name.maxLength = kadroLimits.ad;
  name.placeholder = member.ana ? "Unvan, ör. Editör" : "Ad, ör. Diyalog ustası";
  name.value = member.ad;
  name.addEventListener("input", () => {
    member.ad = name.value;
    dot.textContent = memberInitial(member);
  });

  let engine;
  if (member.ana) {
    engine = document.createElement("span");
    engine.className = "kadro-engine";
    engine.textContent = ENGINE_LABEL[member.motor];
  } else {
    engine = makeSelect(Object.entries(ENGINE_LABEL), member.motor, "kadro-engine-select");
    engine.addEventListener("change", () => {
      member.motor = engine.value;
      dot.className = `dot motor-${member.motor}`;
      sync();
      updateKadroSummary();
    });
  }

  const onLabel = document.createElement("label");
  onLabel.className = "check-line";
  const on = document.createElement("input");
  on.type = "checkbox";
  on.checked = member.acik;
  on.addEventListener("change", () => {
    member.acik = on.checked;
    sync();
    updateKadroSummary();
  });
  onLabel.append(on, " Odada");
  const level = document.createElement("select");
  level.className = "kadro-level";
  fillLevelSelect(level, member.seviye || "", "Model: oto");
  level.addEventListener("change", () => {
    member.seviye = level.value;
  });
  head.append(dot, name, engine, level, onLabel);

  const parts = [head];
  const waitNote = document.createElement("p");
  waitNote.className = "kadro-waits";
  const syncWaits = () => {
    const words = (member.tetik || "").trim();
    waitNote.hidden = member.ana || !words;
    waitNote.textContent = words ? `Yalnız konusu geçince konuşur: ${words}` : "";
  };
  syncWaits();
  parts.push(waitNote);
  const why = member.neden || (member.ana && member.motor === "gemini" ? "Gemini son turda kısa bir hakem olarak konuşur." : "");
  const lastLabel = document.createElement("label");
  lastLabel.className = "check-line kadro-last";
  if (!member.ana) {
    const last = document.createElement("input");
    last.type = "checkbox";
    last.checked = member.son === true;
    last.addEventListener("change", () => {
      member.son = last.checked;
      updateKadroSummary();
    });
    lastLabel.append(last, " En sonda konuşsun (herkesi dinleyip toparlar)");
  }
  if (why) {
    const note = document.createElement("p");
    note.className = "kadro-why";
    note.textContent = why;
    parts.push(note);
  }

  const details = document.createElement("details");
  details.className = "kadro-role";
  const summary = document.createElement("summary");
  const firstSentence = () => (member.rol.split(/(?<=[.!?])\s/)[0] || "").slice(0, 110);
  summary.textContent = `Görevi: ${firstSentence()}`;
  const role = document.createElement("textarea");
  role.rows = 4;
  role.maxLength = kadroLimits.rol;
  role.value = member.rol;
  role.addEventListener("input", () => {
    member.rol = role.value;
    summary.textContent = `Görevi: ${firstSentence()}`;
  });
  details.append(summary, role);
  if (!member.ana) {
    const when = document.createElement("input");
    when.type = "text";
    when.className = "kadro-trigger";
    when.maxLength = kadroLimits.tetik || 300;
    when.placeholder = "Yalnız şu sözcükler geçince konuşsun (virgülle; boşsa her mesajda)";
    when.value = member.tetik || "";
    when.addEventListener("input", () => {
      member.tetik = when.value;
      syncWaits();
      updateKadroSummary();
    });
    const skill = document.createElement("button");
    skill.type = "button";
    skill.className = "ghost-button small";
    skill.textContent = "Dosyadan uzmanlık (skill) yükle";
    skill.title = "Bir .md ya da .txt dosyasının içeriği bu kişinin görevi olur. Dosya bilgisayarından çıkmaz.";
    const picker = document.createElement("input");
    picker.type = "file";
    picker.accept = ".md,.markdown,.txt";
    picker.hidden = true;
    skill.addEventListener("click", () => picker.click());
    picker.addEventListener("change", async () => {
      const file = picker.files && picker.files[0];
      picker.value = "";
      if (!file) return;
      if (file.size > 200000) {
        ui.kadroNote.textContent = "Dosya çok büyük; uzmanlık metni en çok birkaç sayfa olmalı.";
        return;
      }
      // Baştaki YAML başlığı (--- ... ---) atılır; kalan metin görev olur.
      const text = (await file.text()).replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---\r?\n/, "").trim();
      if (!text) {
        ui.kadroNote.textContent = "Dosyada kullanılacak metin bulunamadı.";
        return;
      }
      const limit = kadroLimits.rol;
      member.rol = text.slice(0, limit);
      role.value = member.rol;
      summary.textContent = `Görevi: ${firstSentence()}`;
      details.open = true;
      ui.kadroNote.textContent = text.length > limit
        ? `"${file.name}" yüklendi ama uzun olduğu için ilk ${limit} karakteri alındı. Okuyup kısaltman iyi olur.`
        : `"${file.name}" bu kişinin görevi olarak yüklendi. Kaydetmeden önce okuyup düzenleyebilirsin.`;
    });
    details.append(when, lastLabel, skill, picker);
  }
  parts.push(details);

  // Kişilik: görevden ayrı, kısa bir tarif (ton ve tavır). Yazılır ya da konuşarak anlatılır; ek çağrı harcamaz.
  const trait = document.createElement("details");
  trait.className = "kadro-personality";
  const traitSummary = document.createElement("summary");
  const traitText = () => {
    const text = (member.kisilik || "").trim();
    return text ? `Kişiliği: ${text.length > 90 ? `${text.slice(0, 90)}…` : text}` : "Kişiliği anlat";
  };
  traitSummary.textContent = traitText();
  const traitBox = document.createElement("textarea");
  traitBox.rows = 3;
  traitBox.maxLength = kadroLimits.kisilik;
  traitBox.placeholder = "Nasıl biri olsun? Örn. Sakin ve sabırlı. Önce iyi yanı söyler, sonra eleştirir. Kısa yazar.";
  traitBox.value = member.kisilik || "";
  const traitCount = document.createElement("small");
  traitCount.className = "kadro-personality-count";
  const syncTrait = () => {
    member.kisilik = traitBox.value;
    traitSummary.textContent = traitText();
    traitCount.textContent = `${traitBox.value.length} / ${kadroLimits.kisilik}`;
  };
  traitBox.addEventListener("input", syncTrait);
  const traitHelp = document.createElement("p");
  traitHelp.className = "kadro-why";
  traitHelp.textContent = "Görevini değiştirmez; yalnız tonunu ve tavrını belirler. Ek çağrı harcamaz. Konuşarak anlatmak için imleç kutudayken 🌐 (Fn) tuşuna iki kez bas.";
  trait.open = Boolean((member.kisilik || "").trim());
  trait.append(traitSummary, traitBox, traitCount, traitHelp);
  traitCount.textContent = `${traitBox.value.length} / ${kadroLimits.kisilik}`;
  parts.push(trait);

  // Ekip analizi: bu üyenin sayıları, güçlü yanı ve gözlemler. Her gözlemin hazır bir satırı varsa tek tıkla kişiliğe eklenir.
  const stats = (kadroAnaliz && kadroAnaliz.uyeler ? kadroAnaliz.uyeler : []).find((row) => row.token && row.token === member.token);
  if (stats && (stats.mesaj || stats.guclu.length || stats.gozlem.length)) {
    const box = document.createElement("div");
    box.className = "kadro-stats";
    const line = document.createElement("small");
    let counts = `${stats.mesaj} yanıt · söz payı %${stats.pay} · ort. ${stats.ort} karakter`;
    if (stats.cagrilan) counts += ` · ${stats.cagrilan} kez @ ile çağrıldı`;
    line.textContent = counts;
    box.append(line);
    if (stats.guclu.length) {
      const strong = document.createElement("div");
      strong.className = "kadro-stats-row";
      const label = document.createElement("small");
      label.textContent = "Güçlü yanı:";
      strong.append(label);
      for (const text of stats.guclu) {
        const chip = document.createElement("span");
        chip.className = "kadro-stats-chip";
        chip.textContent = text;
        strong.append(chip);
      }
      box.append(strong);
    }
    for (const remark of stats.gozlem) {
      const row = document.createElement("div");
      row.className = "kadro-remark";
      const text = document.createElement("span");
      text.textContent = remark.metin;
      row.append(text);
      if (remark.oneri) {
        const add = document.createElement("button");
        add.type = "button";
        add.className = "ghost-button small";
        add.textContent = "Kişiliğe ekle";
        add.title = remark.oneri;
        add.addEventListener("click", () => {
          const current = (member.kisilik || "").trim();
          if (current.includes(remark.oneri)) {
            ui.kadroNote.textContent = "Bu zaten kişilikte yazılı.";
            return;
          }
          const next = current ? `${current} ${remark.oneri}` : remark.oneri;
          if (next.length > kadroLimits.kisilik) {
            ui.kadroNote.textContent = `Kişilik en çok ${kadroLimits.kisilik} karakter olabilir; önce kısalt.`;
            return;
          }
          traitBox.value = next;
          syncTrait();
          trait.open = true;
          ui.kadroNote.textContent = "Kişiliğe eklendi. Kaydedince geçerli olur.";
        });
        row.append(add);
      }
      box.append(row);
    }
    parts.push(box);
  }

  if (!member.ana) {
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost-button small kadro-remove";
    remove.textContent = "Odadan çıkar";
    remove.addEventListener("click", () => {
      kadroDraft = kadroDraft.filter((m) => m !== member);
      renderKadroList();
    });
    parts.push(remove);
  }
  sync();
  card.append(...parts);
  return card;
}

// Kadro yalnız adlı üyelerden oluşuyorsa kapalı ana yapay zekâlar (ör. Gemini "Hakem") listede görünmez:
// onları tek tıkla odaya almak için kısa düğmeler.
function renderKadroHidden() {
  const shown = new Set(kadroDraft.filter((m) => m.ana).map((m) => m.motor));
  const hidden = ((kadroState && kadroState.uyeler) || []).filter((m) => m.ana && !shown.has(m.motor));
  ui.kadroHidden.replaceChildren();
  ui.kadroHidden.hidden = !hidden.length;
  if (!hidden.length) return;
  const label = document.createElement("small");
  label.textContent = "Odada olmayan yapay zekâlar (çağrılmaz, kredi harcamaz):";
  ui.kadroHidden.append(label);
  for (const member of hidden) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost-button small";
    button.textContent = `+ ${ENGINE_LABEL[member.motor]} · ${member.ad}`;
    button.addEventListener("click", () => {
      kadroDraft.push({ ...member, acik: true });
      renderKadroList();
      ui.kadroNote.textContent = `${ENGINE_LABEL[member.motor]} odaya alındı. Kaydedince çalışır; mesaj başına çağrı aşağıda yazıyor.`;
    });
    ui.kadroHidden.append(button);
  }
}

function kadroAnalizGenel() {
  if (!kadroAnaliz || !kadroAnaliz.genel || !kadroAnaliz.genel.length) return [];
  const box = document.createElement("div");
  box.className = "kadro-stats-general";
  const title = document.createElement("strong");
  title.textContent = "Ekip analizi";
  box.append(title);
  for (const text of kadroAnaliz.genel) {
    const line = document.createElement("p");
    line.textContent = text;
    box.append(line);
  }
  const note = document.createElement("small");
  note.textContent = "Odadaki kayıtlardan sayılır; model çağırmaz, puan ya da sıralama yok.";
  box.append(note);
  return [box];
}

function renderKadroList() {
  ui.kadroList.replaceChildren(...kadroAnalizGenel(), ...kadroDraft.map(makeKadroCard));
  renderKadroHidden();
  const full = kadroDraft.filter((m) => !m.ana).length >= kadroLimits.en_cok_ek;
  ui.kadroAdd.hidden = full;
  ui.kadroLibrary.hidden = full;
  updateKadroSummary();
}

function buildKadroTypes(types) {
  ui.kadroTypes.replaceChildren();
  for (const type of types) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "kadro-type";
    button.dataset.id = type.id;
    button.textContent = type.ad;
    button.title = type.aciklama;
    button.addEventListener("click", () => kadroSuggest({ sablon: type.id }));
    ui.kadroTypes.append(button);
  }
  kadroTypesBuilt = true;
}

// Tür/stil, çalışma şekli ve rol kütüphanesi listeleri (her açılışta sunucudaki seçimle dolar).
function buildKadroChoices(data) {
  if (data.calismalar && data.calismalar.length) workModes = data.calismalar;
  ui.kadroGenre.replaceChildren(new Option("Belirtilmedi", ""));
  for (const genre of data.turler || []) ui.kadroGenre.append(new Option(genre.ad, genre.id));
  ui.kadroGenre.value = data.tur || "";
  fillModeSelect(ui.kadroMode, data.calisma || "sirayla");
  ui.kadroModeNote.textContent = modeDescription(ui.kadroMode.value);
  kadroLibrary = new Map();
  ui.kadroLibrary.replaceChildren(new Option("+ Rol kütüphanesinden ekle…", ""));
  for (const group of data.kutuphane || []) {
    const box = document.createElement("optgroup");
    box.label = group.ad;
    for (const role of group.roller) {
      kadroLibrary.set(role.id, role);
      box.append(new Option(role.ad, role.id));
    }
    ui.kadroLibrary.append(box);
  }
}

function markKadroType(id) {
  for (const button of ui.kadroTypes.children) button.classList.toggle("active", button.dataset.id === id);
}

function setKadroBusy(busy) {
  kadroBusy = busy;
  for (const button of [ui.kadroFree, ui.kadroAi, ui.kadroEnter, ui.kadroLater, ui.kadroAdd, ui.kadroRestore, ui.kadroOne, ui.kadroFit, ui.kadroDemo]) {
    button.disabled = busy;
  }
  for (const button of ui.kadroTypes.children) button.disabled = busy;
  if (!busy) updateKadroSummary();
}

async function kadroSuggest({ sablon = null, ai = false } = {}) {
  const amac = ui.kadroAmac.value.trim();
  if (ai && !amac) {
    ui.kadroNote.textContent = "Yapay zekânın kadro önerebilmesi için önce toplantının amacını yaz.";
    ui.kadroAmac.focus();
    return;
  }
  setKadroBusy(true);
  ui.kadroNote.textContent = ai ? "Yapay zekâ kadroyu düşünüyor… (birkaç saniye sürebilir)" : "";
  try {
    const data = await api("/api/kadro", {
      method: "POST",
      body: JSON.stringify({ islem: "oner", amac, sablon, yontem: ai ? "yapay" : "sablon" }),
    });
    if (!kadroBackup) kadroBackup = kadroDraft;
    kadroDraft = data.uyeler.map((m) => ({ ...m }));
    renderKadroList();
    ui.kadroRestore.hidden = false;
    markKadroType(data.sablon);
    if (data.kaynak === "model") {
      ui.kadroNote.textContent = `${data.oneren} bu kadroyu önerdi (1 çağrı harcandı). İstediğini kapat, düzenle ya da çıkar.`;
    } else {
      const match = data.eslesti ? "" : " Amacından tür çıkaramadım; genel bir kadro koydum, istersen yukarıdan tür seç.";
      ui.kadroNote.textContent = `Hazır tür: ${data.sablon_ad}.${match} ${data.not || ""} Ücretsiz; istediğini düzenleyebilirsin.`.replace(/\s+/g, " ").trim();
    }
    if (data.uyduruldu && data.uyduruldu.length) {
      ui.kadroNote.textContent += ` Bağlı hesaplarına uydurdum: ${data.uyduruldu.join("; ")}. Çağrı sayısı artmadı.`;
    }
    refreshCost();
  } catch (error) {
    ui.kadroNote.textContent = error.message;
  } finally {
    setKadroBusy(false);
  }
}

async function openKadro(auto = false) {
  kadroAuto = auto === true;
  ui.kadroBackdrop.hidden = false;
  ui.kadroPanel.classList.add("open");
  ui.kadroPanel.setAttribute("aria-hidden", "false");
  kadroStatusText("");
  ui.kadroNote.textContent = "";
  try {
    const data = await api("/api/kadro");
    kadroState = data;
    kadroLimits = data.sinirlar;
    setLevelInfo(data);
    if (!kadroTypesBuilt) buildKadroTypes(data.sablonlar);
    buildKadroChoices(data);
  } catch (error) {
    kadroStatusText(error.message, true);
    return;
  }
  try {
    kadroAnaliz = await api("/api/ekip-analiz");
  } catch {
    kadroAnaliz = null; // analiz gelmezse kadro yine açılır
  }
  if (typeof window.gozYukle === "function") window.gozYukle();
  const room = currentRoomName();
  ui.kadroEyebrow.textContent = kadroAuto ? "TOPLANTIYA HOŞ GELDİN" : "TOPLANTI ODASI";
  ui.kadroTitle.textContent = room || "Kadro";
  ui.kadroAmac.value = kadroState.amac;
  ui.kadroAmac.maxLength = kadroLimits.amac;
  ui.kadroAmacCount.textContent = `${ui.kadroAmac.value.length} / ${kadroLimits.amac}`;
  ui.kadroMod.checked = Boolean(kadroState.yonetici && kadroState.yonetici.acik);
  ui.kadroCap.value = kadroState.sinir || 0;
  if (kadroLimits.cagri_siniri) ui.kadroCap.max = kadroLimits.cagri_siniri;
  kadroDraft = kadroVisible(kadroState.uyeler);
  kadroBackup = null;
  ui.kadroRestore.hidden = true;
  ui.kadroDemoBox.hidden = true;
  kadroPreviewData = null;
  markKadroType(null);
  ui.kadroLater.textContent = kadroAuto ? "Şimdi değil" : "Kapat";
  ui.kadroHumans.replaceChildren(makeHumanChip(kadroState.kullanici || "Sen"));
  const soon = document.createElement("small");
  soon.className = "kadro-soon";
  soon.textContent = "Ekip arkadaşı davet etme sonraki aşamada.";
  ui.kadroHumans.append(soon);
  renderKadroList();
  kadroKapatHazir = false;
  kadroAcilis = kadroImza();
  ui.kadroAmac.focus();
}

// Kaydedilmemiş kadro (0.77.4): "Odaya gir"e basmadan kapatınca seçimler sessizce kaybolmasın.
function kadroImza() {
  return JSON.stringify([
    ui.kadroAmac.value, ui.kadroGenre.value, ui.kadroMode.value, ui.kadroMod.checked,
    wholeNumber(ui.kadroCap.value), kadroDraft.map(kadroCleanMember),
  ]);
}

function kadroKapatIste() {
  if (kadroKapatHazir || !ui.kadroPanel.classList.contains("open") || kadroImza() === kadroAcilis) {
    closeKadro();
    return;
  }
  kadroKapatHazir = true;
  kadroStatusText(DIL.t("Değişiklikler kaydedilmedi. Kaydetmek için Odaya gir; yine de kapatmak için bir kez daha bas."), true);
  ui.kadroEnter.scrollIntoView({ block: "center" }); // uyarı ve "Odaya gir" panelin altında: kullanıcı görsün
}

function closeKadro() {
  kadroKapatHazir = false;
  ui.kadroPanel.classList.remove("open");
  ui.kadroPanel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { ui.kadroBackdrop.hidden = true; }, 180);
}

async function saveKadro(withCast) {
  setKadroBusy(true);
  kadroStatusText("Kaydediliyor…");
  const body = {
    islem: "kaydet",
    amac: ui.kadroAmac.value,
    tur: ui.kadroGenre.value,
    calisma: ui.kadroMode.value,
    yonetici: { ...(kadroState.yonetici || { motor: "claude", seviye: "guclu" }), acik: ui.kadroMod.checked },
    sinir: wholeNumber(ui.kadroCap.value),
  };
  if (withCast) {
    const original = JSON.stringify(kadroVisible(kadroState.uyeler || []).map(kadroCleanMember));
    const now = JSON.stringify(kadroDraft.map(kadroCleanMember));
    if (original !== now) body.uyeler = kadroDraft.map(kadroCleanMember); // değişmediyse oda ayarına dokunma
  }
  try {
    const data = await api("/api/kadro", { method: "POST", body: JSON.stringify(body) });
    setConfigState(data);
    renderRoster(data);
    refreshCost();
    closeKadro();
    ui.input.focus();
  } catch (error) {
    kadroStatusText(error.message, true);
  } finally {
    setKadroBusy(false);
  }
}

ui.kadroButton.addEventListener("click", () => openKadro(false));
ui.closeKadro.addEventListener("click", kadroKapatIste);
ui.kadroBackdrop.addEventListener("click", kadroKapatIste);
ui.kadroFree.addEventListener("click", () => kadroSuggest({}));
ui.kadroAi.addEventListener("click", () => kadroSuggest({ ai: true }));
ui.kadroAmac.addEventListener("input", () => {
  ui.kadroAmacCount.textContent = `${ui.kadroAmac.value.length} / ${kadroLimits.amac}`;
});
ui.kadroMode.addEventListener("change", () => {
  ui.kadroModeNote.textContent = modeDescription(ui.kadroMode.value);
});
ui.kadroMod.addEventListener("change", updateKadroSummary);
ui.kadroCap.addEventListener("input", updateKadroSummary);
ui.mode.addEventListener("change", () => {
  ui.modeNote.textContent = modeDescription(ui.mode.value);
});
ui.kadroLibrary.addEventListener("change", () => {
  const role = kadroLibrary.get(ui.kadroLibrary.value);
  ui.kadroLibrary.value = "";
  if (!role) return;
  if (kadroDraft.filter((m) => !m.ana).length >= kadroLimits.en_cok_ek) {
    ui.kadroNote.textContent = `Odada en çok ${kadroLimits.en_cok_ek} adlı kişi olabilir; önce birini çıkar.`;
    return;
  }
  if (kadroDraft.some((m) => foldToken(m.ad) === foldToken(role.ad))) {
    ui.kadroNote.textContent = `${role.ad} zaten odada.`;
    return;
  }
  const member = { ad: role.ad, motor: role.motor, rol: role.rol, acik: true, ana: false, son: role.son === true, tetik: role.tetik || "", neden: role.neden || "", seviye: "", kisilik: "" };
  // En sonda konuşan (ör. Baş Yazar) sonda kalsın: yeni kişi onun önüne girer.
  const lastIndex = kadroDraft.findIndex((m) => m.son);
  if (lastIndex === -1) kadroDraft.push(member);
  else kadroDraft.splice(lastIndex, 0, member);
  renderKadroList();
  ui.kadroNote.textContent = member.tetik
    ? `${role.ad} eklendi. Yalnız konusu geçince konuşur; her mesajda konuşsun istersen görevini açıp sözcükleri sil.`
    : `${role.ad} eklendi.`;
});
ui.kadroAdd.addEventListener("click", () => {
  if (kadroDraft.filter((m) => !m.ana).length >= kadroLimits.en_cok_ek) return;
  kadroDraft.push({ ad: "", motor: "claude", rol: ROLE_PRESETS[3].metin, acik: true, ana: false, son: false, tetik: "", neden: "", seviye: "", kisilik: "" });
  renderKadroList();
  ui.kadroList.lastElementChild.querySelector("input[type=text]").focus();
});
ui.kadroRestore.addEventListener("click", () => {
  if (!kadroBackup) return;
  kadroDraft = kadroBackup;
  kadroBackup = null;
  ui.kadroRestore.hidden = true;
  markKadroType(null);
  ui.kadroNote.textContent = "Mevcut kadroya dönüldü.";
  renderKadroList();
});
ui.kadroEnter.addEventListener("click", () => saveKadro(true));
ui.kadroLater.addEventListener("click", () => (kadroAuto ? saveKadro(false) : kadroKapatIste()));

// Uygulamayı kapat: iki adım (yanlışlıkla basılmasın), sonra sunucu kapanır.
let quitArmed = null;
ui.quitApp.addEventListener("click", async () => {
  if (!quitArmed) {
    ui.quitApp.textContent = "Emin misin? Tekrar bas";
    quitArmed = window.setTimeout(() => {
      quitArmed = null;
      ui.quitApp.textContent = "85 Dialab'ı kapat";
    }, 4000);
    return;
  }
  window.clearTimeout(quitArmed);
  try {
    await api("/api/kapat", { method: "POST", body: "{}" });
  } catch (error) {
    ui.quitHint.textContent = error.message;
    return;
  }
  window.clearInterval(pollTimer);
  window.clearTimeout(pollTimer);
  document.body.replaceChildren();
  const bye = document.createElement("p");
  bye.className = "bye";
  bye.textContent = "85 Dialab kapatıldı. Tekrar açmak için Dock'taki ya da Uygulamalar'daki simgeye tıkla. Bu sekmeyi kapatabilirsin.";
  document.body.append(bye);
});

// ---- Proje yolu: karşılama (üç soru) ve "şu an / sıradaki" şeridi. Model çağırmaz. ----
const yolUi = {
  button: document.querySelector("#yolButton"),
  panel: document.querySelector("#yolPanel"),
  backdrop: document.querySelector("#yolBackdrop"),
  close: document.querySelector("#closeYol"),
  eyebrow: document.querySelector("#yolEyebrow"),
  title: document.querySelector("#yolTitle"),
  form: document.querySelector("#yolForm"),
  ne: document.querySelector("#yolNe"),
  aciklama: document.querySelector("#yolAciklama"),
  elde: document.querySelector("#yolElde"),
  nerede: document.querySelector("#yolNerede"),
  bringBox: document.querySelector("#yolBring"),
  bringCopy: document.querySelector("#yolBringCopy"),
  bringText: document.querySelector("#yolBringText"),
  bringAttach: document.querySelector("#yolBringAttach"),
  bringNote: document.querySelector("#yolBringNote"),
  stages: document.querySelector("#yolStages"),
  summary: document.querySelector("#yolSummary"),
  build: document.querySelector("#yolBuild"),
  self: document.querySelector("#yolSelf"),
  done: document.querySelector("#yolDone"),
  doneText: document.querySelector("#yolDoneText"),
  doneList: document.querySelector("#yolDoneList"),
  status: document.querySelector("#yolStatus"),
  bar: document.querySelector("#yolBar"),
  steps: document.querySelector("#yolSteps"),
  text: document.querySelector("#yolText"),
  next: document.querySelector("#yolNext"),
  stay: document.querySelector("#yolStay"),
  start: document.querySelector("#yolStart"),
  startGoal: document.querySelector("#yolStartGoal"),
  startText: document.querySelector("#yolStartText"),
  startUse: document.querySelector("#yolStartUse"),
};
let yolState = null; // sunucudaki son yol bilgisi
let yolAnswers = { ne: "", elde: [], nerede: "" };
let yolChosen = null; // aşama kutularına dokunulduysa açık bırakılanlar; yoksa cevaplara göre öneri
let yolRows = [];
let yolTimer = null;
let yolBusy = false;
let yolSkipArmed = null;
const yolSeen = new Set(); // karşılama bir konuda bir kez kendiliğinden açılır
const yolStayed = new Set(); // "biraz daha çalışalım" denen oda ve o anki temiz metin uzunluğu

function yolStatusText(text, isError = false) {
  yolUi.status.classList.toggle("error", isError);
  yolUi.status.textContent = text;
}

function fillChoices(box, items, isOn, onPick) {
  box.replaceChildren();
  for (const item of items) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "kadro-type" + (isOn(item.id) ? " active" : "");
    button.setAttribute("aria-pressed", isOn(item.id) ? "true" : "false");
    button.textContent = item.ad;
    button.addEventListener("click", () => onPick(item.id));
    box.append(button);
  }
}

function renderYolChoices() {
  const options = (yolState && yolState.secenekler) || { ne: [], elde: [], nerede: [] };
  const neOptions = yolNeFilter ? options.ne.filter((o) => yolNeFilter.includes(o.id)) : options.ne;
  fillChoices(yolUi.ne, neOptions, (id) => yolAnswers.ne === id, (id) => {
    yolAnswers.ne = id;
    yolChanged();
  });
  fillChoices(yolUi.elde, options.elde, (id) => yolAnswers.elde.includes(id), (id) => {
    yolAnswers.elde = yolAnswers.elde.includes(id) ? yolAnswers.elde.filter((e) => e !== id) : [...yolAnswers.elde, id];
    yolChanged();
  });
  fillChoices(yolUi.nerede, options.nerede, (id) => yolAnswers.nerede === id, (id) => {
    yolAnswers.nerede = yolAnswers.nerede === id ? "" : id;
    yolChanged();
  });
}

function yolChanged() {
  renderYolChoices();
  clearTimeout(yolTimer);
  yolTimer = setTimeout(previewYol, 120);
}

async function previewYol() {
  if (!yolAnswers.ne) {
    yolRows = [];
    renderYolStages();
    return;
  }
  try {
    const data = await api("/api/yol", {
      method: "POST",
      body: JSON.stringify({ islem: "oner", ...yolAnswers, asamalar: yolChosen }),
    });
    yolRows = data.asamalar;
    renderYolStages();
  } catch (error) {
    yolStatusText(error.message, true);
  }
}

function renderYolStages() {
  yolUi.stages.replaceChildren();
  if (!yolRows.length) {
    yolUi.summary.textContent = "Önce ne üreteceğini seç; aşamalar ve ekipler burada belirir.";
    yolUi.build.disabled = true;
    return;
  }
  let number = 0;
  for (const row of yolRows) {
    if (row.acik) number += 1;
    const item = document.createElement("label");
    item.className = "yol-stage" + (row.acik ? "" : " off");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = row.acik;
    box.addEventListener("change", () => {
      yolChosen = yolRows.filter((r) => (r.id === row.id ? box.checked : r.acik)).map((r) => r.id);
      previewYol();
    });
    const body = document.createElement("span");
    const head = document.createElement("b");
    head.textContent = `${row.acik ? `${number}. ` : ""}${row.ad} · ${row.cagri} çağrı/mesaj`;
    const team = document.createElement("small");
    team.textContent = row.ekip.join(", ") + (row.gerekince.length ? ` (+${row.gerekince.length} gerekince: ${row.gerekince.join(", ")})` : "");
    const how = document.createElement("small");
    how.textContent = `${row.hedef} Çalışma: ${row.calisma_ad.toLocaleLowerCase(DIL.kisa())}.`;
    body.append(head, team, how);
    item.append(box, body);
    yolUi.stages.append(item);
  }
  const on = yolRows.filter((r) => r.acik);
  const calls = on.map((r) => r.cagri);
  yolUi.build.disabled = on.length === 0 || yolBusy;
  yolUi.summary.textContent = on.length
    ? `${on.length} aşama, her biri ayrı oda. Bir mesaj aşamaya göre ${Math.min(...calls) === Math.max(...calls) ? Math.min(...calls) : `${Math.min(...calls)}-${Math.max(...calls)}`} çağrı; "gerekince" olanlar konusu geçince konuşur. Kurmak ücretsiz.`
    : "En az bir aşama seç.";
}

function renderYolDone() {
  const path = yolState.yol;
  const done = path.asamalar.filter((s) => s.tamam).length;
  yolUi.doneText.textContent = `Bu konunun yolu kurulu: ${path.asamalar.length} aşama, ${done} tanesi tamam. Bir aşamaya gitmek için adına bas.`;
  yolUi.doneList.replaceChildren();
  path.asamalar.forEach((stage, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "yol-stage yol-go" + (stage.simdi ? " now" : "");
    button.disabled = !stage.var;
    const head = document.createElement("b");
    head.textContent = `${index + 1}. ${stage.ad}${stage.tamam ? " ✓" : ""}${stage.simdi ? " (şu an)" : ""}`;
    const info = document.createElement("small");
    info.textContent = !stage.var ? "Oda arşivlenmiş." : stage.temiz ? `Temiz metin: ${fmtNum(stage.temiz)} karakter.` : "Temiz metin henüz yok.";
    button.append(head, info);
    button.addEventListener("click", () => {
      closeYol();
      goStage(stage);
    });
    yolUi.doneList.append(button);
  });
}

async function openYol(auto = false) {
  yolUi.backdrop.hidden = false;
  yolUi.panel.classList.add("open");
  yolUi.panel.setAttribute("aria-hidden", "false");
  yolStatusText("");
  yolUi.bringNote.textContent = "";
  try {
    renderYol(await api("/api/yol"));
  } catch (error) {
    yolStatusText(error.message, true);
    return;
  }
  const hasPath = Boolean(yolState.yol);
  yolUi.form.hidden = hasPath;
  yolUi.done.hidden = !hasPath;
  ekipUi.tabs.hidden = hasPath;
  ekipUi.form.hidden = true;
  document.querySelector("#yolTabHint").hidden = hasPath;
  // "Başka bir iş" yalnız moderatörlü konuda (ekip ana odanın altına kurulur).
  ekipUi.tabs.querySelector('[data-sekme="diger"]').hidden = !projectState;
  if (!hasPath) {
    setYolTab(yolTab && (yolTab !== "diger" || projectState) ? yolTab : "");
    if (!yolTab) yolUi.form.hidden = true;
  }
  yolUi.eyebrow.textContent = auto ? "HOŞ GELDİN" : "PROJE YOLU";
  yolUi.title.textContent = hasPath ? "Proje yolu" : "Ne yapıyoruz?";
  if (hasPath) {
    renderYolDone();
    return;
  }
  yolUi.aciklama.maxLength = yolState.aciklama_max || 600;
  yolUi.title.textContent = "Ne yapıyoruz? Önce işin türünü seç.";
  if (yolTab === "film" || yolTab === "kampanya") {
    renderYolChoices();
    previewYol();
    yolUi.aciklama.focus();
  }
}

function closeYol() {
  yolUi.panel.classList.remove("open");
  yolUi.panel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { yolUi.backdrop.hidden = true; }, 180);
}

async function buildYol() {
  const chosen = yolRows.filter((r) => r.acik).map((r) => r.id);
  if (!yolAnswers.ne || !chosen.length) return;
  yolBusy = true;
  yolUi.build.disabled = true;
  yolStatusText("Aşamalar kuruluyor…");
  try {
    const data = await api("/api/yol", {
      method: "POST",
      body: JSON.stringify({ islem: "kur", ...yolAnswers, aciklama: yolUi.aciklama.value, asamalar: chosen }),
    });
    yolAnswers = { ne: "", elde: [], nerede: "" };
    yolChosen = null;
    yolUi.aciklama.value = "";
    closeYol();
    await loadAll();
    const first = data.yol && data.yol.yol ? data.yol.yol.asamalar[0] : null;
    ui.statusText.textContent = `Yol kuruldu: ${data.kuruldu} aşama.${first ? ` İlk aşama: ${first.ad}.` : ""}`;
  } catch (error) {
    yolStatusText(error.message, true);
  } finally {
    yolBusy = false;
    renderYolStages();
  }
}

function goStage(stage) {
  if (!stage.var) return;
  topicAction({ islem: "sec", konu: topicsState.aktif.konu, oda: stage.oda });
}

function renderYol(data) {
  yolState = data;
  const path = data.yol;
  const here = path && path.simdi >= 0 ? path.asamalar[path.simdi] : null;
  yolUi.bar.hidden = !here;
  yolUi.start.hidden = !here;
  if (!here) return;
  yolUi.steps.replaceChildren();
  path.asamalar.forEach((stage, index) => {
    if (index) {
      const arrow = document.createElement("span");
      arrow.className = "yol-arrow";
      arrow.textContent = "›";
      yolUi.steps.append(arrow);
    }
    const step = document.createElement("button");
    step.type = "button";
    step.className = "yol-step" + (stage.simdi ? " now" : stage.tamam ? " done" : "");
    step.textContent = `${stage.tamam ? "✓ " : ""}${index + 1}. ${stage.ad}`;
    step.disabled = !stage.var || stage.simdi;
    step.title = stage.var ? stage.hedef : "Oda arşivlenmiş";
    step.addEventListener("click", () => goStage(stage));
    yolUi.steps.append(step);
  });
  const next = path.asamalar.slice(path.simdi + 1).find((s) => s.var);
  const before = path.simdi > 0 ? path.asamalar[path.simdi - 1] : null;
  const stayKey = `${topicsState.aktif.konu}/${here.oda}/${here.temiz}`;
  const ready = here.temiz > 0 && !yolStayed.has(stayKey);
  const carried = before ? (before.temiz ? ` Önceki aşamanın temiz metni (${fmtNum(before.temiz)} karakter) ekibe gidiyor.` : " Önceki aşamadan temiz metin alınmadı.") : "";
  clearTimeout(yolSkipArmed);
  yolSkipArmed = null;
  yolUi.next.className = "update-now";
  yolUi.stay.hidden = true;
  yolUi.next.hidden = false;
  if (next && ready) {
    yolUi.text.textContent = `${here.ad} aşamasının temiz metni hazır. ${next.ad} aşamasına geçelim mi? Temiz metin sonraki ekibe gider.`;
    yolUi.next.textContent = `Geçelim: ${next.ad} →`;
    yolUi.stay.hidden = false;
  } else if (next) {
    yolUi.text.textContent = `Şu an: ${here.ad}. Sıradaki: ${next.ad}. Beğendiğin sonucu ↳ Temiz metne al, sonra geçmeyi sorarım.${carried}`;
    yolUi.next.textContent = "Sıradakine geç";
    yolUi.next.className = "ghost-button small";
  } else if (here.tamam) {
    yolUi.text.textContent = `Yolun bütün aşamaları tamam. Her aşamanın sonucu kendi odasının 📄 Temiz metin bölümünde.${carried}`;
    yolUi.next.hidden = true;
  } else {
    yolUi.text.textContent = ready
      ? `Son aşama: ${here.ad}. Temiz metin hazır; iş bittiyse yolu bitir.`
      : `Son aşama: ${here.ad}. Beğendiğin sonucu ↳ Temiz metne al.${carried}`;
    yolUi.next.textContent = "Yolu bitir";
    yolUi.next.className = ready ? "update-now" : "ghost-button small";
  }
  yolUi.next.dataset.ready = here.temiz > 0 ? "1" : "";
  yolUi.next.disabled = running;
  yolUi.startGoal.textContent = `Bu aşama: ${here.hedef}`;
  yolUi.startText.textContent = here.baslangic;
}

async function refreshYol() {
  try {
    renderYol(await api("/api/yol"));
  } catch {
    /* şerit eski kalır */
  }
}

async function nextStage() {
  if (running || yolBusy) return;
  // Temiz metin yoksa iki adım: sonraki ekip bu aşamanın sonucunu görmeyecek.
  if (!yolUi.next.dataset.ready && !yolSkipArmed) {
    yolUi.next.textContent = "Temiz metin yok, yine de geç";
    yolSkipArmed = window.setTimeout(() => refreshYol(), 4000);
    return;
  }
  clearTimeout(yolSkipArmed);
  yolSkipArmed = null;
  yolBusy = true;
  yolUi.next.disabled = true;
  try {
    const data = await api("/api/yol", { method: "POST", body: JSON.stringify({ islem: "gec" }) });
    await loadAll();
    ui.statusText.textContent = data.bitti ? "Yol tamamlandı." : "Sıradaki aşamaya geçildi. Önceki aşamanın temiz metni ekibe gidiyor.";
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
  } finally {
    yolBusy = false;
    yolUi.next.disabled = running;
  }
}

yolUi.button.addEventListener("click", () => openYol(false));
yolUi.close.addEventListener("click", closeYol);
yolUi.backdrop.addEventListener("click", closeYol);
yolUi.build.addEventListener("click", buildYol);
yolUi.self.addEventListener("click", () => {
  closeYol();
  openKadro(true);
});
yolUi.next.addEventListener("click", nextStage);
yolUi.stay.addEventListener("click", () => {
  const here = yolState.yol.asamalar[yolState.yol.simdi];
  yolStayed.add(`${topicsState.aktif.konu}/${here.oda}/${here.temiz}`);
  renderYol(yolState);
});
yolUi.startUse.addEventListener("click", () => {
  ui.input.value = yolUi.startText.textContent;
  resizeInput();
  scheduleCost();
  ui.input.focus();
});
yolUi.bringCopy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(bringPrompt());
    yolUi.bringNote.textContent = "Prompt kopyalandı. Yanıtı aşağıya yapıştır.";
  } catch {
    yolUi.bringText.value = bringPrompt();
    yolUi.bringText.select();
    yolUi.bringNote.textContent = "Kopyalanamadı: kutudaki prompt'u seçip kopyala (⌘C), sonra kutuyu boşaltıp yanıtı yapıştır.";
  }
});
yolUi.bringAttach.addEventListener("click", async () => {
  yolUi.bringAttach.disabled = true;
  const result = await attachBrought(yolUi.bringText.value);
  yolUi.bringAttach.disabled = false;
  if (result === "bos") {
    yolUi.bringNote.textContent = "Önce diğer yapay zekâdan gelen yanıtı kutuya yapıştır.";
  } else if (result === "tamam") {
    yolUi.bringText.value = "";
    yolUi.bringNote.textContent = "Eklendi. Bu konunun bütün aşamaları onun üstüne çalışır, fikrini sürdürür.";
  } else {
    yolUi.bringNote.textContent = ui.statusText.textContent;
  }
});


// ---- Moderatörlü proje: üç katman (ana oda / genel akış / alt odalar) --------------------------
let projectState = null; // sunucudaki son proje bilgisi (moderatörlü değilse null)
let projectTick = 0;
let flowState = { olaylar: [], odalar: {} };
let replaying = false; // geri oynatma sürerken canlı akış ekrana yazılmaz
const ENGINE_NAMES = { gpt: "ChatGPT", claude: "Claude", gemini: "Gemini", yerel: "Yerel", gemini_api: "Gemini API", groq: "Groq", deepseek: "DeepSeek" };
const FLOW_KIND = { kullanici: "yazdı", moderator: "moderatör", gorev: "görev", rapor: "rapor", karar: "kararlar", not: "not", mesaj: "" };

function shortText(text, limit = 150) {
  const flat = String(text || "").replace(/\s+/g, " ").trim();
  return flat.length > limit ? `${flat.slice(0, limit - 1)}…` : flat;
}

function clock(seconds) {
  const when = new Date(seconds * 1000);
  if (when.toDateString() !== new Date().toDateString()) return when.toLocaleDateString(DIL.tag(), { day: "numeric", month: "short" });
  return when.toLocaleTimeString(DIL.tag(), { hour: "2-digit", minute: "2-digit" });
}

function roomPathName(id) {
  if (!projectState) return "";
  const room = projectState.odalar.find((r) => r.id === id);
  return room ? room.ad : flowState.odalar[id] || id;
}

const emptyDefaults = {
  title: document.querySelector("#emptyState h2").textContent,
  text: document.querySelector("#emptyState p").cloneNode(true),
  placeholder: document.querySelector("#messageInput").placeholder,
};

function renderProject(proje) {
  projectState = proje || null;
  const on = Boolean(projectState);
  document.body.classList.toggle("katmanli", on);
  ui.tierLabel.hidden = !on;
  ui.flowTab.hidden = !on;
  if (!on) {
    // klasik konu: moderatörlü konudan gelinmişse boş ekran yazısı ve kutu ipucu eski hâline dönsün
    const empty = document.querySelector("#emptyState");
    empty.querySelector("h2").textContent = emptyDefaults.title;
    empty.querySelector("p").replaceWith(emptyDefaults.text.cloneNode(true));
    ui.input.placeholder = emptyDefaults.placeholder;
    if (!ui.rightPanel.querySelector('[data-pane="akis"]').hidden) showPane("odalar", false);
    renderRoomList();
    return;
  }
  const here = topicsState.aktif.oda;
  const rooms = projectState.odalar;
  const me = rooms.find((r) => r.id === here);
  const isMain = here === projectState.ana_oda;
  if (me) {
    const team = me.ekip.map((p) => p.ad).join(", ");
    const parent = me.ust ? rooms.find((r) => r.id === me.ust) : null;
    ui.tierLabel.textContent = `${isMain ? "ANA ODA" : "ODA"} · Sen, Moderatör (${ENGINE_NAMES[me.moderator.motor] || me.moderator.motor})${team ? `, ${team}` : ""}${parent ? ` · üst oda: ${parent.ad}` : ""}`;
  }
  ui.input.placeholder = ustSohbetUygun() && ustSekme === "sef" ? UST_YER_TUTUCU : MODERATOR_YER_TUTUCU;
  const empty = document.querySelector("#emptyState");
  empty.querySelector("h2").textContent = isMain ? "Moderatöre ne yapmak istediğini yaz." : "Bu odanın toplantısı burada.";
  empty.querySelector("p").textContent = isMain
    ? "Moderatör seni dinler, işi alt odalara dağıtır; odaların sonucu buraya rapor olarak gelir. Aşağıda genel akışı ve alt odaları görürsün."
    : "Buraya yazarsan bu odanın moderatörü ve ekibi duyar. Toplantı sürerken de söz alabilirsin.";
  renderRoomList();
  renderFlowLive();
}

function renderFlowLive() {
  const status = lastStatus;
  if (status && status.running && status.yer && !OTHER_JOBS.includes(status.job_id)) {
    ui.flowLive.textContent = `● ${status.yer.ad ? `${status.yer.ad} › ` : ""}${shortText(status.notice, 70)}`;
    ui.flowLive.classList.add("on");
  } else {
    ui.flowLive.textContent = "";
    ui.flowLive.classList.remove("on");
  }
}

function makeFlowRow(event) {
  const row = document.createElement("button");
  row.type = "button";
  row.className = `flow-row ${event.tur || "mesaj"}` + (event.oda === topicsState.aktif.oda ? " here" : "");
  const time = document.createElement("span");
  time.className = "flow-time";
  time.textContent = clock(event.z);
  const body = document.createElement("span");
  const where = document.createElement("b");
  const kind = FLOW_KIND[event.tur] || "";
  where.textContent = `${roomPathName(event.oda)} › ${event.kim}${kind && event.tur !== "moderator" ? ` (${kind})` : ""}`;
  const text = document.createElement("span");
  text.textContent = ` ${shortText(event.metin)}`;
  body.append(where, text);
  row.append(time, body);
  row.title = "Bu odaya git";
  row.addEventListener("click", () => {
    if (event.oda && event.oda !== topicsState.aktif.oda) topicAction({ islem: "sec", konu: topicsState.aktif.konu, oda: event.oda });
  });
  return row;
}

function renderFlow(data) {
  flowState = data;
  if (replaying) return;
  const events = (data.olaylar || []).slice(-40);
  ui.flowList.replaceChildren(...events.map(makeFlowRow));
  ui.flowEmpty.hidden = events.length > 0;
  ui.flowList.scrollTop = ui.flowList.scrollHeight;
}

async function refreshProject() {
  if (!projectState) return;
  try {
    const [proje, akis] = await Promise.all([api("/api/proje"), api("/api/akis")]);
    renderProject(proje);
    renderFlow(akis);
  } catch {
    /* bir sonraki turda yeniden denenir */
  }
}

ui.addChildRoom.addEventListener("click", () => {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  if (!topic) return;
  showPane("odalar");
  askName(ui.roomSearch, "", topic.yapi ? "Alt oda adı" : "Oda adı", (name) =>
    topicAction({ islem: "oda_yeni", konu: topic.id, ad: name, ...(topic.yapi ? { ust: topicsState.aktif.oda } : {}) })
  );
});

// ---- Karşılama: üç sekme. "Ortam kur"da seçimlerine göre moderatör ortam önerir, sen onaylarsın ----
const ekipUi = {
  tabs: document.querySelector("#yolTabs"),
  form: document.querySelector("#ekipForm"),
  text: document.querySelector("#ekipAciklama"),
  ai: document.querySelector("#ekipAi"),
  ready: document.querySelector("#ekipHazir"),
  bring: document.querySelector("#ekipBring"),
  list: document.querySelector("#ekipList"),
  summary: document.querySelector("#ekipSummary"),
  build: document.querySelector("#ekipBuild"),
  self: document.querySelector("#ekipSelf"),
  alan: document.querySelector("#ortamAlan"),
  arac: document.querySelector("#ortamArac"),
  aracEk: document.querySelector("#ortamAracEk"),
  ritim: document.querySelector("#ortamRitim"),
  kredi: document.querySelector("#ortamKredi"),
  nasil: document.querySelector("#ortamNasil"),
  reuse: document.querySelector("#ekipReuse"),
  reuseAdd: document.querySelector("#ekipReuseAdd"),
};
let ekipRooms = [];
let yolTab = "";
let ortamKatalog = null;
const ortamSecim = { alan: "", araclar: [], ritim: "tek", kredi: "dengeli" };
let ortamTeklif = { nasil: "", sinir: 0 };

function setYolTab(tab) {
  yolTab = tab;
  document.querySelector("#yolTabHint").hidden = Boolean(tab);
  for (const button of ekipUi.tabs.querySelectorAll("button")) {
    const on = button.dataset.sekme === tab;
    button.classList.toggle("active", on);
    button.setAttribute("aria-pressed", on ? "true" : "false");
  }
  ekipUi.form.hidden = tab !== "diger";
  yolUi.form.hidden = tab !== "film" && tab !== "kampanya";
  if (tab === "film" || tab === "kampanya") {
    const options = (yolState && yolState.secenekler && yolState.secenekler.ne) || [];
    const group = options.filter((o) => (tab === "film" ? !["reels", "reklam"].includes(o.id) : ["reels", "reklam"].includes(o.id)));
    if (!group.some((o) => o.id === yolAnswers.ne)) yolAnswers.ne = group.length ? group[0].id : "";
    yolNeFilter = group.map((o) => o.id);
    yolChanged();
  }
  if (tab === "diger") {
    loadOrtam();
    ekipUi.text.focus();
  }
}

let yolNeFilter = null; // seçili sekmede gösterilen "ne üreteceksin" seçenekleri

async function loadOrtam() {
  if (!ortamKatalog) {
    try {
      ortamKatalog = await api("/api/ortam");
    } catch (error) {
      yolStatusText(error.message, true);
      return;
    }
  }
  renderOrtamChoices();
  buildEkipReuse();
}

// "Ekibi yeniden kullan": kurulu bir odanın rollerini ve ok ayarlarını yeni taslağa kopyalar (ücretsiz, eski onaylar taşınmaz).
function buildEkipReuse() {
  const select = ekipUi.reuse;
  select.replaceChildren(new Option(DIL.t("Bir oda seç…"), ""));
  for (const topic of topicsState.konular) {
    if (topic.kapi || topic.gelistirme) continue;
    const rooms = topic.rooms.filter((room) => room.id !== topic.ana_oda);
    if (!rooms.length) continue;
    const group = document.createElement("optgroup");
    group.label = topic.name;
    for (const room of rooms) group.append(new Option(room.name, JSON.stringify([topic.id, room.id])));
    select.append(group);
  }
  ekipUi.reuseAdd.disabled = select.options.length < 2;
}

async function ekipReuse() {
  if (!ekipUi.reuse.value) {
    yolStatusText("Önce yeniden kullanacağın odayı seç.", true);
    return;
  }
  const [konu, oda] = JSON.parse(ekipUi.reuse.value);
  ekipUi.reuseAdd.disabled = true;
  try {
    const data = await api("/api/ortam", { method: "POST", body: JSON.stringify({ islem: "yeniden", konu, oda }) });
    const room = { ...data.oda, secili: true };
    let number = 2;
    const base = room.ad;
    while (ekipRooms.some((r) => r.ad === room.ad)) room.ad = `${base.slice(0, 55)} ${number++}`;
    ekipRooms.push(room);
    renderEkip();
    yolStatusText("Ekip taslağa kopyalandı: roller ve oklar aynen duruyor, geçişi sana sorar. Kurmak ücretsiz.");
  } catch (error) {
    yolStatusText(error.message, true);
  } finally {
    ekipUi.reuseAdd.disabled = false;
  }
}

function ekipServerRoom(room) {
  const out = {
    ad: room.ad,
    amac: room.amac,
    calisma: room.calisma,
    gecis: room.gecis,
    uyeler: room.uyeler.map((m) => ({ ...m, acik: m.acik !== false })),
  };
  if (room.harita) out.harita = room.harita;
  return out;
}

// Taslağın her odası için önizleme (görev, çağrı, erişilemeyen model, onay bekleyen dal). Model çağırmaz.
const ekipPreviews = new WeakMap();
let ekipPreviewSeq = 0;
let ekipPreviewTimer = 0;

function paintEkipPreviews() {
  for (const box of ekipUi.list.querySelectorAll(".ekip-preview")) {
    const room = ekipRooms[Number(box.dataset.index)];
    const view = room && ekipPreviews.get(room);
    box.replaceChildren();
    if (!view) continue;
    const list = document.createElement("ul");
    list.className = "preview-list";
    fillPreviewList(list, view);
    const warnings = document.createElement("div");
    warnings.className = "preview-warnings";
    fillPreviewWarnings(warnings, view.uyarilar);
    box.append(list, warnings);
  }
}

function queueEkipPreview() {
  window.clearTimeout(ekipPreviewTimer);
  ekipPreviewTimer = window.setTimeout(refreshEkipPreview, 150);
}

async function refreshEkipPreview() {
  const chosen = ekipRooms.filter((room) => room.secili !== false);
  if (!chosen.length) return;
  const seq = ++ekipPreviewSeq;
  try {
    const data = await api("/api/ortam", {
      method: "POST",
      body: JSON.stringify({ islem: "onizle", kredi: ortamSecim.kredi, odalar: chosen.map(ekipServerRoom) }),
    });
    if (seq !== ekipPreviewSeq) return;
    chosen.forEach((room, index) => ekipPreviews.set(room, data.odalar[index].onizleme));
    paintEkipPreviews();
  } catch {
    /* önizleme gelmezse taslak yine çalışır; kurma sırasında sunucu doğrular */
  }
}

function ortamChip(label, active, onClick, title = "") {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "kadro-type" + (active ? " active" : "");
  button.textContent = label;
  button.setAttribute("aria-pressed", active ? "true" : "false");
  if (title) button.title = title;
  button.addEventListener("click", onClick);
  return button;
}

function renderOrtamChoices() {
  const catalog = ortamKatalog;
  if (!catalog) return;
  const area = catalog.alanlar.find((a) => a.id === ortamSecim.alan);
  ekipUi.alan.replaceChildren(
    ...catalog.alanlar.map((a) =>
      ortamChip(a.ad, a.id === ortamSecim.alan, () => {
        ortamSecim.alan = a.id;
        ortamSecim.araclar = ortamSecim.araclar.filter((t) => a.araclar.includes(t));
        renderOrtamChoices();
      })
    )
  );
  ekipUi.text.placeholder = area ? area.ornek : "Önce alanını seç, sonra işini kısaca anlat.";
  if (area) {
    ekipUi.arac.replaceChildren(
      ...area.araclar.map((tool) =>
        ortamChip(tool, ortamSecim.araclar.includes(tool), () => {
          ortamSecim.araclar = ortamSecim.araclar.includes(tool) ? ortamSecim.araclar.filter((t) => t !== tool) : [...ortamSecim.araclar, tool];
          renderOrtamChoices();
        })
      )
    );
  } else {
    const hint = document.createElement("small");
    hint.className = "field-hint";
    hint.textContent = "Alanını seçince o alanın araçları gelir.";
    ekipUi.arac.replaceChildren(hint);
  }
  ekipUi.ritim.replaceChildren(...catalog.ritim.map((r) => ortamChip(r.ad, r.id === ortamSecim.ritim, () => { ortamSecim.ritim = r.id; renderOrtamChoices(); }, r.ipucu)));
  ekipUi.kredi.replaceChildren(...catalog.kredi.map((c) => ortamChip(c.ad, c.id === ortamSecim.kredi, () => { ortamSecim.kredi = c.id; renderOrtamChoices(); }, c.ipucu)));
}

// Yeniden kullanılan odanın akışı üyelerden değil gerçek oklardan çizilir (paralel dallar yan yana, "∥").
function edgeFlow(edges) {
  const depth = new Map();
  const people = [];
  for (const edge of edges) {
    for (const node of [edge.a, edge.b]) {
      if (!node.startsWith("@") && !depth.has(node)) {
        depth.set(node, 0);
        people.push(node);
      }
    }
  }
  for (let pass = 0; pass < people.length; pass++) {
    for (const edge of edges) {
      if (edge.a.startsWith("@") || edge.b.startsWith("@")) continue;
      depth.set(edge.b, Math.max(depth.get(edge.b), depth.get(edge.a) + 1));
    }
  }
  const layers = [];
  for (const node of people) (layers[depth.get(node)] = layers[depth.get(node)] || []).push(node);
  return `${layers.filter(Boolean).map((layer) => layer.join(" ∥ ")).join(" → ")} → ↑ rapor`;
}

function ortamFlow(room) {
  if (room.harita) return edgeFlow(room.harita);
  const on = room.uyeler.filter((m) => m.acik !== false);
  const team = on.filter((m) => !m.arac);
  const tools = on.filter((m) => m.arac);
  const makers = team.filter((m) => !m.son).map((m) => m.ad);
  const closers = team.filter((m) => m.son).map((m) => m.ad);
  let text = room.calisma === "bagimsiz" && closers.length && makers.length >= 2 ? `${makers.join(" ∥ ")} → ${closers.join(" → ")}` : [...makers, ...closers].join(" → ");
  if (tools.length) text += ` → ${tools.map((t) => t.ad).join(" ∥ ")}`;
  return `${text} → ↑ rapor`;
}

function renderEkip() {
  ekipUi.list.replaceChildren();
  ekipUi.nasil.hidden = !(ekipRooms.length && ortamTeklif.nasil);
  ekipUi.nasil.textContent = ortamTeklif.nasil ? `Sana önerilen çalışma şekli: ${ortamTeklif.nasil}` : "";
  ekipRooms.forEach((room, index) => {
    const box = document.createElement("div");
    box.className = "ekip-room" + (room.secili === false ? " off" : "");
    const head = document.createElement("label");
    head.className = "ekip-room-head";
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = room.secili !== false;
    check.addEventListener("change", () => {
      room.secili = check.checked;
      renderEkip();
    });
    const name = document.createElement("b");
    name.textContent = `${index + 1}. ${room.ad}`;
    head.append(check, name);
    const goal = document.createElement("small");
    goal.textContent = room.amac;
    const source = document.createElement("small");
    source.className = "ekip-reuse-note";
    source.hidden = !room.kaynak;
    source.textContent = room.kaynak ? `Kaynak: ${room.kaynak}. Oklar ve ayarları aynen kopyalanır; onay isteyen oklar yine sorar.` : "";
    const people = document.createElement("div");
    people.className = "ekip-people";
    for (const member of room.uyeler) {
      const chip = document.createElement("span");
      chip.className = "ekip-chip" + (member.acik === false ? " off" : "") + (member.arac ? " arac" : "");
      chip.append(makeDot(member.motor, memberInitial(member)));
      const label = document.createElement("span");
      label.textContent = `${member.arac ? "🔧 " : ""}${member.ad} · ${ENGINE_NAMES[member.motor] || member.motor}${member.son ? " · toparlar" : ""}${member.arac ? " · gerekince" : ""}`;
      chip.title = member.rol;
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "doc-remove";
      remove.textContent = member.acik === false ? "+" : "×";
      remove.title = member.acik === false ? "Geri al" : "Çıkar";
      remove.addEventListener("click", () => {
        member.acik = member.acik === false;
        if (!room.uyeler.some((m) => m.acik !== false && !m.arac)) member.acik = true; // odada en az bir kişi
        renderEkip();
      });
      if (room.harita) chip.append(label); // yeniden kullanılan ekip aynen kalır: kişi çıkarılırsa oklar bozulur
      else chip.append(label, remove);
      people.append(chip);
    }
    const flow = document.createElement("div");
    flow.className = "ortam-flow";
    const flowText = document.createElement("span");
    flowText.textContent = `Harita: ${ortamFlow(room)}`;
    const mode = document.createElement("button");
    mode.type = "button";
    mode.className = "ghost-button small";
    mode.textContent = room.calisma === "bagimsiz" ? "∥ Birbirini görmeden" : "→ Üst üste";
    mode.title = "Tıkla: üretenler birbirini görmeden mi düşünsün (farklı fikir), yoksa herkes öncekinin üstüne mi koysun (adım adım geliştirme)?";
    mode.addEventListener("click", () => {
      room.calisma = room.calisma === "bagimsiz" ? "sirayla" : "bagimsiz";
      renderEkip();
    });
    if (room.harita) flow.append(flowText);
    else flow.append(flowText, mode);
    const preview = document.createElement("div");
    preview.className = "ekip-preview";
    preview.dataset.index = String(index);
    box.append(head, goal, source, people, flow, preview);
    if (index < ekipRooms.length - 1) {
      const pass = document.createElement("button");
      pass.type = "button";
      pass.className = "ghost-button small ortam-gecis";
      pass.textContent = room.gecis === "otomatik" ? "↓ Sonuç sonraki odaya kendiliğinden geçer" : "↓ Sonuç sonraki odaya sana sorup geçer";
      pass.title = "Tıkla: sorarak ya da kendiliğinden";
      pass.addEventListener("click", () => {
        room.gecis = room.gecis === "otomatik" ? "sorarak" : "otomatik";
        renderEkip();
      });
      box.append(pass);
    }
    ekipUi.list.append(box);
  });
  paintEkipPreviews();
  queueEkipPreview();
  const chosen = ekipRooms.filter((r) => r.secili !== false);
  ekipUi.build.disabled = !chosen.length;
  if (!ekipRooms.length) {
    ekipUi.summary.textContent = "";
    return;
  }
  const sizes = chosen.map((r) => 1 + r.uyeler.filter((m) => m.acik !== false && !m.arac).length);
  const cap = ortamTeklif.sinir ? ` Mesaj başına çağrı sınırı ${ortamTeklif.sinir}; aşılacaksa önce sorar.` : "";
  ekipUi.summary.textContent = chosen.length
    ? `${chosen.length} alt oda. Moderatör bir odaya görev verirse o oda ${Math.min(...sizes) === Math.max(...sizes) ? Math.min(...sizes) : `${Math.min(...sizes)}-${Math.max(...sizes)}`} çağrı harcar (moderatörü dahil); 🔧 araç uzmanları yalnız gerekince konuşur, konuşunca +1.${cap} Kurmak ücretsiz.`
    : "En az bir oda seç.";
}

async function ekipSuggest(ai) {
  if (!ortamSecim.alan) {
    yolStatusText("Önce alanını seç.", true);
    return;
  }
  ekipUi.ai.disabled = true;
  ekipUi.ready.disabled = true;
  yolStatusText(ai ? "Şef sana en uygun ortamı düşünüyor… (1 çağrı)" : "");
  try {
    const data = await api("/api/ortam", {
      method: "POST",
      body: JSON.stringify({
        islem: ai ? "oner" : "hazir",
        alan: ortamSecim.alan,
        aciklama: ekipUi.text.value,
        araclar: ortamSecim.araclar,
        ek_arac: ekipUi.aracEk.value,
        ritim: ortamSecim.ritim,
        kredi: ortamSecim.kredi,
      }),
    });
    ekipRooms = data.odalar.map((room) => ({ ...room, secili: true }));
    ortamTeklif = { nasil: data.nasil || "", sinir: data.sinir || 0 };
    renderEkip();
    yolStatusText(data.not || (data.kaynak === "model" ? `${data.oneren} sana bu ortamı önerdi. İstemediğini çıkar, sonra kur.` : "Hazır başlangıç. İstemediğini çıkar, sonra kur."));
  } catch (error) {
    yolStatusText(error.message, true);
  } finally {
    ekipUi.ai.disabled = false;
    ekipUi.ready.disabled = false;
  }
}

async function ekipBuild() {
  const rooms = ekipRooms
    .filter((r) => r.secili !== false)
    .map(ekipServerRoom);
  if (!rooms.length) return;
  ekipUi.build.disabled = true;
  yolStatusText("Ortam kuruluyor…");
  try {
    const data = await api("/api/ortam", {
      method: "POST",
      body: JSON.stringify({ islem: "kur", aciklama: ekipUi.text.value, ritim: ortamSecim.ritim, kredi: ortamSecim.kredi, ortam: { nasil: ortamTeklif.nasil, sinir: ortamTeklif.sinir, odalar: rooms } }),
    });
    ekipRooms = [];
    ortamTeklif = { nasil: "", sinir: 0 };
    ekipUi.text.value = "";
    renderEkip();
    closeYol();
    await loadAll();
    ui.statusText.textContent = `Ortam kuruldu: ${data.kuruldu} alt oda. Moderatörün mesajında nasıl çalışacağın yazıyor.`;
  } catch (error) {
    yolStatusText(error.message, true);
    ekipUi.build.disabled = false;
  }
}

for (const button of ekipUi.tabs.querySelectorAll("button")) button.addEventListener("click", () => setYolTab(button.dataset.sekme));
ekipUi.ai.addEventListener("click", () => {
  if (!ekipUi.text.value.trim()) {
    yolStatusText("Önce ne yapmak istediğini yaz.", true);
    ekipUi.text.focus();
    return;
  }
  ekipSuggest(true);
});
ekipUi.ready.addEventListener("click", () => ekipSuggest(false));
ekipUi.reuseAdd.addEventListener("click", ekipReuse);
ekipUi.build.addEventListener("click", ekipBuild);
ekipUi.self.addEventListener("click", () => {
  closeYol();
  ui.statusText.textContent = "Soldaki ＋ ile alt odaları kendin aç; her odanın kadrosunu sen seçersin.";
  ui.input.focus();
});
ekipUi.bring.addEventListener("click", () => {
  closeYol();
  copyBringPrompt();
});

// ---- Geliştirme odası: bir cevabı Hata bildir / Öneri formuna taşı (göndermeden önce görülür) ------
const GELISTIRME_KAYNAK = "Kaynak: Geliştirme odası";

function devTopicActive() {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  return Boolean(topic && topic.gelistirme);
}

function messageExtraActions(message, meta) {
  if (typeof window.resolveMesajEylemleri === "function") window.resolveMesajEylemleri(message, meta);
  if (typeof window.aracMesajEylemleri === "function") window.aracMesajEylemleri(message, meta);
  if (!devTopicActive() || message.actor === "fatih") return;
  const send = document.createElement("button");
  send.type = "button";
  send.className = "take-clean";
  send.textContent = "↑ Öneri olarak gönder";
  send.title = "Bu metni Hata bildir / Öneri formuna taşır; göndermeden önce görüp düzeltirsin.";
  send.addEventListener("click", () => sendAsSuggestion(message.text));
  const dev = document.createElement("button");
  dev.type = "button";
  dev.className = "take-clean";
  dev.textContent = "⚙ Geliştiriciye ver";
  dev.title = "Bu öneriyi ayrı bir kopyada kodlatır, test ettirir; yayını sen onaylarsın.";
  dev.addEventListener("click", () => openGel(message.text));
  meta.append(send, dev);
}

async function sendAsSuggestion(text) {
  const body = `${GELISTIRME_KAYNAK}\n\n${text}`.slice(0, 4000);
  if (typeof window.destekAc === "function") {
    window.destekAc({ tur: "oneri", metin: body });
    return;
  }
  try {
    await navigator.clipboard.writeText(body);
    ui.statusText.textContent = "Öneri metni kopyalandı; Hata bildir formuna yapıştırabilirsin.";
  } catch {
    ui.statusText.textContent = "Öneri metni kopyalanamadı.";
  }
}

// ---- Geliştirici: Geliştirme odasındaki öneriyi ayrı kopyada kodlatır, test ettirir, onayla yayınlar ----
const gel = {
  panel: document.querySelector("#gelPanel"),
  backdrop: document.querySelector("#gelBackdrop"),
  close: document.querySelector("#gelClose"),
  open: document.querySelector("#gelOpen"),
  motor: document.querySelector("#gelMotor"),
  gemini: document.querySelector("#gelGemini"),
  yayin: document.querySelector("#gelYayin"),
  check: document.querySelector("#gelCheck"),
  checks: document.querySelector("#gelChecks"),
  oneri: document.querySelector("#gelOneri"),
  seviye: document.querySelector("#gelSeviye"),
  start: document.querySelector("#gelStart"),
  sira: document.querySelector("#gelSira"),
  siraListe: document.querySelector("#gelSiraListe"),
  siraNeden: document.querySelector("#gelSiraNeden"),
  siraSurdur: document.querySelector("#gelSiraSurdur"),
  job: document.querySelector("#gelJob"),
  jobTitle: document.querySelector("#gelJobTitle"),
  jobState: document.querySelector("#gelJobState"),
  jobSteps: document.querySelector("#gelJobSteps"),
  jobAsk: document.querySelector("#gelJobAsk"),
  jobReasons: document.querySelector("#gelJobReasons"),
  jobFiles: document.querySelector("#gelJobFiles"),
  jobReport: document.querySelector("#gelJobReport"),
  jobLink: document.querySelector("#gelJobLink"),
  publish: document.querySelector("#gelPublish"),
  force: document.querySelector("#gelForce"),
  stop: document.querySelector("#gelStop"),
  done: document.querySelector("#gelDone"),
  status: document.querySelector("#gelStatus"),
};
let gelTimer = null;
const GEL_DURUM = {
  hazirlaniyor: "Hazırlanıyor: ayrı kopya hazırlanıyor.",
  kod: "Kod yazılıyor.",
  test: "Testler koşuluyor.",
  denetim: "Değişiklik denetleniyor.",
  hazir: "Hazır: testler geçti, denetim temiz.",
  onay: "Durdu: sana sormam gereken şeyler var.",
  yayinlandi: "Yayınlandı.",
  hata: "Yapılamadı.",
  iptal: "Durduruldu.",
};
const GEL_CALISAN = ["hazirlaniyor", "kod", "test", "denetim"];

function gelSay(text, isError = false) {
  gel.status.textContent = text;
  gel.status.classList.toggle("error", isError);
}

function renderGelChecks(items) {
  gel.checks.replaceChildren();
  for (const item of items || []) {
    const row = document.createElement("div");
    row.className = `destek-check ${item.durum}`;
    const mark = document.createElement("span");
    mark.className = "mark";
    mark.textContent = item.durum === "iyi" ? "✓" : item.durum === "uyari" ? "!" : "✕";
    const title = document.createElement("b");
    title.textContent = item.baslik;
    const text = document.createElement("p");
    text.textContent = item.aciklama;
    row.append(mark, title, text);
    if (item.eylem === "ghbagla") {
      const fix = document.createElement("button");
      fix.type = "button";
      fix.className = "ghost-button small";
      fix.textContent = "GitHub'ı bağla";
      fix.title = "Terminal açılır: gh kurulur ve GitHub'a girersin. Yönetici şifresi gerekmez.";
      fix.addEventListener("click", async () => {
        const data = await gelPost({ islem: "ghbagla" }, "Terminal açılıyor…");
        if (data && data.gh) gelSay(data.gh.acildi ? "Terminal açıldı: adımları izle, bitince Kontrol et'e bas." : data.gh.mesaj, !data.gh.acildi);
      });
      row.append(fix);
    }
    gel.checks.append(row);
  }
}

function renderGelSira(data) {
  const list = data.sira || [];
  gel.sira.hidden = !list.length;
  gel.siraListe.replaceChildren();
  for (const item of list) {
    const li = document.createElement("li");
    const title = document.createElement("span");
    title.textContent = item.baslik || "İş";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost-button small";
    remove.textContent = "Kaldır";
    remove.title = DIL.t("Bu işi sıradan çıkarır; metni kaybolmaz, kayıtta kalır.");
    remove.addEventListener("click", () => gelPost({ islem: "sira_kaldir", id: item.id }));
    li.append(title, remove);
    gel.siraListe.append(li);
  }
  gel.siraNeden.textContent = data.sira_neden || "";
  gel.siraSurdur.hidden = !data.sira_surdur;
}

function renderGel(data) {
  const set = data.ayar || {};
  gel.open.checked = Boolean(set.acik);
  gel.gemini.checked = Boolean(set.gemini_kod);
  gel.motor.querySelector('option[value="gemini"]').disabled = !set.gemini_kod; // Gemini kapalıyken kodu yazan seçilemez
  gel.motor.value = set.motor || "gpt";
  gel.yayin.value = set.yayin || "elle";
  window.gelistirici = { acik: Boolean(set.acik) };
  const job = data.is;
  gel.job.hidden = !job;
  gel.start.disabled = !set.acik; // iş sürerken de verilebilir: sıraya girer ve sırası gelince kendiliğinden başlar
  renderGelSira(data);
  if (!job) return;
  const running = GEL_CALISAN.includes(job.durum);
  gel.jobTitle.textContent = job.baslik || "İş";
  gel.jobState.textContent = data.yayinda ? "Yayınlanıyor…" : GEL_DURUM[job.durum] || job.durum;
  gel.jobSteps.replaceChildren();
  for (const step of (job.adimlar || []).slice(-6)) {
    const li = document.createElement("li");
    li.textContent = `${step.z} · ${step.t}`;
    gel.jobSteps.append(li);
  }
  gel.jobReasons.replaceChildren();
  for (const reason of job.sebepler || []) {
    const li = document.createElement("li");
    li.textContent = reason;
    gel.jobReasons.append(li);
  }
  gel.jobAsk.hidden = !(job.sebepler || []).length;
  gel.jobFiles.textContent = (job.degisen || []).length ? `Değişen dosyalar (${job.degisen.length}): ${job.degisen.slice(0, 12).join(", ")}` : "";
  const bits = [];
  if (job.ozet) bits.push(`Özet: ${job.ozet}`);
  if (job.surum) bits.push(`Sürüm: ${job.surum}`);
  if (job.cagri) bits.push(`Çağrı: ${job.cagri}`);
  if (job.veri) bits.push(`Veri: ${job.veri}`);
  if (job.gemini) bits.push("Bu işin istemi Gemini'ye (Google) gitti");
  if (job.hata) bits.push(job.hata);
  gel.jobReport.textContent = bits.join(" · ");
  gel.jobLink.replaceChildren();
  if (typeof job.pr === "string" && job.pr.startsWith("https://github.com/")) {
    const link = document.createElement("a");
    link.href = job.pr;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "GitHub'da gör";
    gel.jobLink.append(link);
  }
  gel.publish.hidden = job.durum !== "hazir" || Boolean(data.yayinda); // yayın sürerken ikinci tık yok
  gel.force.hidden = job.durum !== "onay" || Boolean(data.yayinda);
  gel.stop.hidden = !running;
  gel.done.hidden = running;
}

async function gelPost(body, message = "") {
  if (message) gelSay(message);
  try {
    const data = await api("/api/gelistirici", { method: "POST", body: JSON.stringify(body) });
    renderGel(data);
    if (data.kontrol) renderGelChecks(data.kontrol);
    if (message) gelSay("");
    return data;
  } catch (error) {
    gelSay(error.message, true);
    return null;
  }
}

async function loadGel() {
  try {
    renderGel(await api("/api/gelistirici"));
  } catch (error) {
    gelSay(error.message, true);
  }
}

function openGel(text = "") {
  if (ui.settingsPanel.classList.contains("open")) closeSettings();
  gel.backdrop.hidden = false;
  gel.panel.classList.add("open");
  gel.panel.setAttribute("aria-hidden", "false");
  if (text) gel.oneri.value = String(text).slice(0, 4000);
  gelSay("");
  loadGel();
  window.clearInterval(gelTimer);
  gelTimer = window.setInterval(loadGel, 2500);
}

function closeGel() {
  window.clearInterval(gelTimer);
  gel.panel.classList.remove("open");
  gel.panel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { gel.backdrop.hidden = true; }, 180);
}

gel.close.addEventListener("click", closeGel);
gel.backdrop.addEventListener("click", closeGel);
gel.open.addEventListener("change", () => gelPost({ islem: "ayar", acik: gel.open.checked }));
gel.motor.addEventListener("change", () => gelPost({ islem: "ayar", motor: gel.motor.value }));
gel.gemini.addEventListener("change", () => gelPost({ islem: "ayar", gemini_kod: gel.gemini.checked }));
gel.yayin.addEventListener("change", () => gelPost({ islem: "ayar", yayin: gel.yayin.value }));
gel.check.addEventListener("click", () => gelPost({ islem: "kontrol" }, "Bakıyor…"));
gel.start.addEventListener("click", async () => {
  const data = await gelPost({ islem: "baslat", oneri: gel.oneri.value, seviye: gel.seviye.value }, "Başlatılıyor…");
  if (data) {
    gel.oneri.value = "";
    if (data.mesaj) gelSay(data.mesaj); // sıraya alındıysa kaçıncı sırada olduğu
  }
});
gel.siraSurdur.addEventListener("click", () => gelPost({ islem: "sira_surdur" }, "Sıradaki iş başlatılıyor…"));
gel.publish.addEventListener("click", () => gelPost({ islem: "yayinla" }, "Yayınlanıyor…"));
gel.force.addEventListener("click", () => {
  if (window.confirm(DIL.t("Sorulan şeylere rağmen yayınlansın mı? Yayın herkesin güncellemesine gider."))) {
    gelPost({ islem: "yayinla", zorla: true }, "Yayınlanıyor…");
  }
});
gel.stop.addEventListener("click", () => gelPost({ islem: "iptal" }, "Durduruluyor…"));
gel.done.addEventListener("click", () => gelPost({ islem: "vazgec" }));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && gel.panel.classList.contains("open")) closeGel();
});

// ---- Üst çubuk: sayfa kayarken sabit kalsın mı, hangi düğmeler görünsün (bu tarayıcıda saklanır) ----
const BAR_KEY = "ustCubuk";
const BAR_BUTTONS = [
  ["meetButton", "Toplantı"],
  ["sirketButton", "Şirket"],
  ["mapButton", "Harita"],
  ["verimButton", "Verim"],
  ["yolButton", "Yol"],
  ["kadroButton", "Kadro"],
  ["cardsButton", "Kartlar"],
  ["cleanButton", "Temiz metin"],
  ["senaryoButton", "Film Yapım"],
  ["destekButton", "Hata bildir"],
];

function loadBar() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(BAR_KEY) || "{}");
    return { sabit: saved.sabit !== false, gizli: Array.isArray(saved.gizli) ? saved.gizli : [] };
  } catch {
    return { sabit: true, gizli: [] };
  }
}

function saveBar(value) {
  try {
    window.localStorage.setItem(BAR_KEY, JSON.stringify(value));
  } catch {
    /* gizli pencerede saklanamayabilir; bu açılışta yine uygulanır */
  }
}

function applyBar(value = loadBar()) {
  document.body.classList.toggle("bar-free", !value.sabit);
  for (const [id] of BAR_BUTTONS) document.querySelector(`#${id}`).classList.toggle("bar-hidden", value.gizli.includes(id));
}

function renderBarSettings() {
  const value = loadBar();
  const sticky = document.querySelector("#barSticky");
  sticky.checked = value.sabit;
  const box = document.querySelector("#barButtons");
  box.replaceChildren();
  for (const [id, label] of BAR_BUTTONS) {
    const line = document.createElement("label");
    line.className = "check-line";
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = !value.gizli.includes(id);
    check.addEventListener("change", () => {
      const now = loadBar();
      now.gizli = check.checked ? now.gizli.filter((x) => x !== id) : [...new Set([...now.gizli, id])];
      saveBar(now);
      applyBar(now);
    });
    line.append(check, document.createTextNode(` ${label}`));
    box.append(line);
  }
}

document.querySelector("#barSticky").addEventListener("change", (event) => {
  const now = loadBar();
  now.sabit = event.target.checked;
  saveBar(now);
  applyBar(now);
});
applyBar();
renderBarSettings();

let pollingStarted = false;

async function loadAll() {
  try {
    const data = await api("/api/bootstrap");
    lastMessagesSignature = "";
    renderHesap(data.hesap);
    if (data.user_name) {
      actorNames.fatih = data.user_name;
      actorInitials.fatih = data.user_name.charAt(0).toLocaleUpperCase(DIL.kisa()) || "F";
    }
    ui.sideUser.textContent = actorNames.fatih;
    ui.sideAvatar.textContent = actorInitials.fatih;
    renderTopics(data.konular, data.aktif); // önce konular: mesaj düğmeleri hangi konuda olduğumuza bakar
    if (data.kapi) frontState = { ...frontState, ...data.kapi };
    renderMessages(data.messages);
    setConfigState(data);
    renderAvailability(data.availability);
    renderStatus(data.status);
    renderUpdate(data.guncelleme);
    renderAutoUpdate(data.guncelleme);
    if (data.yol) renderYol(data.yol);
    renderProject(data.proje);
    if (data.proje) refreshProject(); // genel akış açılışta da dolu gelsin
    if (data.kadro) {
      renderRoster(data.kadro);
      const roomKey = `${data.aktif.konu}/${data.aktif.oda}`;
      if (data.proje && data.aktif.oda === data.proje.ana_oda) kadroSeen.add(roomKey); // ana oda hazır kurulu
      if (data.yol && data.yol.karsilama && !yolSeen.has(data.aktif.konu)) {
        // Yeni (boş) konuda önce karşılama: üç soru, sonra aşamalar. "Kendim kurarım" kadroyu açar.
        yolSeen.add(data.aktif.konu);
        kadroSeen.add(roomKey);
        openYol(true);
      } else if (!data.kadro.hazir && data.kadro.sohbet_bos && !kadroSeen.has(roomKey)) {
        kadroSeen.add(roomKey); // boş yeni odaya girerken kadro ekranı bir kez kendiliğinden açılır
        openKadro(true);
      }
    }
    callsSoFar = data.cagri_sayisi || 0;
    callsDetail = data.cagri_ayrinti || { hata: 0, yedek: 0 };
    renderFront(data.kapi);
    renderMeet();
    restoreDraft();
    refreshCost();
    renderDocuments(data.documents, data.limits);
    resizeInput();
    ui.input.focus();
    window.scrollTo(0, document.body.scrollHeight);
    if (!pollingStarted) {
      pollingStarted = true;
      startPolling();
    }
  } catch (error) {
    ui.statusText.textContent = error.message;
    ui.statusDot.classList.add("error");
  }
}

for (const button of document.querySelectorAll(".top-actions .icon-button")) {
  if (!button.title) button.title = button.lastElementChild.textContent.trim();
}
// ---- Uygulama ayarları (sol alttaki adın): Profil, Kişiselleştirme, Görünüm, Ses, Bildirimler,
// Bağlantılar, Kullanım, Gizlilik, Güncelleme. Odaya özel ayarlar (roller, tur, çalışma şekli) üstteki ⚙'de.
const appSettings = {
  root: document.querySelector("#appSettings"),
  title: document.querySelector("#asTitle"),
  search: document.querySelector("#asSearch"),
  message: document.querySelector("#asMessage"),
  tabs: [...document.querySelectorAll("#appSettings .as-tab")],
  secs: [...document.querySelectorAll("#appSettings .as-sec")],
  current: "profil",
  profile: null,
  saveTimer: null,
};

function asSay(text, error = false) {
  appSettings.message.textContent = text;
  appSettings.message.classList.toggle("error", error);
}

function readPref(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key) || "{}") || {};
  } catch {
    return {};
  }
}

function writePref(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* saklanamadı: bu açılışta geçerli */
  }
}

// Bölmeli seçim düğmeleri (Kısa / Normal / Ayrıntılı gibi).
function setSeg(seg, value) {
  for (const button of seg.querySelectorAll("button")) {
    const on = button.dataset.v === String(value);
    button.classList.toggle("active", on);
    button.setAttribute("aria-checked", String(on));
    button.setAttribute("role", "radio");
  }
}

function onSeg(seg, handler) {
  seg.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-v]");
    if (!button) return;
    setSeg(seg, button.dataset.v);
    handler(button.dataset.v);
  });
}

function showAppSection(sec) {
  const section = appSettings.secs.find((s) => s.dataset.sec === sec) || appSettings.secs[0];
  appSettings.current = section.dataset.sec;
  for (const s of appSettings.secs) s.hidden = s !== section;
  for (const tab of appSettings.tabs) {
    const on = tab.dataset.sec === appSettings.current;
    tab.classList.toggle("active", on);
    tab.setAttribute("aria-current", on ? "page" : "false");
  }
  appSettings.title.textContent = section.dataset.title;
  asSay("");
  if (appSettings.current === "kullanim") refreshUsage();
  if (appSettings.current === "kullanim" && typeof window.yukAyarYukle === "function") window.yukAyarYukle();
  if (appSettings.current === "kullanim" && typeof window.gozYukle === "function") window.gozYukle();
  if (appSettings.current === "zamanli") refreshZamanli();
  if (appSettings.current === "ogrenilen") refreshOgrenilen();
  if (appSettings.current === "resolve" && typeof window.resolveAyarYukle === "function") window.resolveAyarYukle();
  if (appSettings.current === "resolve" && typeof window.gorevAyarYukle === "function") window.gorevAyarYukle();
  if (appSettings.current === "araclar" && typeof window.aracAyarYukle === "function") window.aracAyarYukle();
  if (appSettings.current === "yedek" && typeof window.yedekAyarYukle === "function") window.yedekAyarYukle();
  if (appSettings.current === "yz" && typeof window.yzAyarYukle === "function") window.yzAyarYukle();
  if (appSettings.current === "ses") renderVoiceSettings();
}

// ---- Zamanlı turlar (Ayarlar): bir konunun ana odasına belirli saatte kendiliğinden mesaj gider ----
async function zamanliPost(body) {
  try {
    renderZamanli(await api("/api/zamanli", { method: "POST", body: JSON.stringify(body) }));
    asSay("Kaydedildi.");
  } catch (error) {
    asSay(error.message, true);
    refreshZamanli();
  }
}

async function refreshZamanli() {
  try {
    renderZamanli(await api("/api/zamanli"));
  } catch (error) {
    asSay(error.message, true);
  }
}

function zamanliLine(item) {
  const after = item.sonra === "haftalik" ? "sonra haftada bir" : "sonra durur";
  const next = item.acik ? (item.sonraki ? `sıradaki: ${item.sonraki}` : "sıradaki tur yok") : "kapalı";
  return `Her gün ${item.saat}, ${item.gun} gün, ${after} · çağrı sınırı ${item.sinir} · ${item.sayi} tur yapıldı · ${next}`;
}

function renderZamanli(data) {
  const list = document.querySelector("#zamanliListe");
  const items = data.gorevler || [];
  list.replaceChildren();
  document.querySelector("#zamanliBos").hidden = items.length > 0;
  for (const item of items) {
    const row = document.createElement("div");
    row.className = "as-row";
    const text = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = item.konu_ad;
    const info = document.createElement("small");
    info.textContent = zamanliLine(item);
    text.append(name, info);
    const actions = document.createElement("span");
    actions.className = "version-actions";
    const toggle = document.createElement("input");
    toggle.type = "checkbox";
    toggle.className = "as-switch";
    toggle.checked = item.acik;
    toggle.setAttribute("aria-label", `${item.konu_ad} zamanlı turu açık`);
    toggle.addEventListener("change", () => zamanliPost({ islem: toggle.checked ? "ac" : "kapat", konu: item.konu }));
    const now = document.createElement("button");
    now.type = "button";
    now.className = "ghost-button small";
    now.textContent = "Şimdi çalıştır";
    now.addEventListener("click", () => {
      if (now.dataset.emin !== "1") {
        now.dataset.emin = "1";
        now.textContent = "Emin misin? Çağrı harcar";
        return;
      }
      zamanliPost({ islem: "simdi", konu: item.konu });
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "ghost-button small";
    remove.textContent = "Sil";
    remove.addEventListener("click", () => zamanliPost({ islem: "sil", konu: item.konu }));
    actions.append(toggle, now, remove);
    row.append(text, actions);
    list.append(row);
  }
}

// ---- Öğrenilenler (Ayarlar): bekleyen kartlar onaylanınca bilgi olur; hiçbiri çağrı harcamaz ----
const ogrenilen = { istem: "" };
const OGRENILEN_DURUM = { bekliyor: "Onay bekliyor", aktif: "Aktif", kapali: "Kapalı" };

async function refreshOgrenilen() {
  try {
    renderOgrenilen(await api("/api/ogrenilen"));
  } catch (error) {
    asSay(error.message, true);
  }
}

async function ogrenilenPost(body, sayi) {
  try {
    const data = await api("/api/ogrenilen", { method: "POST", body: JSON.stringify(body) });
    renderOgrenilen(data);
    if (sayi && body.islem === "ekle") {
      const skipped = (data.atlanan || []).map((a) => `${a.baslik} (${a.neden})`).join("; ");
      asSay(`${data.eklenen} kart eklendi, onay bekliyor.${skipped ? ` Atlanan: ${skipped}` : ""}`);
      document.querySelector("#ogrenilenMetin").value = "";
    } else {
      asSay("Kaydedildi.");
    }
  } catch (error) {
    asSay(error.message, true);
    refreshOgrenilen();
  }
}

function ogrenilenButton(label, onClick) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "ghost-button small";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

function renderOgrenilen(data) {
  ogrenilen.istem = data.istem || "";
  const list = document.querySelector("#ogrenilenListe");
  const cards = data.kartlar || [];
  list.replaceChildren();
  document.querySelector("#ogrenilenBos").hidden = cards.length > 0;
  for (const card of cards) {
    const row = document.createElement("div");
    row.className = "as-row";
    const text = document.createElement("div");
    const name = document.createElement("b");
    name.textContent = card.baslik;
    const meta = document.createElement("small");
    const state = card.eski && card.durum === "aktif" ? "Süresi doldu" : OGRENILEN_DURUM[card.durum] || card.durum;
    meta.textContent = `${state} · konu: ${card.konu} · ${card.tarih} · etiket: ${card.etiket.join(", ")}`;
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.textContent = "Kartı gör";
    const body = document.createElement("small");
    body.className = "as-note";
    body.textContent = card.metin + (card.kaynak ? `\nKaynak: ${card.kaynak}` : "");
    details.append(summary, body);
    text.append(name, meta, details);
    const actions = document.createElement("span");
    actions.className = "version-actions";
    if (card.durum === "aktif") {
      actions.append(ogrenilenButton("Kapat", () => ogrenilenPost({ islem: "kapat", id: card.id })));
    } else {
      actions.append(ogrenilenButton("Onayla", () => ogrenilenPost({ islem: "onayla", id: card.id })));
    }
    const remove = ogrenilenButton("Sil", () => ogrenilenPost({ islem: "sil", id: card.id }));
    actions.append(remove);
    row.append(text, actions);
    list.append(row);
  }
  const takip = data.takip || {};
  const info = document.querySelector("#takipBilgi");
  info.textContent = takip.kurulu
    ? `Kurulu · ${takip.acik ? "açık" : "kapalı"} · ${takip.tur} tur yapıldı${takip.sonraki ? ` · sıradaki: ${takip.sonraki}` : ""}`
    : "Kurulu değil.";
  const setup = document.querySelector("#takipKur");
  setup.disabled = Boolean(takip.kurulu);
  setup.dataset.emin = "";
  setup.textContent = "Haftalık takibi kur";
}

document.querySelector("#ogrenilenEkle")?.addEventListener("click", () => {
  ogrenilenPost({ islem: "ekle", metin: document.querySelector("#ogrenilenMetin").value }, true);
});

document.querySelector("#ogrenilenIstem")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(ogrenilen.istem);
    asSay("Kart biçimi kopyalandı. Bir yapay zekâya yapıştırıp bulduklarını bu biçimde yazmasını iste.");
  } catch {
    asSay("Kopyalanamadı; tarayıcı izin vermedi.", true);
  }
});

document.querySelector("#takipKur")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  if (button.dataset.emin !== "1") {
    button.dataset.emin = "1";
    button.textContent = "Emin misin? GPT internetle arar, çağrı harcar";
    return;
  }
  ogrenilenPost({ islem: "takip_kur" });
});

async function openAppSettings(sec = appSettings.current) {
  setSideMenu(false);
  setSidebar(false);
  if (ui.settingsPanel.classList.contains("open")) closeSettings();
  appSettings.root.hidden = false;
  document.body.classList.add("as-open");
  appSettings.search.value = "";
  filterAppSettings();
  showAppSection(sec);
  const tab = appSettings.tabs.find((t) => t.dataset.sec === appSettings.current);
  if (tab) tab.focus();
  try {
    renderGeneral(await api("/api/genel"));
  } catch (error) {
    asSay(error.message, true);
  }
}

function closeAppSettings() {
  appSettings.root.hidden = true;
  document.body.classList.remove("as-open");
}

// ---- 85 House hesabı: giriş yeni sekmede açılır, bu sayfa bitene kadar sorar ----
let hesapSorgu = 0;
let hesapGirisYapili = false; // düğme metni çevrilebildiği için durum metinden okunmaz
function renderHesap(hesap) {
  const satir = document.querySelector("#hesapSatir");
  if (!satir || !hesap) return;
  hesapGirisYapili = Boolean(hesap.giris);
  satir.hidden = !hesap.acik;
  document.querySelector("#hesapBilgi").textContent = hesap.giris ? `${hesap.ad}${hesap.eposta ? " · " + hesap.eposta : ""}` : "";
  document.querySelector("#hesapDugme").textContent = hesap.giris ? "Çıkış yap" : "85 House ile giriş yap";
  const alt = document.querySelector("#hesapAlt");
  alt.classList.toggle("error", Boolean(hesap.hata));
  alt.textContent = hesap.hata
    || (hesap.bekliyor ? "Tarayıcıda girişi bitir; bitince burada görünür."
      : hesap.giris ? "Bu bilgisayardaki ad ve e-posta. Çıkış yapınca silinir; sohbetlerine dokunmaz."
        : "Hesabınla giriş yaparsan adın ve e-postan bu bilgisayarda görünür. Sohbetlerin ve belgelerin hiçbir zaman gönderilmez.");
}

async function hesapBekle() {
  const sira = ++hesapSorgu;
  for (let i = 0; i < 300 && sira === hesapSorgu; i += 1) {
    await new Promise((r) => window.setTimeout(r, 2000));
    if (sira !== hesapSorgu) return;
    try {
      const hesap = await api("/api/hesap");
      renderHesap(hesap);
      if (hesap.giris || hesap.hata || !hesap.bekliyor) return;
    } catch { return; }
  }
}

document.querySelector("#hesapDugme")?.addEventListener("click", async () => {
  const dugme = document.querySelector("#hesapDugme");
  try {
    if (hesapGirisYapili) {
      hesapSorgu += 1;
      renderHesap(await api("/api/hesap", { method: "POST", body: JSON.stringify({ islem: "cikis" }) }));
      return;
    }
    const pencere = window.open("about:blank", "_blank"); // tıklama anında açılır, engellenmez
    const veri = await api("/api/hesap", { method: "POST", body: JSON.stringify({ islem: "baslat" }) });
    if (pencere) pencere.location.href = veri.adres;
    else window.location.href = veri.adres;
    renderHesap(await api("/api/hesap"));
    hesapBekle();
  } catch (error) {
    const alt = document.querySelector("#hesapAlt");
    alt.classList.add("error");
    alt.textContent = error.message;
  }
});

function renderGeneral(data) {
  appSettings.profile = data.profil;
  document.querySelector("#pfAd").value = data.ad;
  document.querySelector("#pfAdUyari").hidden = !data.ad_ortamdan;
  document.querySelector("#asAvatar").textContent = actorInitials.fatih;
  const select = document.querySelector("#pfIs");
  if (select.options.length === 1) {
    for (const item of data.is_alanlari) select.append(new Option(item.ad, item.id));
  }
  document.querySelector("#pfHitap").value = data.profil.hitap;
  select.value = data.profil.is;
  document.querySelector("#pfDil").value = data.profil.dil;
  document.querySelector("#pfHakkimda").value = data.profil.hakkimda;
  document.querySelector("#pfTercihler").value = data.profil.tercihler;
  document.querySelector("#pfGonder").checked = data.profil.gonder;
  ui.notifyOn.checked = data.bildirim;
  bildirimDurumYaz();
  document.querySelector("#asFolder").textContent = `Klasör: ${data.veri_klasoru}`;
}

function collectProfile() {
  return {
    dil: document.querySelector("#pfDil").value,
    hitap: document.querySelector("#pfHitap").value,
    is: document.querySelector("#pfIs").value,
    hakkimda: document.querySelector("#pfHakkimda").value,
    tercihler: document.querySelector("#pfTercihler").value,
    gonder: document.querySelector("#pfGonder").checked,
  };
}

// Profil yazdıkça kendiliğinden kaydedilir (kaydet düğmesi yok, Claude'daki gibi).
function scheduleProfileSave() {
  clearTimeout(appSettings.saveTimer);
  asSay("Kaydediliyor…");
  appSettings.saveTimer = setTimeout(async () => {
    try {
      const data = await api("/api/genel", { method: "POST", body: JSON.stringify({ islem: "profil", profil: collectProfile() }) });
      appSettings.profile = data.profil;
      asSay("Kaydedildi. Sonraki mesajda geçerli.");
    } catch (error) {
      asSay(error.message, true);
    }
  }, 600);
}

for (const id of ["#pfHitap", "#pfHakkimda", "#pfTercihler"]) {
  document.querySelector(id).addEventListener("input", scheduleProfileSave);
}
for (const id of ["#pfIs", "#pfGonder"]) {
  document.querySelector(id).addEventListener("change", scheduleProfileSave);
}
// Ad yazdıkça değil, alan bitince kaydedilir: yarım adlar eski ad listesine girmesin.
document.querySelector("#pfAd").addEventListener("change", async (event) => {
  try {
    const data = await api("/api/genel", { method: "POST", body: JSON.stringify({ islem: "ad", ad: event.target.value }) });
    await loadAll();
    renderGeneral(data);
    asSay("Kaydedildi. Sonraki mesajda geçerli.");
  } catch (error) {
    asSay(error.message, true);
  }
});
// Dil seçilince arayüz hemen değişir; seçim profile yazılır (model yanıtları da o dilde olur).
document.querySelector("#pfDil").addEventListener("change", (event) => {
  DIL.ayarla(event.target.value);
  scheduleProfileSave();
});
// Başka tarayıcıda ya da ilk açılışta tarayıcı seçimi bilmiyorsa sunucudaki seçim geçerlidir.
async function syncLanguage() {
  try {
    const data = await api("/api/genel");
    if (data.profil && data.profil.dil && data.profil.dil !== DIL.kod()) DIL.ayarla(data.profil.dil);
  } catch {
    /* sunucu yanıt vermezse tarayıcıdaki seçim kalır */
  }
}
// Yanıt uzunluğu (kısa / orta / serbest) bütün odalarda aynıdır: genel ayara yazılır.
document.querySelector("#lengthSelect").addEventListener("change", (event) => saveShared({ uzunluk: event.target.value }));

// Bildirim ve model adları bütün odalarda aynıdır: genel ayara yazılır, oda ayarına dokunmaz.
async function saveShared(fields) {
  asSay("Kaydediliyor…");
  try {
    await api("/api/genel", { method: "POST", body: JSON.stringify({ islem: "ayar", ...fields }) });
    for (const config of [cfgState.genel, cfgState.oda]) if (config) Object.assign(config, fields);
    asSay("Kaydedildi.");
  } catch (error) {
    asSay(error.message, true);
  }
}
ui.notifyOn.addEventListener("change", () => saveShared({ bildirim: ui.notifyOn.checked }));
ui.modelNames.addEventListener("change", () => saveShared({ modeller: collectModelNames() }));

// Profil rengi (baş harf): bu tarayıcıda saklanır.
const PROFILE_COLORS = ["#e6d6a7", "#e19b6b", "#86aef2", "#73d9a0", "#c99be6", "#ec7d75"];
function applyProfileColor(color) {
  document.documentElement.style.setProperty("--fatih", color);
}
function renderProfileColors() {
  const current = readPref("profil").renk || PROFILE_COLORS[0];
  const box = document.querySelector("#asColors");
  box.replaceChildren();
  for (const color of PROFILE_COLORS) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "as-color";
    button.style.background = color;
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(color === current));
    button.setAttribute("aria-label", `Renk ${color}`);
    button.classList.toggle("active", color === current);
    button.addEventListener("click", () => {
      writePref("profil", { ...readPref("profil"), renk: color });
      applyProfileColor(color);
      renderProfileColors();
    });
    box.append(button);
  }
}
if (readPref("profil").renk) applyProfileColor(readPref("profil").renk);
renderProfileColors();

// Görünüm: yazı boyutu, mesaj aralığı, sağ panelin açılıştaki hâli.
const LOOK_KEY = "gorunum";
function applyLook() {
  const look = { boyut: "normal", aralik: "rahat", panel: "son", ...readPref(LOOK_KEY) };
  document.documentElement.classList.toggle("yazi-kucuk", look.boyut === "kucuk");
  document.documentElement.classList.toggle("yazi-buyuk", look.boyut === "buyuk");
  document.body.classList.toggle("aralik-sik", look.aralik === "sik");
  setSeg(document.querySelector("#apBoyut"), look.boyut);
  setSeg(document.querySelector("#apAralik"), look.aralik);
  setSeg(document.querySelector("#apPanel"), look.panel);
  return look;
}
for (const [id, key] of [["#apBoyut", "boyut"], ["#apAralik", "aralik"], ["#apPanel", "panel"]]) {
  onSeg(document.querySelector(id), (value) => {
    writePref(LOOK_KEY, { ...readPref(LOOK_KEY), [key]: value });
    applyLook();
    asSay("Uygulandı.");
  });
}
applyLook();

// Ses: sesli konuşmanın kiminle başlayacağı, susunca gönderme süresi, okuma hızı ve sesi.
// Ses dinleme bloğu sayfa açılırken de okur: sabit yerine düz ad (tanımlanmadan önce çağrılabilir).
function voicePrefs() {
  return { kim: "sor", sure: 1800, hiz: 1, ses: "", ...readPref("sesAyar") };
}
function saveVoicePref(key, value) {
  writePref("sesAyar", { ...voicePrefs(), [key]: value });
  asSay("Kaydedildi.");
}
function renderVoiceSettings() {
  const prefs = voicePrefs();
  document.querySelector("#vsKim").value = prefs.kim;
  setSeg(document.querySelector("#vsSure"), prefs.sure);
  setSeg(document.querySelector("#vsHiz"), prefs.hiz);
  const select = document.querySelector("#vsSes");
  select.replaceChildren(new Option(DIL.t("Otomatik (Türkçe)"), ""));
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  for (const v of voices.filter((x) => x.lang && x.lang.toLowerCase().startsWith(DIL.kisa()))) select.append(new Option(`${v.name}${v.localService ? "" : " (internet)"}`, v.name));
  select.value = prefs.ses;
  document.querySelector("#vsSesIpucu").textContent = voices.length && !SesSec.iyiVarMi(voices, DIL.kisa())
    ? "Daha doğal ses için Sistem Ayarları › Erişilebilirlik › Konuşulan İçerik › Sistem Sesi › Sesleri Yönet'ten bu dilin Gelişmiş ya da Premium sesini indir."
    : "";
  document.querySelector("#vsTanima").textContent = SpeechRec
    ? "Bu tarayıcının kendi ses tanıması var: sesli konuşma eller serbest çalışır."
    : localReady()
      ? "Bu tarayıcıda (Opera gibi) ses tanıma yok; 85 Dialab Mac'in kendi konuşma tanımasını kullanıyor: eller serbest, kredi harcamaz."
      : "Bu tarayıcıda (Opera gibi) ses tanıma yok. Mac'in yerel ses tanımasını bir kez kur: eller serbest çalışır, kredi harcamaz. Kurmazsan Mac diktesiyle konuşursun (🌐 / Fn iki kez).";
  document.querySelector("#vsSafari").hidden = Boolean(SpeechRec) || localReady();
  renderLocalButtons();
}
document.querySelector("#vsKim").addEventListener("change", (event) => saveVoicePref("kim", event.target.value));
onSeg(document.querySelector("#vsSure"), (value) => saveVoicePref("sure", Number(value)));
onSeg(document.querySelector("#vsHiz"), (value) => saveVoicePref("hiz", Number(value)));
document.querySelector("#vsSes").addEventListener("change", (event) => {
  saveVoicePref("ses", event.target.value);
  pickTurkishVoice();
});
document.querySelector("#vsDene").addEventListener("click", () => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  pickTurkishVoice();
  const sample = new SpeechSynthesisUtterance(`Merhaba ${appSettings.profile?.hitap || actorNames.fatih}, sesim böyle.`);
  sample.lang = DIL.tag();
  sample.rate = voicePrefs().hiz;
  if (turkishVoice) sample.voice = turkishVoice;
  window.speechSynthesis.speak(sample);
});
document.querySelector("#vsKur").addEventListener("click", localSetup);
document.querySelector("#vsSafari").addEventListener("click", async () => {
  try {
    const data = await api("/api/tarayici", { method: "POST", body: JSON.stringify({ ad: "safari" }) });
    asSay(data.mesaj, !data.acildi);
  } catch (error) {
    asSay(error.message, true);
  }
});

document.querySelector("#asOpenFolder").addEventListener("click", async () => {
  try {
    const data = await api("/api/genel", { method: "POST", body: JSON.stringify({ islem: "klasor" }) });
    document.querySelector("#asFolderMsg").textContent = data.mesaj;
  } catch (error) {
    document.querySelector("#asFolderMsg").textContent = error.message;
  }
});

// Arama: bölüm adında ya da içinde geçen sözcüğe göre bölümleri süzer.
function filterAppSettings() {
  const query = appSettings.search.value.trim().toLocaleLowerCase(DIL.kisa());
  let first = null;
  for (const tab of appSettings.tabs) {
    const section = appSettings.secs.find((s) => s.dataset.sec === tab.dataset.sec);
    const text = `${section.dataset.title} ${section.textContent}`.toLocaleLowerCase(DIL.kisa());
    const match = !query || text.includes(query);
    tab.hidden = !match;
    if (match && !first) first = tab.dataset.sec;
  }
  for (const hr of appSettings.root.querySelectorAll(".as-nav hr")) hr.hidden = Boolean(query);
  const currentTab = appSettings.tabs.find((t) => t.dataset.sec === appSettings.current);
  if (query && first && currentTab && currentTab.hidden) showAppSection(first);
}
appSettings.search.addEventListener("input", filterAppSettings);
for (const tab of appSettings.tabs) tab.addEventListener("click", () => showAppSection(tab.dataset.sec));
document.querySelector("#asClose").addEventListener("click", closeAppSettings);
appSettings.root.addEventListener("click", (event) => {
  if (event.target === appSettings.root) closeAppSettings();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !appSettings.root.hidden) closeAppSettings();
});
document.querySelector("#openAppSettings").addEventListener("click", () => openAppSettings("baglanti"));
document.querySelector("#asOpenReport").addEventListener("click", () => {
  closeAppSettings();
  document.querySelector("#destekButton").click();
});

// Sol alttaki ad satırı: Claude'daki gibi tıklayınca Ayarlar, Hata bildir ve Ne değişti menüsü açılır.
const sideFoot = document.querySelector("#sideFoot");
const sideMenu = document.querySelector("#sideMenu");

function setSideMenu(open) {
  sideMenu.hidden = !open;
  sideFoot.setAttribute("aria-expanded", String(open));
  sideFoot.classList.toggle("open", open);
}

sideFoot.addEventListener("click", (event) => {
  event.stopPropagation();
  setSideMenu(sideMenu.hidden);
});
document.addEventListener("click", (event) => {
  if (!sideMenu.hidden && !sideMenu.contains(event.target)) setSideMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !sideMenu.hidden) setSideMenu(false);
});
document.querySelector("#sideSettings").addEventListener("click", () => openAppSettings("profil"));
for (const [id, target] of [["#sideReport", "#destekButton"], ["#sideChanges", "#openChanges"]]) {
  document.querySelector(id).addEventListener("click", () => {
    setSideMenu(false);
    setSidebar(false);
    document.querySelector(target).click();
  });
}

// Sağ panel son hâliyle açılır (değişkenler tanımlandıktan sonra). Ayarlar › Görünüm: son hâli, açık ya da kapalı.
const startLook = applyLook().panel;
setRightPanel(narrowPanel.matches ? false : startLook === "son" ? loadPanel().acik : startLook === "acik", false);
showPane(loadPanel().sekme, false);
// ---- Hata bildir: teknik eleman, rapor, Ne değişti, Önceki sürüme dön ----
const destek = {
  button: document.querySelector("#destekButton"),
  panel: document.querySelector("#destekPanel"),
  backdrop: document.querySelector("#destekBackdrop"),
  close: document.querySelector("#closeDestek"),
  tabReport: document.querySelector("#destekTabReport"),
  tabChanges: document.querySelector("#destekTabChanges"),
  report: document.querySelector("#destekReport"),
  changes: document.querySelector("#destekChanges"),
  checks: document.querySelector("#destekChecks"),
  recheck: document.querySelector("#destekRecheck"),
  kinds: document.querySelector("#destekKinds"),
  kindHint: document.querySelector("#destekKindHint"),
  text: document.querySelector("#destekText"),
  name: document.querySelector("#destekName"),
  prepare: document.querySelector("#destekPrepare"),
  sendBox: document.querySelector("#destekSendBox"),
  title: document.querySelector("#destekTitleText"),
  body: document.querySelector("#destekBody"),
  github: document.querySelector("#destekGithub"),
  copy: document.querySelector("#destekCopy"),
  status: document.querySelector("#destekStatus"),
  changesNow: document.querySelector("#changesNow"),
  changesList: document.querySelector("#changesList"),
  rollbackHint: document.querySelector("#rollbackHint"),
  rollback: document.querySelector("#rollbackButton"),
  rollbackConfirm: document.querySelector("#rollbackConfirm"),
  openChanges: document.querySelector("#openChanges"),
};
let destekState = { surum: "", depo: "fatihyilmazm/85-dialab-surumler", geri: null, ad: "" };
let destekKind = "hata";
const DESTEK_KIND_HINT = {
  hata: "Hata ise teknik eleman düzeltir; testlerden geçince güncelleme olarak gelir.",
  oneri: "Öneriye Claude bakar: mantıklıysa uygulanır ve uygulamanın sahibine bildirilir; çok önemli bir şeyse önce ona sorulur. Adın katkı olarak yazılır.",
};
const CHANGE_KIND = { duzeltme: "Düzeltme", oneri: "Öneri", surum: "Yeni sürüm" };

function destekSay(text, isError = false) {
  destek.status.textContent = text;
  destek.status.classList.toggle("error", isError);
}

function renderChecks(items) {
  destek.checks.replaceChildren();
  for (const item of items || []) {
    const row = document.createElement("div");
    row.className = `destek-check ${item.durum}`;
    const mark = document.createElement("span");
    mark.className = "mark";
    mark.textContent = item.durum === "iyi" ? "✓" : item.durum === "uyari" ? "!" : "✕";
    const title = document.createElement("b");
    title.textContent = item.baslik;
    const text = document.createElement("p");
    text.textContent = item.aciklama;
    row.append(mark, title);
    if (item.duzelt) {
      const fix = document.createElement("button");
      fix.type = "button";
      fix.className = "ghost-button small";
      fix.textContent = item.duzelt;
      fix.dataset.duzelt = item.duzelt; // çeviriden etkilenmeyen kimlik
      fix.addEventListener("click", () => fixCheck(item.kod, fix));
      row.append(fix);
    }
    row.append(text);
    destek.checks.append(row);
  }
}

function renderDestek(data) {
  destekState = { ...destekState, ...data };
  renderChecks(data.teshis);
  if (!destek.name.value) destek.name.value = data.ad || "";
  renderChanges();
}

async function loadDestek() {
  destek.checks.textContent = "Bakıyor…";
  try {
    renderDestek(await api("/api/destek"));
  } catch (error) {
    destek.checks.textContent = "";
    destekSay(error.message, true);
  }
}

async function fixCheck(kod, button) {
  if (kod === "guncelleme") {
    closeDestek();
    applyUpdate();
    return;
  }
  if (button.dataset.duzelt === "Bağlantılara git") {
    closeDestek();
    openAppSettings("baglanti");
    return;
  }
  button.disabled = true;
  destekSay("Düzeltiliyor…");
  try {
    const data = await api("/api/destek", { method: "POST", body: JSON.stringify({ islem: "duzelt", kod }) });
    renderDestek(data);
    destekSay(data.mesaj);
    if (kod === "akis") refreshStatus();
  } catch (error) {
    button.disabled = false;
    destekSay(error.message, true);
  }
}

function setDestekKind(kind) {
  destekKind = kind;
  for (const button of destek.kinds.querySelectorAll("[data-tur]")) {
    button.classList.toggle("active", button.dataset.tur === kind);
    button.setAttribute("aria-checked", String(button.dataset.tur === kind));
  }
  destek.kindHint.textContent = DESTEK_KIND_HINT[kind];
  destek.text.placeholder = kind === "hata"
    ? "Ne yapıyordun, ne oldu, ne bekliyordun? Kısa yazman yeter."
    : "Neyin nasıl olmasını istersin? Neden işine yarar?";
  destek.sendBox.hidden = true;
}

async function prepareReport() {
  destekSay("");
  destek.prepare.disabled = true;
  try {
    const data = await api("/api/destek", {
      method: "POST",
      body: JSON.stringify({ islem: "rapor", tur: destekKind, metin: destek.text.value, ad: destek.name.value }),
    });
    destek.title.value = data.baslik;
    destek.body.value = data.govde;
    destek.sendBox.hidden = false;
    destek.sendBox.scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    destekSay(error.message, true);
  } finally {
    destek.prepare.disabled = false;
  }
}

function issueUrl() {
  const url = new URL(`https://github.com/${destekState.depo}/issues/new`);
  let body = destek.body.value;
  url.searchParams.set("title", destek.title.value.trim() || "Hata bildirimi");
  url.searchParams.set("labels", destekKind);
  url.searchParams.set("body", body);
  // Çok uzun adresleri tarayıcı ya da GitHub kesebilir: teknik kısım kısaltılır, uyarı eklenir.
  while (url.toString().length > 7500 && body.length > 400) {
    body = `${body.slice(0, Math.floor(body.length * 0.8))}\n\n(uzun olduğu için kısaltıldı; tamamı için Kopyala)`;
    url.searchParams.set("body", body);
  }
  return url.toString();
}

function renderChanges() {
  const list = Array.isArray(window.DEGISIKLIKLER) ? window.DEGISIKLIKLER : [];
  const now = destekState.surum || (updateState && updateState.surum) || "";
  destek.changesNow.textContent = now ? `Şu an kullandığın sürüm: ${now}. En yenisi en üstte.` : "En yenisi en üstte.";
  destek.changesList.replaceChildren();
  for (const item of list) {
    const row = document.createElement("article");
    row.className = "change-row";
    if (item.surum === now) row.classList.add("current");
    const head = document.createElement("div");
    head.className = "change-head";
    const version = document.createElement("b");
    version.textContent = item.surum;
    const kind = document.createElement("span");
    kind.className = `change-kind ${item.tur}`;
    kind.textContent = CHANGE_KIND[item.tur] || item.tur;
    const date = document.createElement("span");
    date.textContent = item.tarih || "";
    head.append(version, kind, date);
    if (item.surum === now) {
      const here = document.createElement("span");
      here.textContent = "· sende bu var";
      head.append(here);
    }
    const text = document.createElement("p");
    text.textContent = item.ozet;
    row.append(head, text);
    if (item.katki || item.kayit) {
      const credit = document.createElement("span");
      credit.className = "change-credit";
      if (item.katki) credit.append(`Katkı: ${item.katki}`);
      if (item.kayit) {
        if (item.katki) credit.append(" · ");
        const link = document.createElement("a");
        link.href = `https://github.com/${destekState.depo}/issues/${Number(item.kayit)}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = `Kayıt #${Number(item.kayit)}`;
        credit.append(link);
      }
      row.append(credit);
    }
    destek.changesList.append(row);
  }
  const back = destekState.geri;
  destek.rollback.hidden = !back;
  destek.rollbackConfirm.hidden = true;
  destek.rollback.textContent = back ? `Önceki sürüme dön (${back.surum})` : "Önceki sürüme dön";
  destek.rollbackHint.textContent = back
    ? "Son güncelleme bir şeyi bozduysa tek tıkla bir önceki sürüme dönersin. Sohbetine, belgelerine ve ayarlarına dokunmaz. Sonra Hata bildir ile neyin bozulduğunu yaz; düzeltme gelene kadar güncelleme şeridine Sonra de."
    : "Bu kurulum henüz bu sürümde güncelleme almadı; dönülecek önceki sürüm yok. Uygulama hiç açılmazsa Terminal'de program klasöründe: python3 guncelle.py geri";
}

async function rollbackNow() {
  destek.rollbackConfirm.disabled = true;
  destekSay("Önceki sürüme dönülüyor…");
  try {
    const result = await api("/api/destek", { method: "POST", body: JSON.stringify({ islem: "geri_al" }) });
    destekSay(`${result.surum} sürümüne dönüldü, yeniden başlıyor…`);
    for (let i = 0; i < 40; i++) {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      try {
        const data = await api("/api/guncelleme");
        if (data.surum === result.surum) {
          location.reload();
          return;
        }
      } catch {
        /* sunucu yeniden açılıyor */
      }
    }
    destekSay("Döndü. Sayfayı yenile (açılmazsa uygulamayı yeniden aç).");
  } catch (error) {
    destek.rollbackConfirm.disabled = false;
    destekSay(error.message, true);
  }
}

function showDestekTab(tab) {
  const changes = tab === "changes";
  destek.report.hidden = changes;
  destek.changes.hidden = !changes;
  destek.tabReport.classList.toggle("active", !changes);
  destek.tabChanges.classList.toggle("active", changes);
  if (changes) renderChanges();
}

function openDestek(tab = "report") {
  if (ui.settingsPanel.classList.contains("open")) closeSettings();
  destek.backdrop.hidden = false;
  destek.panel.classList.add("open");
  destek.panel.setAttribute("aria-hidden", "false");
  destekSay("");
  showDestekTab(tab);
  loadDestek();
}

function closeDestek() {
  destek.panel.classList.remove("open");
  destek.panel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { destek.backdrop.hidden = true; }, 180);
}

destek.button.addEventListener("click", () => openDestek("report"));
destek.openChanges.addEventListener("click", () => openDestek("changes"));
destek.close.addEventListener("click", closeDestek);
destek.backdrop.addEventListener("click", closeDestek);
destek.tabReport.addEventListener("click", () => showDestekTab("report"));
destek.tabChanges.addEventListener("click", () => showDestekTab("changes"));
destek.recheck.addEventListener("click", loadDestek);
destek.kinds.addEventListener("click", (event) => {
  const button = event.target.closest("[data-tur]");
  if (button) setDestekKind(button.dataset.tur);
});
destek.prepare.addEventListener("click", prepareReport);
destek.github.addEventListener("click", () => {
  window.open(issueUrl(), "_blank", "noopener");
  destekSay("GitHub açıldı. Orada Create düğmesine bas. Teşekkürler!");
});
destek.copy.addEventListener("click", async () => {
  const text = `${destek.title.value}\n\n${destek.body.value}`;
  try {
    await navigator.clipboard.writeText(text);
    destekSay("Kopyalandı. Uygulamayı sana verene gönderebilirsin.");
  } catch {
    destek.body.select();
    destekSay("Metin seçildi; ⌘ + C ile kopyala.");
  }
});
destek.rollback.addEventListener("click", () => {
  destek.rollback.hidden = true;
  destek.rollbackConfirm.hidden = false;
  destek.rollbackConfirm.disabled = false;
  destekSay("Emin misin? Program bir önceki sürüme döner, verine dokunulmaz.");
});
destek.rollbackConfirm.addEventListener("click", rollbackNow);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && destek.panel.classList.contains("open")) closeDestek();
});
setDestekKind("hata");

// Başka bölümler (ör. Geliştirme odası) formu doldurup açabilir; kullanıcı görmeden hiçbir şey gitmez.
window.destekAc = ({ tur = "hata", metin = "" } = {}) => {
  openDestek("report");
  setDestekKind(tur === "oneri" ? "oneri" : "hata");
  destek.text.value = String(metin || "").slice(0, 4000);
  destek.text.focus();
};

// ---- Şef: kullanıcının tek muhatabı (sohbet, kartlar, paketler) --------------------------------
const front = {
  button: document.querySelector("#frontButton"),
  dot: document.querySelector("#frontDot"),
  panel: document.querySelector("#frontPanel"),
  cards: document.querySelector("#frontCards"),
  packBox: document.querySelector("#packBox"),
  packGrid: document.querySelector("#packGrid"),
  meetTypes: document.querySelector("#meetTypes"),
  agenda: document.querySelector("#meetAgendaInput"),
  packNote: document.querySelector("#packNote"),
};
let frontState = { konu: null, oda: null, kartlar: [], paketler: [], toplantilar: [] };
let frontPollAt = 0; // ikinci göz arka planda yazarken kartların son yenilendiği an
const DEFAULT_PLACEHOLDER = ui.input.placeholder;
let pendingPack = null;
const FRONT_SEEN_KEY = "moderatorGoruldu";
const SCREEN_OPENED = new Set(); // bir "ekran" kartı bir kez açılır
const DEPO_TOPLU_KAPALI = new Map(); // eski bilgi kartı önerisi: kart kimliği -> işareti kaldırılan satırlar (ekran tazelenince işaretler kaybolmasın)
const DEPO_TUR_AD = { karar: "Karar", olgu: "Olgu", kural: "Kural", tercih: "Tercih", ad: "Ad" };

function isFrontActive() {
  return Boolean(frontState.konu) && topicsState.aktif.konu === frontState.konu;
}

function frontSeen() {
  try {
    return Number(window.localStorage.getItem(FRONT_SEEN_KEY) || 0);
  } catch {
    return 0;
  }
}

function markFrontSeen(when) {
  try {
    window.localStorage.setItem(FRONT_SEEN_KEY, String(when || Date.now() / 1000));
  } catch {
    /* saklanamazsa nokta yine kaybolur, sonraki açılışta görünebilir */
  }
}

function renderFrontButton() {
  const topic = topicsState.konular.find((t) => t.id === frontState.konu);
  const active = isFrontActive();
  front.button.classList.toggle("active", active);
  if (active && topic) markFrontSeen(topic.son);
  front.dot.hidden = active || !topic || (topic.son || 0) <= frontSeen() + 1;
}

const SCREEN_OPENERS = {
  baglantilar: () => openAppSettings("baglanti"),
  ayarlar: () => openSettings(),
  kadro: () => openKadro(false),
  harita: () => document.querySelector("#mapButton").click(),
  sirket: () => document.querySelector("#sirketButton").click(),
  sistem: () => document.querySelector("#sistemButton").click(),
  house: () => document.querySelector("#houseButton").click(),
  verim: () => document.querySelector("#verimButton").click(),
  yol: () => openYol(false),
  kartlar: () => openCards(),
  temiz: () => openClean(),
  senaryo: () => {
    document.querySelector("#senaryoButton").click();
    document.querySelector('[data-sn-tab="metin"]').click(); // Şef "senaryo" derken senaryonun kendisini ister
  },
  hata: () => openDestek("report"),
  degisiklikler: () => openDestek("changes"),
  araclar: () => openAppSettings("araclar"),
  // "Claude köprüsü" ekranı Ayarlar'ın "Resolve köprüsü" sekmesindedir; Resolve satırları üstte durur, Claude'un satırları aşağıda başlar:
  // orada açılıp oraya iner (yoksa kullanıcı Resolve ayarlarını görür ve "köprü ekranı açılmadı" sanır).
  kopru: async () => {
    await openAppSettings("resolve");
    document.querySelector("#kopruBolum")?.scrollIntoView({ block: "start" });
  },
  guncelleme: () => openAppSettings("guncelleme"),
  profil: () => openAppSettings("profil"),
  gizlilik: () => openAppSettings("gizlilik"),
  mekan: () => {
    document.querySelector("#senaryoButton").click();
    document.querySelector('[data-sn-tab="mekan"]').click();
  },
  paketler: () => {
    front.packBox.open = true;
    front.packBox.scrollIntoView({ block: "center", behavior: "smooth" });
  },
};

// 85 House (ve benzeri ekranlar) bir kartı onaylayıp ya da bir odaya mesaj yollayıp bu olayı atar: sohbet, kartlar ve durum tazelenir.
window.addEventListener("dialab:yenile", () => {
  loadAll();
});

async function frontCardAction(card, islem, extra = {}) {
  try {
    const data = await api("/api/kapi", { method: "POST", body: JSON.stringify({ islem, id: card.id, ...extra }) });
    renderFront(data);
    if (islem === "onayla") await refreshStatus();
    if (islem === "onayla" && card.tur === "kadro") await loadAll(); // kadro ya da ayar değişti: şerit, tahmin, sohbet tazelenir
    if (islem === "onayla" && card.tur === "yonet") await loadAll();
    if (card.tur === "depo_toplu") DEPO_TOPLU_KAPALI.delete(card.id);
  } catch (error) {
    ui.statusText.textContent = error.message;
  }
}

// Şef'teki "Belge seç": dosyayı kartın projesine yükler. Seçici yalnız kullanıcının dokunuşuyla açılır.
function pickDocumentFor(card) {
  const input = document.createElement("input");
  input.type = "file";
  input.accept = ui.docInput.accept;
  input.hidden = true;
  input.addEventListener("change", async () => {
    const file = input.files[0];
    input.remove();
    if (!file) return;
    ui.statusDot.classList.remove("error");
    ui.statusText.textContent = `${file.name} yükleniyor ve okunuyor…`;
    try {
      await api("/api/document", {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream", "X-File-Name": encodeURIComponent(file.name), "X-Konu": card.konu },
        body: file,
      });
      ui.statusText.textContent = "Belge eklendi. Orijinal dosyana dokunulmadı.";
      await frontCardAction(card, "yapildi");
    } catch (error) {
      ui.statusText.textContent = error.message;
      ui.statusDot.classList.add("error");
    }
  });
  document.body.append(input);
  input.click();
}

function cardButton(label, onClick, primary = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = primary ? "update-now" : "ghost-button small";
  button.textContent = label;
  button.addEventListener("click", onClick);
  return button;
}

// Kartta zorunlu bir alan eksikse onay kilitlenir; kullanıcı Vazgeç'le kapatıp Şef'ten işi yeniden ister.
function lockCard(button, missing) {
  button.disabled = true;
  button.title = "Kart eksik: onay kilitli.";
  const note = document.createElement("p");
  note.className = "front-lock";
  note.textContent = `Eksik: ${missing.join(", ")}. Onay kilitli; Vazgeç'e basıp Şef'ten yeniden iste.`;
  return note;
}

// Şef'in görünüm ya da ses değişikliği: yalnız bilinen iki yerel ayar yazılır.
function applyScreenPref(change) {
  if (change?.yer === "gorunum") {
    writePref(LOOK_KEY, { ...readPref(LOOK_KEY), [change.alan]: change.deger });
    applyLook();
  } else if (change?.yer === "sesAyar") {
    saveVoicePref(change.alan, change.deger);
  }
}

function renderFrontCard(card) {
  const box = document.createElement("div");
  box.className = `front-card kart-${card.tur} durum-${card.durum}`;
  const title = document.createElement("strong");
  const text = document.createElement("p");
  const actions = document.createElement("div");
  actions.className = "approval-actions";
  const waiting = card.durum === "bekliyor";
  let lockNote = null; // zorunlu alanı eksik kartın açıklaması
  const extras = []; // metnin altındaki sabit açıklama satırları (çevrilebilir)
  const addNote = (line) => {
    const note = document.createElement("p");
    note.textContent = line;
    extras.push(note);
  };
  if (card.tur === "arastirma") {
    // Kartlı internet araştırması: tek çağrı, yalnız bu işte internet; kullanıcının dokunuşuyla başlar.
    title.textContent = waiting ? "Araştırma: onayını bekliyor" : `Araştırma: ${card.baslik}`;
    text.textContent = waiting ? `${card.baslik}: ${card.metin || ""}` : card.metin || "";
    if (waiting) {
      if (card.sonra) addNote(`Sonra ekip: ${card.sonra}`);
      addNote("İnternete yalnız bu işte, tek çağrıyla çıkılır; yalnız herkese açık sayfalar okunur.");
      const start = cardButton(card.cagri ? `Araştır · 1 + en çok ${card.cagri} çağrı` : "Araştır · 1 çağrı", () => frontCardAction(card, "onayla"), true);
      if (card.eksik && card.eksik.length) lockNote = lockCard(start, card.eksik);
      actions.append(start, cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    } else {
      const state = { sirada: "Sırada: şimdiki iş bitince başlar.", calisiyor: "Araştırılıyor…", yapildi: "Bitti; not odada.", vazgecildi: "Vazgeçildi.", durdu: "Durduruldu." };
      text.textContent += ` (${state[card.durum] || card.durum})`;
      if (card.durum === "sirada") actions.append(cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    }
  } else if (card.tur === "gorev" || card.tur === "gelistirme") {
    title.textContent = card.tur === "gorev" ? `İş: ${card.baslik}` : card.baslik;
    text.textContent = card.metin || "";
    if (waiting) {
      const start = cardButton(`Başlat · en çok ${card.cagri || "?"} çağrı`, () => frontCardAction(card, "onayla"), true);
      if (card.eksik && card.eksik.length) lockNote = lockCard(start, card.eksik);
      actions.append(start, cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    } else {
      const state = { sirada: "Sırada: şimdiki iş bitince başlar.", calisiyor: "Çalışıyor…", yapildi: "Bitti; sonuç yukarıda.", vazgecildi: "Vazgeçildi.", durdu: "Durduruldu." };
      text.textContent += ` (${state[card.durum] || card.durum})`;
      if (card.durum === "sirada") actions.append(cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    }
  } else if (card.tur === "kadro") {
    title.textContent = `Kadro: ${card.baslik}`;
    text.textContent = card.metin || "";
    if (waiting) {
      const apply = cardButton(`Uygula · çağrı ${card.once} → ${card.sonra}`, () => frontCardAction(card, "onayla"), true);
      if (card.eksik && card.eksik.length) lockNote = lockCard(apply, card.eksik);
      actions.append(apply, cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    }
  } else if (card.tur === "belge") {
    title.textContent = card.baslik;
    if (waiting) {
      text.textContent = "Dosyayı sen seç: PDF, Word, altyazı ya da metin dosyası. Projedeki öbür belgelerin yanına eklenir.";
      actions.append(
        cardButton("Belge seç", () => pickDocumentFor(card), true),
        cardButton("Vazgeç", () => frontCardAction(card, "vazgec")),
      );
    }
  } else if (card.tur === "arayuz") {
    title.textContent = card.baslik;
    if (waiting && !SCREEN_OPENED.has(card.id) && isFrontActive()) {
      SCREEN_OPENED.add(card.id); // Şef değiştirdi: bu tarayıcıda bir kez uygulanır
      window.setTimeout(() => applyScreenPref(card.degisiklik), 0);
      frontCardAction(card, "yapildi");
    }
    box.hidden = true;
  } else if (card.tur === "yonet") {
    const computer = card.degisiklik && card.degisiklik.anahtar === "bilgisayar.is"; // bilgisayarda çalışacak iş
    const pencere = card.degisiklik && card.degisiklik.anahtar === "bilgisayar.claude"; // Mac'te Claude penceresi
    title.textContent = !waiting ? "Vazgeçildi" : card.kaynak === "kopru" ? "Claude'dan ayar isteği" : computer ? "Bilgisayar işi: onayını bekliyor"
      : pencere ? "Mac'te Claude: onayını bekliyor" : "Ayar: onayını bekliyor";
    text.textContent = card.metin || "";
    if (waiting) {
      const apply = cardButton(computer ? "Başlat" : pencere ? "Claude'u aç" : "Uygula", () => frontCardAction(card, "onayla"), true);
      if (card.eksik && card.eksik.length) lockNote = lockCard(apply, card.eksik);
      actions.append(apply, cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    }
  } else if (card.tur === "depo_toplu") {
    // Eski sohbetlerden bilgi kartı önerisi: her satırda "Karta çıkar" kutusu (varsayılan işaretli), tek Uygula yalnız işaretlileri yazar.
    const rows = Array.isArray(card.oneriler) ? card.oneriler : [];
    const off = DEPO_TOPLU_KAPALI.get(card.id) || new Set();
    DEPO_TOPLU_KAPALI.set(card.id, off);
    title.textContent = waiting ? "Eski sohbetlerden bilgi kartı önerisi" : card.durum === "yapildi" ? "Eski bilgi kartları işlendi" : "Vazgeçildi";
    text.textContent = waiting ? "Yazılmasını istemediğin satırın işaretini kaldır. Uygula yalnız işaretlileri ortak bilgi deposuna ekler; sohbetlerine dokunulmaz." : "";
    if (waiting) {
      const list = document.createElement("div");
      list.className = "depo-toplu";
      const apply = cardButton("Uygula", () => frontCardAction(card, "onayla", { secili: rows.map((_row, index) => index).filter((index) => !off.has(index)) }), true);
      const sync = () => {
        apply.disabled = off.size >= rows.length;
      };
      rows.forEach((row, index) => {
        const line = document.createElement("label");
        line.className = "depo-toplu-satir";
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = !off.has(index);
        box.addEventListener("change", () => {
          if (box.checked) off.delete(index);
          else off.add(index);
          sync();
        });
        const pick = document.createElement("span");
        pick.className = "depo-toplu-cik";
        pick.textContent = "Karta çıkar";
        const body = document.createElement("span");
        body.className = "depo-toplu-metin";
        body.textContent = row.metin;
        const kind = document.createElement("b");
        kind.className = "depo-toplu-tur";
        kind.textContent = DEPO_TUR_AD[row.tur] || "";
        const source = document.createElement("small");
        source.className = "depo-toplu-kaynak";
        source.textContent = [[row.proje, row.oda].filter(Boolean).join(" › "), row.tarih_kaynak].filter(Boolean).join(" · ");
        line.append(box, pick, kind, body, source);
        list.append(line);
      });
      sync();
      const dropped = Object.values(card.atilan || {}).reduce((sum, n) => sum + (Number.isInteger(n) ? n : 0), 0);
      extras.push(list);
      if (dropped) addNote(`${dropped} öneri kontrolden geçmedi, listede yok.`);
      actions.append(apply, cardButton("Vazgeç", () => frontCardAction(card, "vazgec")));
    }
  } else if (card.tur === "rapor") {
    title.textContent = "Teknik ekibe gönder";
    text.textContent = "Rapor hazır. Açınca metni görür, istersen düzeltir, sonra GitHub'da gönderirsin. Sohbetin ve belgelerin girmez.";
    if (waiting) {
      actions.append(
        cardButton("Raporu aç", () => {
          window.destekAc({ tur: card.rapor_turu === "oneri" ? "oneri" : "hata", metin: card.metin || "" });
          frontCardAction(card, "yapildi");
        }, true),
        cardButton("Gerek yok", () => frontCardAction(card, "vazgec")),
      );
    } else {
      text.textContent = card.durum === "yapildi" ? "Rapor formu açıldı." : "Gönderilmedi.";
    }
  } else if (card.tur === "ekran") {
    title.textContent = `Ekran: ${card.baslik}`;
    const open = SCREEN_OPENERS[card.ekran];
    if (open) actions.append(cardButton("Aç", open));
    if (waiting && open && !SCREEN_OPENED.has(card.id) && isFrontActive()) {
      SCREEN_OPENED.add(card.id); // Şef açtı: bir kez kendiliğinden
      window.setTimeout(open, 300);
      frontCardAction(card, "yapildi");
    }
  } else {
    title.textContent = card.tur === "toplanti" && !card.baslik.startsWith("Toplantı") ? `Toplantı: ${card.baslik}` : card.baslik;
    actions.append(cardButton("Git →", () => topicAction({ islem: "sec", konu: card.konu, oda: card.oda })));
  }
  // Akıl hocası (açıksa): bekleyen iş ve kadro kartında "Akıl hocasına sor"; yalnız kartın başlığı, türü ve çağrı sayısı gider, karar sende.
  let akilCevap = null;
  if (waiting && frontState.akil_acik && ["gorev", "gelistirme", "kadro"].includes(card.tur)) {
    const answer = document.createElement("div");
    answer.className = "house-akil-cevap";
    paintAkil(answer, akilKart.get(card.id));
    actions.append(cardButton("Akıl hocasına sor · 1 çağrı", async () => {
      if (akilBusy) return;
      akilBusy = true;
      akilKart.set(card.id, { bekle: true });
      paintAkil(answer, akilKart.get(card.id));
      try {
        const data = await akilIstek({ kart: card.id });
        akilKart.set(card.id, { ok: true, cevap: data.cevap });
      } catch (error) {
        akilKart.set(card.id, { ok: false, hata: error.message });
      } finally {
        akilBusy = false;
        paintAkil(answer, akilKart.get(card.id));
        if (!answer.isConnected) renderFront(); // kartlar bu arada yenilendiyse yanıt yeni kartta görünsün
      }
    }));
    akilCevap = answer;
  }
  // Şef'in vekili (açıksa) karta ne yaptığını ve nedenini yazar; vazgeçtiği kartı kullanıcı yeniden açabilir.
  if (card.vekil && card.vekil.neden) {
    const reason = card.vekil.neden;
    if (card.vekil.karar === "onayladi") addNote(`Vekil onayladı: ${reason}`);
    else if (card.vekil.karar === "reddetti") addNote(`Vekil vazgeçti: ${reason}`);
    else addNote(`Vekil sana bıraktı: ${reason}`);
    if (card.vekil.karar === "reddetti" && card.durum === "vazgecildi") actions.append(cardButton("Yeniden aç", () => frontCardAction(card, "yeniden")));
  }
  // Şef'in ikinci gözü (açıksa): öbür yapay zekâ karta bir kez bakıp görüşünü yazar; karar yine sende.
  if (card.ikinci && card.ikinci.neden) {
    const eye = card.ikinci;
    if (eye.gorus === "uygun") addNote(`İkinci göz (${eye.ad}, bugün ${eye.nth}/${eye.tavan}) uygun buldu: ${eye.neden}`);
    else if (eye.gorus === "dikkat") addNote(`İkinci göz (${eye.ad}, bugün ${eye.nth}/${eye.tavan}) dikkat dedi: ${eye.neden}`);
    else addNote(`İkinci göz bakmadı: ${eye.neden}`);
  }
  box.append(title);
  if (text.textContent) box.append(text);
  for (const note of extras) box.append(note);
  if (lockNote) box.append(lockNote);
  if (actions.childElementCount) box.append(actions);
  if (akilCevap) box.append(akilCevap);
  return box;
}

function renderFront(data) {
  if (data) frontState = { ...frontState, ...data };
  renderFrontButton();
  const active = isFrontActive();
  front.panel.hidden = !active;
  document.body.classList.toggle("front-active", active);
  if (!active && bring.sef) bring.box.hidden = true;
  if (!active) {
    ui.input.placeholder = DEFAULT_PLACEHOLDER;
    return;
  }
  ui.roster.hidden = true;
  const cards = frontState.kartlar || [];
  const waiting = cards.filter((c) => c.durum === "bekliyor" || c.durum === "sirada");
  const recent = cards.filter((c) => c.durum !== "bekliyor" && (c.tur === "git" || c.tur === "toplanti")).slice(-3);
  // Vekilin vazgeçtiği kart görünür kalır: kullanıcı nedenini okur, istemezse "Yeniden aç"a basar.
  const dropped = cards.filter((c) => c.durum === "vazgecildi" && c.vekil && c.vekil.karar === "reddetti").slice(-3);
  front.cards.replaceChildren(...recent.map(renderFrontCard), ...dropped.map(renderFrontCard), ...waiting.map(renderFrontCard));
  if (!front.packGrid.childElementCount) renderPacks();
  renderBaslangic();
  ui.input.placeholder = "Ne yapmak istiyorsun? Ör. \"Kliniğim için 10 Reels lazım\" ya da \"Bir fikir toplantısı yapalım\"";
}

function renderPacks() {
  front.packGrid.replaceChildren();
  for (const pack of frontState.paketler || []) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pack";
    const name = document.createElement("strong");
    name.textContent = pack.ad;
    const sub = document.createElement("small");
    sub.textContent = pack.tur === "yol" ? "Aşamalı proje yolu" : "Odalar, ekip ve araç uzmanları";
    button.append(name, sub);
    if (pack.ornek) button.title = pack.ornek;
    button.addEventListener("click", () => openPack(pack));
    front.packGrid.append(button);
  }
  front.meetTypes.replaceChildren();
  for (const kind of frontState.toplantilar || []) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pack";
    const name = document.createElement("strong");
    name.textContent = kind.ad;
    const sub = document.createElement("small");
    sub.textContent = kind.kisi_adlari.join(", ");
    button.append(name, sub);
    button.title = kind.ipucu;
    button.addEventListener("click", () => openMeetingManually(kind));
    front.meetTypes.append(button);
  }
}

async function openPack(pack) {
  front.packNote.textContent = "Proje açılıyor…";
  pendingPack = pack;
  await topicAction({ islem: "konu_yeni", ad: pack.ad });
  if (!yolUi.panel.classList.contains("open")) await openYol(true);
  applyPendingPack();
  front.packNote.textContent = "";
}

function applyPendingPack() {
  const pack = pendingPack;
  pendingPack = null;
  if (!pack) return;
  setYolTab(pack.sekme);
  if (pack.tur === "yol") {
    yolAnswers.ne = pack.id;
    renderYolChoices();
    yolChanged();
  } else {
    ortamSecim.alan = pack.id;
    loadOrtam();
  }
}

async function openMeetingManually(kind) {
  front.packNote.textContent = "Toplantı kuruluyor…";
  try {
    const data = await api("/api/kapi", {
      method: "POST",
      body: JSON.stringify({ islem: "toplanti", tur: kind.id, gundem: front.agenda.value.trim() }),
    });
    front.agenda.value = "";
    front.packNote.textContent = "";
    renderFront(data);
    await loadAll();
  } catch (error) {
    front.packNote.textContent = error.message;
  }
}

front.button.addEventListener("click", () => {
  if (frontState.konu) topicAction({ islem: "sec", konu: frontState.konu, oda: frontState.oda });
});

async function refreshFront() {
  try {
    renderFront(await api("/api/kapi"));
  } catch {
    /* kartlar eski kalır */
  }
}

// ---- Başlangıç kartı (0.75.0): Şef'te, ilk mesajdan önce. Hazır örnekler, kredi, dosyalar, geri alma. Model çağırmaz. ----
const bas = {
  kart: document.querySelector("#baslangic"),
  ornekler: document.querySelector("#basOrnekler"),
  baglanti: document.querySelector("#basBaglanti"),
  baglantiMetin: document.querySelector("#basBaglantiMetin"),
  bagla: document.querySelector("#basBagla"),
  kapat: document.querySelector("#basKapat"),
  gizlilik: document.querySelector("#basGizlilik"),
  geri: document.querySelector("#basGeri"),
};
const BAS_KAPALI_KEY = "dialab.baslangicKapali";

function baslangicKapali() {
  try {
    return window.localStorage.getItem(BAS_KAPALI_KEY) === "1";
  } catch {
    return false;
  }
}

function renderBaslangic() {
  const show = isFrontActive() && Baslangic.kartGorunsun(currentMessages, baslangicKapali());
  bas.kart.hidden = !show;
  if (!show) return;
  if (!bas.ornekler.childElementCount) {
    for (const example of Baslangic.ORNEKLER) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "bas-ornek";
      button.textContent = DIL.t(example);
      // Yalnız mesaj kutusuna koyar: göndermeyi (ve 1 çağrıyı) kullanıcı yapar.
      button.addEventListener("click", () => {
        ui.input.value = DIL.t(example);
        ui.input.dispatchEvent(new Event("input", { bubbles: true }));
        ui.input.focus();
      });
      bas.ornekler.append(button);
    }
  }
  const availability = lastAvailability;
  bas.baglanti.hidden = !availability;
  if (!availability) return;
  const states = ["claude", "gpt", "gemini"].map((model) => ({ model, state: connectionState(availability[model]) }));
  const ready = states.filter((item) => item.state.ready);
  const checking = states.some((item) => item.state.cls === "wait");
  bas.baglanti.classList.toggle("eksik", !ready.length && !checking);
  bas.bagla.hidden = Boolean(ready.length) || checking;
  bas.baglantiMetin.textContent = ready.length
    ? DIL.t("Hazır: {0}.", ready.map((item) => voiceName(item.model)).join(", "))
    : checking
      ? DIL.t("Bağlantılar kontrol ediliyor…")
      : DIL.t("Henüz bağlı bir yapay zekâ yok. Önce birini bağla, sonra örnekleri dene.");
}

bas.kapat.addEventListener("click", () => {
  try {
    window.localStorage.setItem(BAS_KAPALI_KEY, "1");
  } catch {
    /* saklanamazsa kart bu açılışta kapalı kalır */
  }
  bas.kart.hidden = true;
});
bas.bagla.addEventListener("click", () => openAppSettings("baglanti"));
bas.gizlilik.addEventListener("click", () => openAppSettings("gizlilik"));
bas.geri.addEventListener("click", () => openDestek("report"));

// ---- Arşivi geri getir (0.75.0): arşivlemek silmez; çubuktaki düğme tek dokunuşla geri getirir ----
const geri = {
  bar: document.querySelector("#geriBar"),
  not: document.querySelector("#geriNot"),
  dugme: document.querySelector("#geriDugme"),
  kapat: document.querySelector("#geriKapat"),
};
let geriKayit = null;

function showGeriBar(kayit) {
  geriKayit = kayit || null;
  geri.bar.hidden = !geriKayit;
  if (!geriKayit) return;
  if (geriKayit.tur === "izin") {
    // Geri gelen projenin izinleri kapalı gelir; eskisi gibi açmak için kullanıcıya sorulur (kendiliğinden açılmaz).
    geri.not.textContent = DIL.t('"{0}" geri geldi. Kapalı gelenler: {1}. Eskisi gibi açayım mı?', geriKayit.ad, geriKayit.ne.join(", "));
    geri.dugme.textContent = DIL.t("Eskisi gibi aç");
    return;
  }
  geri.dugme.textContent = DIL.t("Geri getir");
  geri.not.textContent = DIL.t(
    geriKayit.tur === "oda" ? '"{0}" odası arşivlendi, silinmedi.' : '"{0}" projesi arşivlendi, silinmedi.',
    geriKayit.ad
  );
}

geri.kapat.addEventListener("click", () => showGeriBar(null));
geri.dugme.addEventListener("click", async () => {
  const record = geriKayit;
  if (!record) return;
  geri.dugme.disabled = true;
  try {
    let body = record.tur === "oda" ? { islem: "oda_geri", konu: record.konu, klasor: record.klasor } : { islem: "konu_geri", klasor: record.klasor };
    if (record.tur === "izin") body = { islem: "konu_izin_ac", konu: record.konu };
    const data = await api("/api/konular", { method: "POST", body: JSON.stringify(body) });
    showGeriBar(data.izin || null); // geri gelen projenin eski izinleri varsa: açmak için bir soru daha
    await loadAll();
  } catch (error) {
    ui.statusText.textContent = error.message;
  } finally {
    geri.dugme.disabled = false;
  }
});

// ---- Toplantı ekranı: görüntülü arama gibi; herkes bir kutu, konuşan parlar ----------------------------
// Ücretsiz olanlar tarayıcıdadır: süre, görünüm, tepkiler, kamera (yalnız sende), ekran paylaşımı (yalnız
// sende), sesli dinleme. Kredi harcayanlar: bir mesajın konuşmacıları, "Raporla bitir" (1 çağrı) ve
// "Toplantıya göster" dedikten sonraki mesajda konuşmacıların paylaşılan kareyi görmesi.
const meet = {
  button: document.querySelector("#meetButton"),
  stage: document.querySelector("#meetStage"),
  kind: document.querySelector("#meetKind"),
  agenda: document.querySelector("#meetAgenda"),
  live: document.querySelector("#meetLive"),
  timer: document.querySelector("#meetTimer"),
  ended: document.querySelector("#meetEnded"),
  endedText: document.querySelector("#meetEndedText"),
  reopen: document.querySelector("#meetReopen"),
  shareBox: document.querySelector("#meetShareBox"),
  shareVideo: document.querySelector("#meetShareVideo"),
  shareShow: document.querySelector("#meetShareShow"),
  shareStop: document.querySelector("#meetShareStop"),
  shareNote: document.querySelector("#meetShareNote"),
  grid: document.querySelector("#meetGrid"),
  picker: document.querySelector("#meetPicker"),
  pick: document.querySelector("#meetPick"),
  pickAdd: document.querySelector("#meetPickAdd"),
  pickClose: document.querySelector("#meetPickClose"),
  pickNote: document.querySelector("#meetPickNote"),
  endBox: document.querySelector("#meetEndBox"),
  endReport: document.querySelector("#meetEndReport"),
  endFree: document.querySelector("#meetEndFree"),
  endCancel: document.querySelector("#meetEndCancel"),
  start: document.querySelector("#meetStart"),
  talk: document.querySelector("#meetTalk"),
  dict: document.querySelector("#meetDict"),
  voice: document.querySelector("#meetVoice"),
  add: document.querySelector("#meetAdd"),
  share: document.querySelector("#meetShare"),
  cam: document.querySelector("#meetCam"),
  layout: document.querySelector("#meetLayout"),
  sound: document.querySelector("#meetSound"),
  stop: document.querySelector("#meetStop"),
  end: document.querySelector("#meetEnd"),
  minutes: document.querySelector("#meetMinutes"),
  hide: document.querySelector("#meetHide"),
  note: document.querySelector("#meetNote"),
};
const meetShown = new Map(); // oda -> görünüm açık mı (toplantı odalarında varsayılan açık)
// Toplantıdaki adlı kişi sınırı kadro ekranıyla aynıdır (sunucudaki en_cok_ek, varsayılan 15).
const meetMaxExtra = () => (kadroLimits && kadroLimits.en_cok_ek) || 15;
const meetUi = { gridSig: "", flash: null, speakerView: false, sound: false, spoken: 0, soundRoom: "", cam: null, camVideo: null, share: null, shareGen: 0, frameSent: false, frameRan: false, clock: null };
let currentMessages = [];

function meetFlash(text) {
  meetUi.flash = { text, until: Date.now() + 7000 };
  meet.note.textContent = text;
}

function currentRoom() {
  const topic = topicsState.konular.find((t) => t.id === topicsState.aktif.konu);
  return { topic, room: topic && topic.rooms.find((r) => r.id === topicsState.aktif.oda) };
}

function meetVisible() {
  const { topic, room } = currentRoom();
  if (!topic || !room || isFrontActive()) return false;
  const key = `${topic.id}/${room.id}`;
  return meetShown.has(key) ? meetShown.get(key) : Boolean(room.toplanti);
}

function meetingPeople() {
  const people = [];
  const { topic, room } = currentRoom();
  const moderated = Boolean(topic && topic.yapi);
  const chairEngine = ((kadroState && kadroState.yonetici) || {}).motor || "claude"; // Moderatör'ün gerçek yapay zekâsı (Claude sabit değil)
  if (moderated && kadroState) people.push({ ad: "Moderatör", motor: chairEngine, rol: "Toplantıyı yönetir: kimin konuşacağını seçer.", moderator: true });
  for (const member of (kadroState && kadroState.uyeler) || []) {
    if (member.acik || !member.ana) people.push(member); // sessize alınan ek kişiler görünür; hiç katılmayan GPT/Claude/Gemini görünmez
  }
  return { people, room };
}

function personName(person) {
  return person.ana ? ENGINE_LABEL[person.motor] : person.ad;
}

function messageOwner(message) {
  if (message.actor === "fatih") return "";
  return message.label || ENGINE_LABEL[message.actor] || "";
}

function lastWords(person) {
  const label = person.moderator ? "Moderatör" : person.ana ? null : person.ad;
  for (let i = currentMessages.length - 1; i >= 0; i--) {
    const message = currentMessages[i];
    const same = label ? message.label === label : !message.label && message.actor === person.motor;
    if (same) return message.text.replace(/\s+/g, " ");
  }
  return "";
}

function lastSpeakerName() {
  for (let i = currentMessages.length - 1; i >= 0; i--) {
    const owner = messageOwner(currentMessages[i]);
    if (owner && !owner.endsWith(" raporu")) return owner;
  }
  return "";
}

function toggleMute(person) {
  const members = ((kadroState && kadroState.uyeler) || []).map((m) => (m.ad === person.ad ? { ...m, acik: !m.acik } : m));
  saveMeetingCast(members, person.acik ? `${person.ad} sessize alındı (konuşmaz, toplantıda kalır).` : `${person.ad} yeniden konuşabilir.`);
}

function meetTile(person, status, lastSpeaker) {
  const tile = document.createElement("div");
  const name = personName(person);
  const here = status && status.running && status.yer && status.yer.oda === topicsState.aktif.oda;
  // Haritada aynı sütundakiler aynı anda konuşur: kisiler o anda konuşanların hepsidir.
  const now = !status || !status.kisi ? [] : Array.isArray(status.kisiler) && status.kisiler.includes(status.kisi) ? status.kisiler : [status.kisi];
  const muted = !person.moderator && person.acik === false;
  const speaking = here && (now.includes(person.ad) || now.includes(name));
  const queued = here && !speaking && Array.isArray(status.sirada) && status.sirada.includes(person.ad);
  const spoke = here && Array.isArray(status.konustu) && status.konustu.includes(person.ad);
  const big = meetUi.speakerView && (speaking || (!here && lastSpeaker === name) || (here && !status.kisi && lastSpeaker === name));
  tile.className =
    `meet-tile motor-${person.motor}` + (speaking ? " speaking" : "") + (queued ? " queued" : "") + (muted ? " muted" : "") + (big ? " big" : "") + (person.moderator ? " chair" : "");
  const face = document.createElement("div");
  face.className = "meet-face";
  face.textContent = (name || "?").charAt(0).toLocaleUpperCase(DIL.kisa());
  const who = document.createElement("strong");
  who.textContent = name;
  const sub = document.createElement("small");
  sub.textContent = person.moderator ? `Moderatör · ${ENGINE_LABEL[person.motor] || person.motor}` : `${ENGINE_LABEL[person.motor] || person.motor}${person.son ? " · toparlar" : ""}${person.tetik ? " · gerekince" : ""}`;
  const state = document.createElement("span");
  state.className = "meet-state";
  state.textContent = muted ? "sessizde" : speaking ? "konuşuyor…" : queued ? "söz verildi" : spoke ? "konuştu" : here ? "dinliyor" : "";
  const said = document.createElement("p");
  said.className = "meet-said";
  const words = lastWords(person);
  said.textContent = big ? words.slice(0, 600) : words.slice(0, 160);
  tile.title = (person.rol || "").slice(0, 300);
  tile.append(face, who, sub, state, said);
  if (!person.moderator && !person.ana) {
    const tools = document.createElement("div");
    tools.className = "meet-tools";
    const addTool = (label, title, onClick) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "meet-tool";
      button.textContent = label;
      button.title = title;
      button.setAttribute("aria-label", title);
      button.addEventListener("click", onClick);
      tools.append(button);
    };
    if (person.token && !muted) {
      addTool("@", `${name}'e söz ver (yalnız o konuşur)`, () => {
        ui.input.value = `@${person.token} ${ui.input.value}`.trimEnd() + " ";
        ui.input.focus();
      });
    }
    if (words && window.speechSynthesis) addTool("🔊", `${name} son sözünü sesli söylesin`, () => meetSpeak(name, words));
    if (!(status && status.running)) {
      addTool(muted ? "🔈" : "🔇", muted ? `${name} yeniden konuşsun` : `${name} sessize alınsın (toplantıda kalır, konuşmaz)`, () => toggleMute(person));
      addTool("×", `${name} toplantıdan çıksın`, () => saveMeetingCast((kadroState.uyeler || []).filter((m) => m.ad !== person.ad), `${name} çıktı.`));
    }
    tile.append(tools);
  }
  return tile;
}

function meetClockText(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const h = Math.floor(total / 3600);
  const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const s = String(total % 60).padStart(2, "0");
  return h ? `${h}:${m}:${s}` : `${m}:${s}`;
}

function tickMeetClock() {
  const clock = meetUi.clock;
  if (!clock || !clock.z) {
    meet.timer.textContent = "00:00";
    return;
  }
  meet.timer.textContent = meetClockText((clock.bitti || Date.now() / 1000) - clock.z);
}
window.setInterval(tickMeetClock, 1000);

// Her kişiye adından türeyen ayrı bir ses tonu ve hız verilir (tarayıcının kendi sesi; kredi harcamaz).
function personVoice(name) {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  const all = (window.speechSynthesis.getVoices() || []).filter((v) => v.lang && v.lang.toLowerCase().startsWith(DIL.kisa()));
  // Önce kurulu Gelişmiş/Premium yerel sesler, yoksa yerel sesler; internet sesleri yerel varken seçilmez.
  const local = all.filter((v) => v.localService);
  const good = local.filter((v) => SesSec.puan(v) > 0);
  const voices = good.length ? good : local.length ? local : all;
  return { voice: voices.length ? voices[hash % voices.length] : null, pitch: 0.88 + (hash % 7) * 0.06, rate: 0.95 + ((hash >> 3) % 4) * 0.05 };
}

function meetSpeak(name, text, queue = false) {
  if (!window.speechSynthesis) return;
  if (!queue) window.speechSynthesis.cancel();
  const clean = String(text).replace(/[*_`#>]/g, "").replace(/\s+/g, " ").trim().slice(0, 900);
  if (!clean) return;
  const { voice: chosen, pitch, rate } = personVoice(name);
  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = DIL.tag();
  if (chosen) utterance.voice = chosen;
  utterance.pitch = pitch;
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

function meetVoiceNew(roomKey) {
  if (!meetUi.sound || voice.on) return;
  if (meetUi.soundRoom !== roomKey) {
    meetUi.soundRoom = roomKey;
    meetUi.spoken = currentMessages.length; // eski mesajlar okunmaz
    return;
  }
  for (let i = meetUi.spoken; i < currentMessages.length; i++) {
    const message = currentMessages[i];
    const owner = messageOwner(message);
    if (owner && !owner.endsWith(" raporu")) meetSpeak(owner, message.text, true);
  }
  meetUi.spoken = currentMessages.length;
}

function meetYouTile() {
  const me = document.createElement("div");
  me.className = "meet-tile you";
  const face = document.createElement("div");
  face.className = "meet-face";
  face.textContent = actorInitials.fatih || "S";
  const who = document.createElement("strong");
  who.textContent = actorNames.fatih || "Sen";
  const sub = document.createElement("small");
  sub.textContent = meetUi.cam ? "sen · kameran yalnız sende görünür" : "sen · söz her an sende";
  me.append(face, who, sub);
  if (meetUi.cam && meetUi.camVideo) {
    face.hidden = true;
    me.classList.add("has-cam");
    me.prepend(meetUi.camVideo);
  }
  return me;
}

function renderMeet() {
  const visible = meetVisible();
  meet.stage.hidden = !visible;
  meet.button.setAttribute("aria-pressed", visible ? "true" : "false");
  meet.button.classList.toggle("active", visible);
  document.body.classList.toggle("meet-on", visible);
  if (!visible) return;
  const { people, room } = meetingPeople();
  const status = lastStatus || {};
  const info = (room && room.toplanti) || null;
  const ended = Boolean(info && info.bitti);
  meetUi.clock = info ? { z: info.z || 0, bitti: info.bitti || 0 } : null;
  tickMeetClock();
  meet.kind.textContent = info ? "TOPLANTI" : "ODA · TOPLANTI GÖRÜNÜMÜ";
  meet.agenda.textContent = info && info.gundem ? info.gundem : room ? room.name : "Toplantı";
  const here = status.running && status.yer && status.yer.oda === topicsState.aktif.oda;
  meet.live.textContent = here ? `● Canlı · ${status.notice || ""}` : "";
  meet.live.classList.toggle("on", Boolean(here));
  if (here) meetUi.frameRan = true;
  else if (meetUi.frameRan) {
    meetUi.frameSent = false; // paylaşılan kare bu mesajda konuşmacılara gitti
    meetUi.frameRan = false;
  }
  meet.ended.hidden = !ended;
  meet.endedText.textContent = ended ? `Toplantı bitti · ${meetClockText(info.bitti - info.z)}. Rapor ve tutanak hazır.` : "";
  const lastSpeaker = lastSpeakerName();
  const signature = JSON.stringify([
    people.map((p) => [p.ad, p.acik, p.motor, p.token, p.son, p.tetik, lastWords(p).slice(0, 700)]),
    status.running, status.kisi, status.sirada, status.konustu, status.yer && status.yer.oda, topicsState.aktif.oda,
    ended, meetUi.speakerView, Boolean(meetUi.cam), lastSpeaker, actorNames.fatih,
  ]);
  if (signature !== meetUi.gridSig) {
    // Kutular yalnız bir şey değişince yeniden çizilir; böylece düğmelere tıklamak yarım kalmaz.
    meetUi.gridSig = signature;
    meet.grid.classList.toggle("speaker-view", meetUi.speakerView);
    meet.grid.replaceChildren(meetYouTile(), ...people.map((p) => meetTile(p, status, lastSpeaker)));
  }
  meet.stage.classList.toggle("sharing", Boolean(meetUi.share));
  const busy = Boolean(status.running);
  const empty = !currentMessages.some((m) => m.actor === "fatih");
  meet.start.hidden = busy || !empty || ended;
  meet.start.textContent = `▶ Toplantıyı başlat${lastEstimate && lastEstimate.proje && lastEstimate.sinir ? ` · en çok ${lastEstimate.sinir} çağrı` : ""}`;
  meet.talk.hidden = ended;
  meet.dict.hidden = ended;
  meet.dict.disabled = !SpeechRec;
  meet.voice.hidden = ended;
  const voiceMeeting = voice.on && voice.kim === "oda";
  meet.voice.textContent = voiceMeeting ? "🎧 Sesli toplantı açık" : "🎧 Sesli toplantı";
  meet.voice.classList.toggle("on", voiceMeeting);
  meet.voice.setAttribute("aria-pressed", voiceMeeting ? "true" : "false");
  meet.stop.hidden = !here;
  meet.add.hidden = ended;
  meet.add.disabled = busy;
  meet.end.hidden = ended || !info;
  meet.end.disabled = busy;
  meet.minutes.hidden = !info;
  meet.share.textContent = meetUi.share ? "🖥 Paylaşım açık" : "🖥 Ekran paylaş";
  meet.share.classList.toggle("on", Boolean(meetUi.share));
  meet.cam.textContent = meetUi.cam ? "📷 Kamera açık" : "📷 Kameram";
  meet.cam.classList.toggle("on", Boolean(meetUi.cam));
  meet.cam.setAttribute("aria-pressed", meetUi.cam ? "true" : "false");
  meet.layout.textContent = meetUi.speakerView ? "👤 Konuşan" : "▦ Galeri";
  meet.sound.classList.toggle("on", meetUi.sound);
  meet.sound.setAttribute("aria-pressed", meetUi.sound ? "true" : "false");
  meet.shareShow.disabled = busy || ended;
  meet.shareShow.textContent = meetUi.frameSent ? "📤 Kare gitti · yenisini göster" : "📤 Toplantıya göster";
  const extras = ((kadroState && kadroState.uyeler) || []).filter((m) => !m.ana).length;
  const flash = meetUi.flash && meetUi.flash.until > Date.now() ? meetUi.flash.text : "";
  meet.note.textContent = flash || (ended
    ? "Toplantı bitti. Yeniden açarsan süre sıfırdan başlar."
    : busy
      ? "Toplantı sürerken yazarsan sözün hemen odaya düşer; sırası gelmemiş olanlar duyar."
      : `${people.filter((p) => p.acik !== false).length} kişi. Her konuşma 1 çağrıdır; moderatör her mesajda yalnız gerekene söz verir. ${extras >= meetMaxExtra() ? `Toplantı dolu (en çok ${meetMaxExtra()} kişi).` : "Kişi eklemek için ＋."}`);
  meetVoiceNew(`${topicsState.aktif.konu}/${topicsState.aktif.oda}`);
}

function memberForSave(member) {
  const { token, ...rest } = member;
  return rest;
}

async function saveMeetingCast(members, done) {
  meet.pickNote.textContent = "Kaydediliyor…";
  try {
    const data = await api("/api/kadro", {
      method: "POST",
      body: JSON.stringify({ islem: "kaydet", amac: (kadroState && kadroState.amac) || "", uyeler: members.map(memberForSave) }),
    });
    renderRoster(data);
    setConfigState(data);
    meet.pickNote.textContent = done || "";
    meet.picker.hidden = !done;
    refreshCost();
    renderMeet();
  } catch (error) {
    meet.pickNote.textContent = error.message;
    meet.picker.hidden = false;
  }
}

function openMeetPicker() {
  const taken = new Set(((kadroState && kadroState.uyeler) || []).map((m) => m.ad));
  meet.pick.replaceChildren();
  for (const group of (kadroState && kadroState.kutuphane) || []) {
    const optgroup = document.createElement("optgroup");
    optgroup.label = group.ad;
    for (const role of group.roller) {
      if (taken.has(role.ad)) continue;
      const option = document.createElement("option");
      option.value = role.id;
      option.textContent = `${role.ad} (${ENGINE_LABEL[role.motor] || role.motor})`;
      optgroup.append(option);
    }
    if (optgroup.childElementCount) meet.pick.append(optgroup);
  }
  meet.pickNote.textContent = "Eklenen kişi her konuşmada söz alabilir (1 çağrı).";
  meet.picker.hidden = false;
  meet.pick.focus();
}

async function refreshTopicsOnly() {
  const topics = await api("/api/konular");
  renderTopics(topics.konular, topics.aktif);
}

async function endMeeting(withReport) {
  meet.endBox.hidden = true;
  try {
    await api("/api/toplanti", { method: "POST", body: JSON.stringify({ islem: "bitir", rapor: withReport }) });
    await loadAll();
    refreshStatus();
  } catch (error) {
    meetFlash(error.message);
  }
}

// Paylaşım durunca bekleyen kare sunucuda silinir. Kare yükleniyorsa (frameSent henüz false) bile silinir:
// shareGen her duruşta artar, yükleme dönünce nesil değişmişse kare hemen geri alınır.
async function removePendingFrame() {
  try {
    await api("/api/toplanti", { method: "POST", body: JSON.stringify({ islem: "ekran_kaldir" }) });
  } catch {
    /* kare zaten gitmiş, oda toplantı değil ya da oda değişmiş */
  }
}

async function stopSharing() {
  const wasSharing = Boolean(meetUi.share);
  if (meetUi.share) {
    for (const track of meetUi.share.getTracks()) track.stop();
  }
  meetUi.shareGen += 1;
  meetUi.share = null;
  meet.shareVideo.srcObject = null;
  meet.shareBox.hidden = true;
  const pending = wasSharing || meetUi.frameSent;
  meetUi.frameSent = false;
  if (pending) await removePendingFrame();
  renderMeet();
}

async function startSharing() {
  if (meetUi.share) return stopSharing();
  if (!navigator.mediaDevices || !navigator.mediaDevices.getDisplayMedia) {
    meetFlash("Bu tarayıcı ekran paylaşımını desteklemiyor.");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
    meetUi.share = stream;
    meetUi.shareGen += 1;
    meet.shareVideo.srcObject = stream;
    meet.shareBox.hidden = false;
    stream.getVideoTracks()[0].addEventListener("ended", () => stopSharing());
    renderMeet();
  } catch (error) {
    meetFlash(error && error.name === "NotAllowedError" ? "Ekran paylaşımı izni verilmedi." : "Ekran paylaşımı başlatılamadı.");
  }
}

async function showFrameToMeeting() {
  const video = meet.shareVideo;
  if (!meetUi.share || !video.videoWidth) return;
  const scale = Math.min(1, 1280 / video.videoWidth);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(video.videoWidth * scale);
  canvas.height = Math.round(video.videoHeight * scale);
  canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.72));
  if (!blob) return;
  const generation = meetUi.shareGen;
  meet.shareNote.textContent = "Kare gönderiliyor…";
  try {
    await api("/api/toplanti/ekran", { method: "POST", headers: { "Content-Type": "image/jpeg" }, body: blob });
    if (generation !== meetUi.shareGen || !meetUi.share) {
      await removePendingFrame(); // yükleme sürerken paylaşım bırakıldı: kare kimseye gitmez
      return;
    }
    meetUi.frameSent = true;
    meet.shareNote.textContent = "Kare hazır: bir sonraki mesajda Claude ve ChatGPT görür (Gemini görüntü almaz). Her konuşmacıya yaklaşık 1.500 token ekler.";
    renderMeet();
  } catch (error) {
    meet.shareNote.textContent = error.message;
  }
}

async function toggleCamera() {
  if (meetUi.cam) {
    for (const track of meetUi.cam.getTracks()) track.stop();
    meetUi.cam = null;
    meetUi.camVideo = null;
    renderMeet();
    return;
  }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    meetFlash("Bu tarayıcı kamerayı desteklemiyor.");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240 }, audio: false });
    const element = document.createElement("video");
    element.className = "meet-cam";
    element.autoplay = true;
    element.muted = true;
    element.playsInline = true;
    element.srcObject = stream;
    meetUi.cam = stream;
    meetUi.camVideo = element;
    renderMeet();
  } catch (error) {
    meetFlash(error && error.name === "NotAllowedError" ? "Kamera izni verilmedi." : "Kamera açılamadı.");
  }
}

function floatEmoji(emoji) {
  const mine = meet.grid.querySelector(".meet-tile.you");
  if (!mine) return;
  const pop = document.createElement("span");
  pop.className = "meet-pop";
  pop.textContent = emoji;
  pop.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 50)}px`);
  mine.append(pop);
  window.setTimeout(() => pop.remove(), 1600);
}

meet.add.addEventListener("click", openMeetPicker);
meet.pickClose.addEventListener("click", () => { meet.picker.hidden = true; });
meet.pickAdd.addEventListener("click", () => {
  const role = ((kadroState && kadroState.kutuphane) || []).flatMap((g) => g.roller).find((r) => r.id === meet.pick.value);
  if (!role) return;
  const members = [...((kadroState && kadroState.uyeler) || [])];
  if (members.filter((m) => !m.ana).length >= meetMaxExtra()) {
    meet.pickNote.textContent = `Toplantı dolu: en çok ${meetMaxExtra()} kişi. Önce birini çıkar.`;
    return;
  }
  const newcomer = { ad: role.ad, motor: role.motor, rol: role.rol, neden: role.neden || "", acik: true, ana: false, son: role.son === true, tetik: "", seviye: "", kisilik: "" };
  const closer = members.findIndex((m) => m.son);
  if (closer >= 0) members.splice(closer, 0, newcomer);
  else members.push(newcomer);
  saveMeetingCast(members, `${role.ad} toplantıya katıldı.`);
});
meet.start.addEventListener("click", () => {
  const { room } = currentRoom();
  const agenda = (room && room.toplanti && room.toplanti.gundem) || "";
  if (!ui.input.value.trim()) ui.input.value = agenda || "Toplantıyı başlatalım. Gündemi konuşalım.";
  ui.composer.requestSubmit();
});
meet.talk.addEventListener("click", () => {
  ui.input.focus();
  ui.input.scrollIntoView({ block: "center", behavior: "smooth" });
});
meet.dict.addEventListener("click", () => ui.dictButton.click());
meet.voice.addEventListener("click", () => {
  if (voice.on && voice.kim === "oda") voiceStop("Sesli toplantı kapandı.");
  else voicePick("oda");
  renderMeet();
});
meet.stop.addEventListener("click", () => ui.stop.click());
meet.hide.addEventListener("click", () => toggleMeet(false));
meet.button.addEventListener("click", () => toggleMeet(!meetVisible()));
meet.end.addEventListener("click", () => { meet.endBox.hidden = !meet.endBox.hidden; });
meet.endCancel.addEventListener("click", () => { meet.endBox.hidden = true; });
meet.endReport.addEventListener("click", () => endMeeting(true));
meet.endFree.addEventListener("click", () => endMeeting(false));
meet.reopen.addEventListener("click", async () => {
  try {
    await api("/api/toplanti", { method: "POST", body: JSON.stringify({ islem: "ac" }) });
    await refreshTopicsOnly();
  } catch (error) {
    meetFlash(error.message);
  }
});
meet.share.addEventListener("click", startSharing);
// Sayfa yenilenir ya da kapanırsa paylaşım zaten biter: bekleyen kare o anda silinir (sonradan bir mesajla gitmesin).
window.addEventListener("pagehide", () => {
  if (!meetUi.share && !meetUi.frameSent) return;
  fetch("/api/toplanti", {
    method: "POST",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ islem: "ekran_kaldir" }),
  }).catch(() => {});
});
meet.shareStop.addEventListener("click", stopSharing);
meet.shareShow.addEventListener("click", showFrameToMeeting);
meet.cam.addEventListener("click", toggleCamera);
meet.layout.addEventListener("click", () => {
  meetUi.speakerView = !meetUi.speakerView;
  renderMeet();
});
meet.sound.addEventListener("click", () => {
  meetUi.sound = !meetUi.sound;
  meetUi.soundRoom = "";
  if (!meetUi.sound && window.speechSynthesis) window.speechSynthesis.cancel();
  renderMeet();
});
for (const button of document.querySelectorAll(".meet-emoji")) {
  button.addEventListener("click", () => floatEmoji(button.dataset.emoji));
}

function toggleMeet(on) {
  const { topic, room } = currentRoom();
  if (!topic || !room) return;
  meetShown.set(`${topic.id}/${room.id}`, on);
  renderMeet();
}

// ---- Kendiliğinden güncelleme: yeni sürüm kurulunca sayfa kendini yeniler, yarım mesaj kaybolmaz ------
const DRAFT_KEY = "yarimMesaj";
const AUTO_SEEN_KEY = "otoKurulduGoruldu";
let lastInteraction = 0;
const autoUi = {
  box: document.querySelector("#autoUpdate"),
  note: document.querySelector("#autoUpdateNote"),
  length: document.querySelector("#lengthSelect"),
};

for (const kind of ["keydown", "pointerdown", "input"]) {
  window.addEventListener(kind, () => { lastInteraction = Date.now(); }, { passive: true });
}

// Yazı kutusundaki taslak kurulumu bekletir ama sonsuza dek değil: yarım mesaj sayfa yenilenince geri gelir.
const TASLAK_BEKLE = 30 * 60 * 1000;

function userActive() {
  const since = Date.now() - lastInteraction;
  return since < 60000 || (since < TASLAK_BEKLE && Boolean(ui.input.value.trim())) ? 1 : 0;
}

function saveDraft() {
  try {
    if (ui.input.value.trim()) {
      window.sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ oda: topicsState.aktif.oda, metin: ui.input.value }));
    }
  } catch {
    /* saklanamazsa geç */
  }
}

function restoreDraft() {
  try {
    const saved = JSON.parse(window.sessionStorage.getItem(DRAFT_KEY) || "null");
    window.sessionStorage.removeItem(DRAFT_KEY);
    if (saved && saved.metin && saved.oda === topicsState.aktif.oda && !ui.input.value) {
      ui.input.value = saved.metin;
      resizeInput();
    }
  } catch {
    /* yoksa geç */
  }
}

function reloadForNewVersion() {
  taslakYaz();
  taslak.kalici();
  saveDraft();
  location.reload();
}

function renderAutoUpdate(data) {
  const auto = (data && data.oto) || {};
  autoUi.box.checked = auto.acik !== false;
  autoUi.note.textContent = auto.hata ? `Son deneme kurulamadı: ${auto.hata}` : "";
  const installed = auto.kuruldu;
  if (installed && installed.yeni) {
    let seen = "";
    try {
      seen = window.localStorage.getItem(AUTO_SEEN_KEY) || "";
    } catch {
      seen = "";
    }
    if (seen !== installed.yeni && !updating) {
      ui.updateBar.hidden = false;
      ui.updateNow.hidden = true;
      ui.updateText.textContent = `Yeni sürüm kendiliğinden kuruldu: ${installed.onceki} → ${installed.yeni}.`;
      ui.updateLater.textContent = "Tamam";
      ui.updateLater.onclick = () => {
        try {
          window.localStorage.setItem(AUTO_SEEN_KEY, installed.yeni);
        } catch {
          /* geç */
        }
        ui.updateBar.hidden = true;
      };
    }
  }
}

autoUi.box.addEventListener("change", async () => {
  autoUi.note.textContent = "Kaydediliyor…";
  try {
    const data = await api("/api/guncelleme", { method: "POST", body: JSON.stringify({ islem: "oto", acik: autoUi.box.checked }) });
    renderAutoUpdate(data);
    autoUi.note.textContent = autoUi.box.checked ? "Açık: yeni sürüm boştayken kurulur." : "Kapalı: yeni sürüm gelince üstte Güncelle çıkar.";
  } catch (error) {
    autoUi.note.textContent = error.message;
  }
});


loadAll();
syncLanguage();
bildirimKur().then(bildirimDurumYaz);
