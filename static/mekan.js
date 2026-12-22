// 85 Dialab: Senaryo ekranındaki "Mekân 3B" sekmesi (Sculta ile çekim öncesi mekân maketi).
// senaryo.js'ten sonra yüklenir; onun sn nesnesini, snEl ve snStatus işlevlerini, app.js'in api() işlevini
// kullanır. Katı CSP: satır içi stil yok. Model yanıtı yalnız value / textContent ile yazılır, hiçbir zaman HTML olarak.
// Çizim ücretsizdir (bu bilgisayarda çalışır). Yapay zekâ çağrısı yapan her düğmenin üstünde çağrı sayısı yazar.

const MK_GENEL = "@genel";

const mk = {
  pane: document.querySelector('[data-sn-pane="mekan"]'),
  sahne: document.querySelector("#mkSahne"),
  oran: document.querySelector("#mkOran"),
  istek: document.querySelector("#mkIstek"),
  uzman: document.querySelector("#mkUzman"),
  ekip: document.querySelector("#mkEkip"),
  ciz: document.querySelector("#mkCiz"),
  duzelt: document.querySelector("#mkDuzelt"),
  plan: document.querySelector("#mkPlan"),
  betik: document.querySelector("#mkBetik"),
  camsBox: document.querySelector("#mkKameralar"),
  kameraEkle: document.querySelector("#mkKameraEkle"),
  olculer: document.querySelector("#mkOlculer"),
  gorunumler: document.querySelector("#mkGorunumler"),
  not: document.querySelector("#mkNot"),
  kurBox: document.querySelector("#mkKurBox"),
  kurMetin: document.querySelector("#mkKurMetin"),
  kur: document.querySelector("#mkKur"),
  data: null, // /api/mekan yanıtı: arac, cagri, sinirlar, oranlar
  kayitlar: {}, // sunucudaki kayıtlar: anahtar -> {betik, kameralar, oran, not}
  istekler: {}, // yalnız bu açılış için: anahtar -> istek metni
  cams: [], // açık mekânın kameraları
  anahtar: MK_GENEL,
  yuklu: false,
  dirty: false,
  saving: false,
  timer: null,
  busy: false,
  sonHata: "",
};

function mkEmptyRecord() {
  return { betik: "", kameralar: [], oran: "16:9", not: "" };
}

function mkLimit(name, fallback) {
  return mk.data && mk.data.sinirlar && mk.data.sinirlar[name] ? mk.data.sinirlar[name] : fallback;
}

function mkShots() {
  return (sn.cekimler || []).filter((shot) => shot.sahne === mk.anahtar);
}

function mkShotLabel(id) {
  const shot = (sn.cekimler || []).find((item) => item.id === id);
  if (!shot) return "";
  const text = [shot.plan, shot.aciklama].filter(Boolean).join(" · ");
  return text.length > 70 ? text.slice(0, 67) + "…" : text;
}

// ---- kaydetme ----------------------------------------------------------------------------------
function mkCurrent() {
  return { betik: mk.betik.value, kameralar: mk.cams, oran: mk.oran.value, not: mk.not.value };
}

function mkDirty(delay = 700) {
  mk.dirty = true;
  snStatus("Yazılıyor…");
  clearTimeout(mk.timer);
  mk.timer = setTimeout(mkSave, delay);
}

function mkIsEmpty(record) {
  return !record.betik.trim() && !record.kameralar.length && !record.not.trim();
}

async function mkSave() {
  clearTimeout(mk.timer);
  if (!mk.yuklu || !mk.dirty || mk.saving) return true;
  mk.saving = true;
  mk.dirty = false;
  try {
    const all = { ...mk.kayitlar };
    const record = mkCurrent();
    if (mkIsEmpty(record)) delete all[mk.anahtar];
    else all[mk.anahtar] = record;
    const data = await api("/api/mekan", { method: "POST", body: JSON.stringify({ mekan: { mekanlar: all } }) });
    mk.data = data;
    mk.kayitlar = data.mekanlar;
    snStatus("Kaydedildi.");
    return true;
  } catch (error) {
    mk.dirty = true;
    snStatus(error.message, true);
    return false;
  } finally {
    mk.saving = false;
  }
}

// ---- ekran -------------------------------------------------------------------------------------
function mkBusy(on) {
  mk.busy = on;
  for (const button of [mk.uzman, mk.ekip, mk.ciz, mk.duzelt, mk.kur, mk.kameraEkle]) button.disabled = on;
  mk.sahne.disabled = on;
}

function mkFillScenes() {
  const names = [MK_GENEL, ...(sn.data ? sn.data.sahneler : [])];
  for (const key of Object.keys(mk.kayitlar)) if (!names.includes(key)) names.push(key);
  if (!names.includes(mk.anahtar)) mk.anahtar = MK_GENEL;
  mk.sahne.replaceChildren();
  for (const name of names) {
    const option = document.createElement("option");
    option.value = name;
    const saved = mk.kayitlar[name] && mk.kayitlar[name].betik ? " ✓" : "";
    option.textContent = (name === MK_GENEL ? "Genel mekân (sahneye bağlı değil)" : name) + saved;
    mk.sahne.append(option);
  }
  mk.sahne.value = mk.anahtar;
}

function mkRenderKur() {
  const tool = mk.data.arac;
  mk.kurBox.hidden = tool.kurulu;
  if (tool.kurulu) return;
  if (tool.destek) {
    mk.kurMetin.textContent =
      `Çizmek için küçük bir program gerekir (Sculta ${tool.surum}, yaklaşık 3 MB). Düğmeye basınca resmî sürüm ${tool.kaynak} adresinden iner, ` +
      "SHA-256 özeti uygulamadaki sabit değerle karşılaştırılır ve uygulamanın veri klasörüne kurulur. Başka hiçbir şey indirilmez. " +
      "Kurulduktan sonra çizim bu bilgisayarda, internetsiz ve ücretsiz çalışır. Betik yazdırmak için kurulum gerekmez.";
    mk.kur.hidden = false;
  } else {
    mk.kurMetin.textContent = "Sculta kurulumu şimdilik yalnız Mac'te (Apple Silicon ve Intel) yapılır. Betik yazdırabilirsin, çizmek için Mac gerekir.";
    mk.kur.hidden = true;
  }
}

function mkLoadRecord() {
  const record = mk.kayitlar[mk.anahtar] || mkEmptyRecord();
  mk.betik.value = record.betik;
  mk.oran.value = record.oran;
  mk.not.value = record.not;
  mk.istek.value = mk.istekler[mk.anahtar] || "";
  mk.cams = record.kameralar.map((cam) => ({ ...cam, eye: [...cam.eye], target: [...cam.target] }));
  mk.plan.hidden = true;
  mk.plan.textContent = "";
  mk.olculer.textContent = "";
  mk.gorunumler.replaceChildren();
  mk.sonHata = "";
  mk.duzelt.hidden = true;
  mkRenderCams();
}

async function mkAc() {
  try {
    const data = await api("/api/mekan");
    mk.data = data;
    mk.kayitlar = data.mekanlar;
    mk.yuklu = true;
    mk.dirty = false;
    mkFillScenes();
    mkRenderKur();
    mkLoadRecord();
  } catch (error) {
    snStatus(error.message, true);
  }
}

// ---- kameralar ---------------------------------------------------------------------------------
function mkNumber(value, step, onChange) {
  const input = document.createElement("input");
  input.type = "number";
  input.step = String(step);
  input.value = String(value);
  input.addEventListener("input", () => {
    const parsed = Number.parseFloat(input.value);
    if (Number.isFinite(parsed)) onChange(parsed);
  });
  return input;
}

function mkCamRow(cam, index) {
  const row = snEl("div", "mk-cam");
  const head = snEl("div", "mk-cam-head");
  const name = document.createElement("input");
  name.type = "text";
  name.className = "mk-cam-name";
  name.maxLength = 40;
  name.value = cam.ad;
  name.setAttribute("aria-label", "Kamera adı");
  name.addEventListener("input", () => {
    cam.ad = name.value;
    mkDirty();
  });
  const shot = document.createElement("select");
  shot.setAttribute("aria-label", "Bağlı çekim");
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "Çekime bağlı değil";
  shot.append(none);
  for (const item of mkShots()) {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = mkShotLabel(item.id) || "Çekim";
    shot.append(option);
  }
  shot.value = mkShots().some((item) => item.id === cam.cekim) ? cam.cekim : "";
  cam.cekim = shot.value;
  shot.addEventListener("change", () => {
    cam.cekim = shot.value;
    mkDirty();
  });
  const remove = snMiniButton("×", "Kamerayı sil", () => {
    mk.cams.splice(index, 1);
    mkRenderCams();
    mkDirty();
  });
  head.append(name, shot, remove);
  const nums = snEl("div", "mk-cam-nums");
  nums.append(snEl("span", "", "Kamera x y z"));
  cam.eye.forEach((value, axis) => nums.append(mkNumber(value, 0.1, (v) => { cam.eye[axis] = v; mkDirty(); })));
  nums.append(snEl("span", "", "Baktığı nokta"));
  cam.target.forEach((value, axis) => nums.append(mkNumber(value, 0.1, (v) => { cam.target[axis] = v; mkDirty(); })));
  nums.append(snEl("span", "", "Açı"));
  nums.append(mkNumber(cam.fov, 1, (v) => { cam.fov = v; mkDirty(); }));
  row.append(head, nums);
  return row;
}

function mkRenderCams() {
  mk.camsBox.replaceChildren();
  if (!mk.cams.length) {
    mk.camsBox.append(snEl("p", "field-hint", "Henüz kamera yok. Öneri kameraları getirir; istersen ＋ Kamera ekle ile kendin koyarsın. Kameralar çizimde ayrı kare olur."));
    return;
  }
  mk.cams.forEach((cam, index) => mk.camsBox.append(mkCamRow(cam, index)));
}

mk.kameraEkle.addEventListener("click", () => {
  if (mk.cams.length >= mkLimit("kamera", 12)) {
    snStatus(`En fazla ${mkLimit("kamera", 12)} kamera olabilir.`, true);
    return;
  }
  const shot = mkShots().find((item) => !mk.cams.some((cam) => cam.cekim === item.id));
  mk.cams.push({ ad: `Kamera ${mk.cams.length + 1}`, cekim: shot ? shot.id : "", eye: [6, -6, 3], target: [0, 0, 1], fov: 50 });
  mkRenderCams();
  mkDirty();
});

// ---- çizim -------------------------------------------------------------------------------------
function mkShowViews(views) {
  mk.gorunumler.replaceChildren();
  for (const view of views) {
    const figure = snEl("figure", "mk-view");
    const image = document.createElement("img");
    image.src = view.png;
    image.alt = view.ad;
    const caption = snEl("figcaption");
    caption.append(snEl("b", "", view.ad));
    const label = view.cekim ? mkShotLabel(view.cekim) : "";
    if (label) caption.append(document.createTextNode(" · " + label));
    figure.append(image, caption);
    mk.gorunumler.append(figure);
  }
}

async function mkCizim() {
  await mkSave();
  if (!mk.betik.value.trim()) {
    snStatus("Önce bir betik yaz ya da öneri iste.", true);
    return;
  }
  mkBusy(true);
  snStatus("Çiziliyor… (bu bilgisayarda, kredi harcamaz)");
  try {
    const out = await api("/api/mekan/ciz", {
      method: "POST",
      body: JSON.stringify({ betik: mk.betik.value, kameralar: mk.cams, oran: mk.oran.value }),
    });
    mkShowViews(out.gorunumler);
    mk.olculer.textContent = out.olculer ? `Sculta ölçüleri: ${out.olculer}` : "";
    mk.sonHata = "";
    mk.duzelt.hidden = true;
    snStatus("Çizildi. Kredi harcanmadı.");
  } catch (error) {
    mk.sonHata = error.message;
    mk.gorunumler.replaceChildren();
    mk.duzelt.hidden = /kurulu değil/.test(error.message);
    snStatus(error.message, true);
  } finally {
    mkBusy(false);
  }
}

// ---- öneri (model çağrısı) ---------------------------------------------------------------------
// Betiğin üstüne yazılacaksa bir kez daha basılmasını ister.
function mkGuarded(button, run) {
  const label = button.textContent;
  let timer = null;
  const reset = () => {
    clearTimeout(timer);
    delete button.dataset.armed;
    button.textContent = label;
  };
  button.addEventListener("click", async () => {
    if (mk.betik.value.trim() && !button.dataset.armed) {
      button.dataset.armed = "1";
      button.textContent = "Betiğin üstüne yazılacak. Emin misin?";
      timer = setTimeout(reset, 4000);
      return;
    }
    reset();
    await run();
  });
}

async function mkOner(mod) {
  await mkSave();
  mkBusy(true);
  const calls = { uzman: 1, ekip: 3, duzelt: 1 }[mod];
  snStatus(
    mod === "ekip"
      ? "Modelleme ekibi çalışıyor: plan, betik, kameralar (3 çağrı)…"
      : mod === "duzelt"
        ? "Modelci hatayı düzeltiyor (1 çağrı)…"
        : "Mekân Modelcisi çalışıyor (1 çağrı)…",
  );
  let ok = false;
  try {
    const out = await api("/api/mekan/oner", {
      method: "POST",
      body: JSON.stringify({ mod, sahne: mk.anahtar, istek: mk.istek.value, oran: mk.oran.value, betik: mk.betik.value, hata: mk.sonHata }),
    });
    mk.betik.value = out.betik;
    if (mod !== "duzelt") {
      mk.cams = out.kameralar;
      mkRenderCams();
    }
    mk.plan.hidden = !out.plan;
    mk.plan.textContent = out.plan ? "Sahne planı (Sahne Tasarımcısı):\n" + out.plan : "";
    const who = out.adimlar.map((step) => `${step.ad}: ${step.oneren}`).join(", ");
    snStatus(`Hazır: ${out.cagri || calls} çağrı harcandı (${who}). ${out.uyari || ""}`.trim());
    mk.dirty = true;
    await mkSave();
    ok = true;
  } catch (error) {
    snStatus(error.message, true);
  } finally {
    mkBusy(false);
  }
  if (ok && mk.data && mk.data.arac.kurulu) await mkCizim();
}

mkGuarded(mk.uzman, () => mkOner("uzman"));
mkGuarded(mk.ekip, () => mkOner("ekip"));
mk.duzelt.addEventListener("click", () => mkOner("duzelt"));
mk.ciz.addEventListener("click", mkCizim);

// ---- kurulum -----------------------------------------------------------------------------------
mk.kur.addEventListener("click", async () => {
  mkBusy(true);
  snStatus("Sculta indiriliyor ve doğrulanıyor… (birkaç saniye sürer)");
  try {
    const out = await api("/api/mekan/kur", { method: "POST", body: "{}" });
    mk.data.arac = out.arac;
    mkRenderKur();
    snStatus(`Sculta ${out.arac.surum} kuruldu. Artık çizebilirsin; çizim ücretsiz.`);
  } catch (error) {
    snStatus(error.message, true);
  } finally {
    mkBusy(false);
  }
});

// ---- alanlar -----------------------------------------------------------------------------------
mk.sahne.addEventListener("change", async () => {
  await mkSave();
  mk.anahtar = mk.sahne.value;
  mkLoadRecord();
});
mk.betik.addEventListener("input", () => mkDirty());
mk.not.addEventListener("input", () => mkDirty());
mk.oran.addEventListener("change", () => mkDirty());
mk.istek.addEventListener("input", () => {
  mk.istekler[mk.anahtar] = mk.istek.value;
});
