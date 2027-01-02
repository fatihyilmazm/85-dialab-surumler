// 85 Dialab: Film Yapım ekranı: Senaryo ekranının çatısı (Film sekmesi static/film.js'te; senaryo metni, çekim listesi, ağaç burada).
// app.js'ten sonra yüklenir; onun api() işlevini kullanır. Katı CSP: satır içi stil yok, SVG
// öğeleri createElementNS ile kurulur. Ekran model çağırmaz; yalnız "Çekim öner" 1 çağrı harcar.
// Mekân 3B sekmesi static/mekan.js içindedir (kendi çağrı sayıları düğmelerinde yazar).

const SN_NS = "http://www.w3.org/2000/svg";
const SN_ALL = "@hepsi";
const SN_NONE = "@sahnesiz";
const SN_ROOT = "@senaryo";

const sn = {
  panel: document.querySelector("#snPanel"),
  backdrop: document.querySelector("#snBackdrop"),
  button: document.querySelector("#senaryoButton"),
  close: document.querySelector("#snClose"),
  text: document.querySelector("#snText"),
  scenes: document.querySelector("#snScenes"),
  summary: document.querySelector("#snSummary"),
  status: document.querySelector("#snStatus"),
  filter: document.querySelector("#snFilter"),
  shots: document.querySelector("#snShots"),
  shotsEmpty: document.querySelector("#snShotsEmpty"),
  suggestBox: document.querySelector("#snSuggestBox"),
  suggest: document.querySelector("#snSuggest"),
  tree: document.querySelector("#snTree"),
  flow: document.querySelector("#snFlow"),
  data: null, // sunucudan gelen son yanıt: sahneler, ağaç, sınırlar, kaynaklar
  loaded: false,
  cekimler: [], // {id, sahne, plan, aciklama, mekan, notu, gecis, hedef, gecis_notu, tamam}
  notlar: {},
  filtre: SN_ALL,
  tab: "film",
  dirty: false,
  saving: false,
  again: false,
  savePromise: null,
  timer: null,
  busy: false,
};

function snEl(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function snSvg(name, attrs = {}, parent = null) {
  const node = document.createElementNS(SN_NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  if (parent) parent.append(node);
  return node;
}

function snId() {
  const bytes = new Uint8Array(4);
  window.crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function snStatus(text, isError = false) {
  sn.status.classList.toggle("error", isError);
  sn.status.textContent = text;
}

function snLimits() {
  return sn.data ? sn.data.sinirlar : { metin: 400000, cekim: 400, alan: {}, sahne: 120, not: 1500 };
}

function snSceneNames() {
  return sn.data ? sn.data.agac.sahneler.map((s) => s.ad).filter(Boolean) : [];
}

function snCollect() {
  return { metin: sn.text.value, cekimler: sn.cekimler, notlar: sn.notlar };
}

// ---- kaydetme ----------------------------------------------------------------------------------
function snDirty(delay = 700) {
  sn.dirty = true;
  snStatus("Yazılıyor…");
  clearTimeout(sn.timer);
  sn.timer = setTimeout(snSave, delay);
}

function snApplyServer(data) {
  sn.data = data;
  snRenderScenes();
  snFillFilter();
  snSummary();
}

async function snSave() {
  clearTimeout(sn.timer);
  if (!sn.loaded || !sn.dirty) return true;
  if (sn.saving) {
    sn.again = true;
    return sn.savePromise;
  }
  sn.saving = true;
  sn.savePromise = (async () => {
    let ok = true;
    do {
      sn.again = false;
      sn.dirty = false;
      try {
        const data = await api("/api/senaryo", { method: "POST", body: JSON.stringify({ senaryo: snCollect() }) });
        snApplyServer(data);
        snStatus("Kaydedildi.");
      } catch (error) {
        sn.dirty = true;
        snStatus(error.message, true);
        ok = false;
        break;
      }
    } while (sn.again);
    sn.saving = false;
    return ok;
  })();
  return sn.savePromise;
}

// ---- Senaryo sekmesi ---------------------------------------------------------------------------
function snSummary() {
  const scenes = snSceneNames().length;
  const chars = sn.text.value.length;
  const parts = [`${scenes} sahne`, `${sn.cekimler.length} çekim`];
  if (chars) parts.push(`${chars.toLocaleString(DIL.tag())} karakter`);
  sn.summary.textContent = parts.join(" · ");
}

function snShotCount(name) {
  return sn.cekimler.filter((c) => c.sahne === name).length;
}

function snRenderScenes() {
  sn.scenes.replaceChildren();
  const names = sn.data ? sn.data.sahneler : [];
  if (!names.length) {
    sn.scenes.append(snEl("p", "field-hint", "Henüz sahne bulunamadı. Sahne başlıkları İÇ. / DIŞ. / INT. / EXT. ile başlamalı (ya da # başlık)."));
    return;
  }
  names.forEach((name, index) => {
    const count = snShotCount(name);
    const chip = snEl("button", "sn-scene-chip");
    chip.type = "button";
    chip.title = "Bu sahnenin çekimlerini aç";
    chip.append(snEl("span", "sn-scene-no", String(index + 1)), snEl("span", "sn-scene-name", name), snEl("small", "", count ? `${count} çekim` : "çekim yok"));
    chip.addEventListener("click", () => snOpenScene(name));
    sn.scenes.append(chip);
  });
}

function snSetText(text) {
  sn.text.value = text;
  snDirty(0);
}

// Metnin üstüne yazmadan önce bir kez daha basılmasını ister (yanlışlıkla silmesin).
function snGuarded(button, run, precheck = null) {
  const label = button.textContent;
  let timer = null;
  const reset = () => {
    clearTimeout(timer);
    delete button.dataset.armed;
    button.textContent = label;
  };
  button.addEventListener("click", async () => {
    try {
      if (precheck) precheck();
    } catch (error) {
      snStatus(error.message, true);
      return;
    }
    if (sn.text.value.trim() && !button.dataset.armed) {
      button.dataset.armed = "1";
      button.textContent = "Metnin üstüne yazılacak. Emin misin?";
      timer = setTimeout(reset, 4000);
      return;
    }
    reset();
    try {
      await run();
    } catch (error) {
      snStatus(error.message, true);
    }
  });
}

snGuarded(
  document.querySelector("#snFromClean"),
  async () => {
    const data = await api("/api/temiz");
    snSetText(data.metin);
    snStatus("Temiz metin getirildi.");
  },
  () => {
    if (!sn.data || !sn.data.kaynaklar.temiz) throw new Error("Bu odanın temiz metni boş. Önce bir cevabın altından \"Temiz metne al\" de.");
  },
);

snGuarded(
  document.querySelector("#snFromDoc"),
  async () => {
    const data = await api("/api/senaryo/belge");
    snSetText(data.metin);
    snStatus(`"${data.ad}" belgesi getirildi.`);
  },
  () => {
    if (!sn.data || !sn.data.kaynaklar.belge) throw new Error("Bu konuda yüklü belge yok. Yazı kutusunun altındaki Belge ekle ile yükleyebilirsin.");
  },
);

const snFile = document.querySelector("#snFile");
const snFileButton = document.querySelector("#snFromFile");
snFileButton.addEventListener("click", () => {
  if (sn.text.value.trim() && !snFileButton.dataset.armed) {
    snFileButton.dataset.armed = "1";
    snFileButton.textContent = "Metnin üstüne yazılacak. Emin misin?";
    setTimeout(() => {
      delete snFileButton.dataset.armed;
      snFileButton.textContent = "Dosyadan yükle";
    }, 4000);
    return;
  }
  delete snFileButton.dataset.armed;
  snFileButton.textContent = "Dosyadan yükle";
  snFile.click();
});
snFile.addEventListener("change", async () => {
  const file = snFile.files && snFile.files[0];
  snFile.value = "";
  if (!file) return;
  if (file.size > snLimits().metin * 3) {
    snStatus("Dosya çok büyük. PDF için belgeyi Belge ekle ile yükleyip \"Yüklü belgeden al\" de.", true);
    return;
  }
  const text = await file.text();
  if (text.length > snLimits().metin) {
    snStatus("Metin çok uzun; en çok 400.000 karakter.", true);
    return;
  }
  snSetText(text);
  snStatus(`"${file.name}" yüklendi.`);
});

sn.text.addEventListener("input", () => {
  snSummary();
  snDirty();
});

// ---- Çekim listesi -----------------------------------------------------------------------------
const SN_FIELDS = [
  ["aciklama", "Ne görünüyor, ne oluyor?"],
  ["mekan", "Mekân"],
  ["notu", "Not (ışık, lens, ekipman…)"],
];

function snFillFilter() {
  const names = snSceneNames();
  const keep = sn.filtre;
  sn.filter.replaceChildren();
  const add = (value, label) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    sn.filter.append(option);
  };
  add(SN_ALL, "Bütün sahneler");
  for (const name of names) add(name, name);
  if (sn.cekimler.some((c) => !c.sahne)) add(SN_NONE, "Sahnesi seçilmemiş");
  sn.filtre = [...sn.filter.options].some((o) => o.value === keep) ? keep : SN_ALL;
  sn.filter.value = sn.filtre;
}

function snFillLists() {
  const fill = (id, items) => {
    let list = document.querySelector(`#${id}`);
    if (!list) {
      list = document.createElement("datalist");
      list.id = id;
      sn.shots.after(list);
    }
    list.replaceChildren(...items.map((value) => Object.assign(document.createElement("option"), { value })));
  };
  fill("snPlans", sn.data ? sn.data.planlar : []);
  fill("snTrans", sn.data ? sn.data.gecisler : []);
  fill("snSceneNames", snSceneNames());
}

function snMatches(shot) {
  if (sn.filtre === SN_ALL) return true;
  if (sn.filtre === SN_NONE) return !shot.sahne;
  return shot.sahne === sn.filtre;
}

function snTargetLabel(shot, index) {
  const text = shot.aciklama || shot.plan || "";
  return `Çekim ${index + 1}${text ? " · " + text.slice(0, 40) : ""}`;
}

function snRenderShots() {
  snFillLists();
  sn.shots.replaceChildren();
  sn.cekimler.forEach((shot, index) => {
    if (snMatches(shot)) sn.shots.append(snShotRow(shot, index));
  });
  sn.shotsEmpty.hidden = sn.cekimler.length > 0;
  snSummary();
}

function snInput(shot, key, placeholder, className, listId) {
  const input = snEl("input", className);
  input.type = "text";
  input.placeholder = placeholder;
  input.maxLength = (snLimits().alan || {})[key] || (key === "sahne" ? snLimits().sahne : 600);
  input.value = shot[key] || "";
  if (listId) input.setAttribute("list", listId);
  input.addEventListener("input", () => {
    shot[key] = input.value;
    snDirty();
  });
  return input;
}

function snShotRow(shot, index) {
  const row = snEl("div", "sn-shot" + (shot.tamam ? " done" : ""));
  row.dataset.id = shot.id;

  const head = snEl("div", "sn-shot-head");
  const done = snEl("input");
  done.type = "checkbox";
  done.checked = shot.tamam;
  done.title = "Çekildi";
  done.setAttribute("aria-label", `Çekim ${index + 1} çekildi`);
  done.addEventListener("change", () => {
    shot.tamam = done.checked;
    row.classList.toggle("done", shot.tamam);
    snDirty();
  });
  const sceneInput = snInput(shot, "sahne", "Sahne (listeden seç ya da yaz)", "sn-scene-input", "snSceneNames");
  const plan = snInput(shot, "plan", "Plan", "sn-plan-input", "snPlans");
  const up = snMiniButton("↑", "Yukarı taşı", () => snMove(shot.id, -1));
  const down = snMiniButton("↓", "Aşağı taşı", () => snMove(shot.id, 1));
  const remove = snMiniButton("Sil", "Bu çekimi sil", null);
  remove.classList.add("sn-remove");
  remove.addEventListener("click", () => {
    if (!remove.dataset.armed) {
      remove.dataset.armed = "1";
      remove.textContent = "Emin misin?";
      setTimeout(() => {
        delete remove.dataset.armed;
        remove.textContent = "Sil";
      }, 3000);
      return;
    }
    snRemove(shot.id);
  });
  head.append(done, snEl("strong", "sn-no", `Çekim ${index + 1}`), sceneInput, plan, up, down, remove);

  const text = snEl("textarea", "sn-text-area");
  text.rows = 2;
  text.maxLength = (snLimits().alan || {}).aciklama || 600;
  text.placeholder = SN_FIELDS[0][1];
  text.value = shot.aciklama;
  text.addEventListener("input", () => {
    shot.aciklama = text.value;
    snDirty();
  });
  const meta = snEl("div", "sn-shot-meta");
  meta.append(snInput(shot, "mekan", SN_FIELDS[1][1], "sn-meta-input"), snInput(shot, "notu", SN_FIELDS[2][1], "sn-meta-input"));

  const foot = snEl("div", "sn-shot-foot");
  foot.append(snEl("span", "sn-arrow-label", "↓ Sonraki çekime geçiş"));
  foot.append(snInput(shot, "gecis", "Kesme", "sn-trans-input", "snTrans"));
  const target = document.createElement("select");
  target.className = "sn-target";
  target.setAttribute("aria-label", "Nereye geçiliyor");
  const next = document.createElement("option");
  next.value = "";
  next.textContent = index < sn.cekimler.length - 1 ? `Sıradaki çekim (Çekim ${index + 2})` : "Sıradaki yok (son çekim)";
  target.append(next);
  sn.cekimler.forEach((other, otherIndex) => {
    if (other.id === shot.id) return;
    const option = document.createElement("option");
    option.value = other.id;
    option.textContent = `Şuraya atla: ${snTargetLabel(other, otherIndex)}`;
    target.append(option);
  });
  target.value = shot.hedef || "";
  target.addEventListener("change", () => {
    shot.hedef = target.value;
    snDirty();
  });
  foot.append(target, snInput(shot, "gecis_notu", "Geçiş notu", "sn-meta-input"));

  row.append(head, text, meta, foot);
  return row;
}

function snMiniButton(label, title, onClick) {
  const button = snEl("button", "ghost-button small sn-mini", label);
  button.type = "button";
  button.title = title;
  if (onClick) button.addEventListener("click", onClick);
  return button;
}

function snMove(id, step) {
  const index = sn.cekimler.findIndex((c) => c.id === id);
  let other = index + step;
  while (other >= 0 && other < sn.cekimler.length && !snMatches(sn.cekimler[other])) other += step;
  if (index < 0 || other < 0 || other >= sn.cekimler.length) return;
  [sn.cekimler[index], sn.cekimler[other]] = [sn.cekimler[other], sn.cekimler[index]];
  snRenderShots();
  snDirty(0);
}

function snRemove(id) {
  sn.cekimler = sn.cekimler.filter((c) => c.id !== id);
  for (const shot of sn.cekimler) if (shot.hedef === id) shot.hedef = "";
  snFillFilter();
  snRenderShots();
  snDirty(0);
}

function snNewShot(extra = {}) {
  return { id: snId(), sahne: "", plan: "", aciklama: "", mekan: "", notu: "", gecis: "", hedef: "", gecis_notu: "", tamam: false, ...extra };
}

function snFilterScene() {
  return sn.filtre === SN_ALL || sn.filtre === SN_NONE ? "" : sn.filtre;
}

document.querySelector("#snAdd").addEventListener("click", () => {
  if (sn.cekimler.length >= snLimits().cekim) {
    snStatus(`En fazla ${snLimits().cekim} çekim olabilir.`, true);
    return;
  }
  const scene = snFilterScene();
  const shot = snNewShot({ sahne: scene });
  // Aynı sahnenin son çekiminden sonra, yoksa en sona.
  let at = sn.cekimler.length;
  if (scene) {
    const last = sn.cekimler.map((c) => c.sahne).lastIndexOf(scene);
    if (last >= 0) at = last + 1;
  }
  sn.cekimler.splice(at, 0, shot);
  snRenderShots();
  snDirty(0);
  const row = sn.shots.querySelector(`[data-id="${shot.id}"] textarea`);
  if (row) row.focus();
});

sn.filter.addEventListener("change", () => {
  sn.filtre = sn.filter.value;
  snRenderShots();
});

function snListText() {
  const lines = ["ÇEKİM LİSTESİ", ""];
  sn.cekimler.forEach((shot, index) => {
    const head = [`${index + 1}.`, shot.tamam ? "[x]" : "[ ]", shot.sahne || "(sahne yok)", shot.plan && `· ${shot.plan}`].filter(Boolean).join(" ");
    lines.push(head);
    if (shot.aciklama) lines.push(`   ${shot.aciklama}`);
    const meta = [shot.mekan && `Mekân: ${shot.mekan}`, shot.notu && `Not: ${shot.notu}`].filter(Boolean).join(" · ");
    if (meta) lines.push(`   ${meta}`);
    const to = shot.hedef ? sn.cekimler.findIndex((c) => c.id === shot.hedef) : index + 1 < sn.cekimler.length ? index + 1 : -1;
    if (to >= 0 || shot.gecis) lines.push(`   → ${shot.gecis || "Kesme"}${to >= 0 ? ` → Çekim ${to + 1}` : ""}${shot.gecis_notu ? ` (${shot.gecis_notu})` : ""}`);
    lines.push("");
  });
  return lines.join("\n").trimEnd() + "\n";
}

document.querySelector("#snCopy").addEventListener("click", async () => {
  if (!sn.cekimler.length) {
    snStatus("Kopyalanacak çekim yok.", true);
    return;
  }
  try {
    await navigator.clipboard.writeText(snListText());
    snStatus("Çekim listesi kopyalandı.");
  } catch {
    snStatus("Kopyalanamadı; tarayıcı izin vermedi.", true);
  }
});

// ---- Çekim öner (1 çağrı) ----------------------------------------------------------------------
sn.suggest.addEventListener("click", async () => {
  if (sn.busy) return;
  const scene = snFilterScene();
  if (!sn.text.value.trim()) {
    snStatus("Önce Senaryo sekmesine metni yaz ya da yapıştır; öneri o metne bakar.", true);
    return;
  }
  if (!scene && sn.data && sn.data.sahneler.length) {
    snStatus("Önce yukarıdan bir sahne seç; öneri her seferinde tek sahne içindir (1 çağrı).", true);
    return;
  }
  sn.busy = true;
  sn.suggest.disabled = true;
  snStatus("Taslak çekim listesi hazırlanıyor… (1 çağrı)");
  try {
    if (!(await snSave())) throw new Error("Önce kaydedilemedi; bir daha dene.");
    const data = await api("/api/senaryo/oner", { method: "POST", body: JSON.stringify({ sahne: scene }) });
    snShowSuggestions(data.cekimler, scene, data.oneren);
    snStatus(`${data.oneren} ${data.cekimler.length} çekim önerdi. Beğendiklerini listeye ekle.`);
  } catch (error) {
    snStatus(error.message, true);
  } finally {
    sn.busy = false;
    sn.suggest.disabled = false;
  }
});

function snShowSuggestions(items, scene, who) {
  const box = sn.suggestBox;
  box.replaceChildren();
  box.hidden = false;
  box.append(snEl("p", "eyebrow", `${who.toUpperCase()} ÖNERDİ · ${scene || "TÜM METİN"}`));
  const checks = [];
  for (const item of items) {
    const line = snEl("label", "sn-suggest-line");
    const check = snEl("input");
    check.type = "checkbox";
    check.checked = true;
    checks.push(check);
    const body = snEl("span");
    body.append(snEl("b", "", item.plan || "Plan"), document.createTextNode(` · ${item.aciklama}`));
    const extra = [item.mekan && `Mekân: ${item.mekan}`, item.gecis && `Geçiş: ${item.gecis}${item.gecis_notu ? " (" + item.gecis_notu + ")" : ""}`].filter(Boolean).join(" · ");
    if (extra) body.append(snEl("small", "", extra));
    line.append(check, body);
    box.append(line);
  }
  const actions = snEl("div", "approval-actions");
  const add = snEl("button", "update-now", "Seçilenleri listeye ekle");
  add.type = "button";
  const cancel = snEl("button", "ghost-button small", "Vazgeç");
  cancel.type = "button";
  add.addEventListener("click", () => {
    const chosen = items.filter((_, i) => checks[i].checked);
    const room = snLimits().cekim - sn.cekimler.length;
    if (chosen.length > room) {
      snStatus(`Listeye en fazla ${snLimits().cekim} çekim sığar; ${room} tane daha ekleyebilirsin.`, true);
      return;
    }
    let at = sn.cekimler.length;
    if (scene) {
      const last = sn.cekimler.map((c) => c.sahne).lastIndexOf(scene);
      if (last >= 0) at = last + 1;
    }
    sn.cekimler.splice(at, 0, ...chosen.map((item) => snNewShot({ ...item, sahne: scene })));
    box.hidden = true;
    snFillFilter();
    snRenderShots();
    snDirty(0);
    snStatus(`${chosen.length} çekim eklendi.`);
  });
  cancel.addEventListener("click", () => {
    box.hidden = true;
  });
  actions.append(add, cancel);
  box.append(actions);
}

// ---- Ağaç --------------------------------------------------------------------------------------
function snNoteArea(key, placeholder) {
  const area = snEl("textarea", "sn-note");
  area.rows = 2;
  area.maxLength = snLimits().not;
  area.placeholder = placeholder;
  area.value = sn.notlar[key] || "";
  area.addEventListener("input", () => {
    if (area.value.trim()) sn.notlar[key] = area.value;
    else delete sn.notlar[key];
    snDirty();
  });
  return area;
}

function snRenderTree() {
  const tree = sn.data.agac;
  sn.tree.replaceChildren();

  const root = snEl("div", "sn-root");
  root.append(snEl("strong", "", "🎬 Senaryo"), snEl("small", "", `${tree.sahneler.filter((s) => s.ad).length} sahne · ${sn.cekimler.length} çekim`));
  root.append(snNoteArea(SN_ROOT, "Senaryonun ana notu: fikir, ton, neyi anlatıyor…"));
  sn.tree.append(root);

  if (sn.data.konu_notlari) {
    const notes = snEl("details", "sn-konu-notlari");
    notes.append(snEl("summary", "", "Konu notları (Notlar kutusundan gelenler dahil)"), snEl("pre", "", sn.data.konu_notlari));
    sn.tree.append(notes);
  }

  const out = new Map();
  for (const t of tree.gecisler) out.set(t.kimden, t);
  const numberOf = new Map();
  sn.cekimler.forEach((c, i) => numberOf.set(c.id, i + 1));

  const list = snEl("ul", "sn-branches");
  tree.sahneler.forEach((scene, index) => {
    const item = snEl("li", "sn-branch");
    const box = snEl("details", "sn-scene-node");
    box.open = true;
    const summary = snEl("summary");
    summary.append(
      snEl("span", "sn-scene-no", scene.ad ? String(tree.sahneler.filter((s, i) => i <= index && s.ad).length) : "–"),
      snEl("span", "sn-scene-name", scene.ad || "Sahnesi seçilmemiş çekimler"),
      snEl("small", "", scene.cekimler.length ? `${scene.cekimler.length} çekim` : "çekim yok"),
    );
    if (scene.ad && !scene.metinde) summary.append(snEl("small", "sn-warn", "metinde yok"));
    box.append(summary);
    if (scene.ad) box.append(snNoteArea(scene.ad, "Bu sahnenin notu: ne anlatıyor, duygu, dikkat edilecekler…"));
    const shots = snEl("ul", "sn-leaves");
    for (const shot of scene.cekimler) {
      const leaf = snEl("li", "sn-leaf" + (shot.tamam ? " done" : ""));
      const line = snEl("div", "sn-leaf-line");
      line.append(snEl("b", "", `${shot.tamam ? "✓ " : ""}Çekim ${shot.no}`), document.createTextNode(`${shot.plan ? " · " + shot.plan : ""}${shot.aciklama ? " — " + shot.aciklama : ""}`));
      leaf.append(line);
      if (shot.notu) leaf.append(snEl("small", "sn-leaf-note", `Not: ${shot.notu}`));
      const move = out.get(shot.id);
      if (move) {
        const to = numberOf.get(move.kime);
        leaf.append(snEl("small", "sn-leaf-move" + (move.atlama ? " jump" : ""), `↓ ${move.tur || "Kesme"}${to ? ` → Çekim ${to}` : ""}${move.not ? ` (${move.not})` : ""}`));
      }
      shots.append(leaf);
    }
    box.append(shots);
    const open = snEl("button", "ghost-button small sn-open", "Çekim listesinde aç →");
    open.type = "button";
    open.addEventListener("click", () => snOpenScene(scene.ad || SN_NONE, true));
    box.append(open);
    item.append(box);
    list.append(item);
  });
  if (!tree.sahneler.length) {
    sn.tree.append(snEl("p", "field-hint", "Henüz sahne ya da çekim yok. Senaryo sekmesine metni yaz; sahneler burada dal dal görünür."));
  }
  sn.tree.append(list);

  if (tree.yetim.length) {
    const orphans = snEl("div", "sn-orphans");
    orphans.append(snEl("p", "eyebrow", "SAHNESİ KALMAYAN NOTLAR"), snEl("p", "field-hint", "Sahne başlığı değişince notu eşleşmez; silinmez. İstersen kopyalayıp doğru sahneye yapıştır, sonra sil."));
    for (const item of tree.yetim) {
      const row = snEl("div", "sn-orphan");
      row.append(snEl("b", "", item.ad), snEl("span", "", item.not));
      const remove = snMiniButton("Sil", "Bu notu sil", () => {
        delete sn.notlar[item.ad];
        row.remove();
        snDirty(0);
      });
      row.append(remove);
      orphans.append(row);
    }
    sn.tree.append(orphans);
  }
}

function snTrim(text, limit) {
  return text.length > limit ? text.slice(0, limit - 1).trimEnd() + "…" : text;
}

function snRenderFlow() {
  const scenes = sn.data.agac.sahneler.filter((s) => s.ad);
  sn.flow.replaceChildren();
  if (!scenes.length) {
    sn.flow.append(snEl("p", "field-hint", "Sahne olunca burada kutular ve geçiş okları çizilir."));
    return;
  }
  const nodeW = 210;
  const nodeH = 46;
  const gap = 56;
  const x0 = 140;
  const y0 = 22;
  const width = x0 + nodeW + 130;
  const height = y0 * 2 + scenes.length * nodeH + (scenes.length - 1) * gap;
  const svg = snSvg("svg", { viewBox: `0 0 ${width} ${height}`, width, height, class: "sn-flow-svg", role: "img", "aria-label": "Sahneler arası geçişler" });
  const defs = snSvg("defs", {}, svg);
  const marker = snSvg("marker", { id: "snOk", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, defs);
  snSvg("path", { d: "M0,0L10,5L0,10z", fill: "#8f9b92" }, marker);
  const pos = new Map();
  scenes.forEach((scene, index) => pos.set(scene.ad, { index, y: y0 + index * (nodeH + gap) }));

  const cx = x0 + nodeW / 2;
  const used = { right: 0, left: 0 };
  for (const arrow of sn.data.agac.oklar) {
    const a = pos.get(arrow.a);
    const b = pos.get(arrow.b);
    if (!a || !b) continue;
    const label = arrow.acik ? arrow.tur || "Kesme" : "";
    const cls = "sn-arrow" + (arrow.acik ? "" : " soft") + (arrow.atlama ? " jump" : "");
    if (b.index === a.index + 1) {
      const y1 = a.y + nodeH;
      snSvg("path", { d: `M ${cx} ${y1} L ${cx} ${b.y - 4}`, class: cls, "marker-end": "url(#snOk)" }, svg);
      if (label) snSvg("text", { x: cx + 8, y: (y1 + b.y) / 2 + 4, class: "sn-arrow-text" }, svg).textContent = snTrim(label, 22);
      continue;
    }
    const forward = b.index > a.index;
    const span = Math.abs(b.index - a.index);
    const lane = forward ? used.right++ : used.left++;
    const sx = forward ? x0 + nodeW : x0;
    const out = 52 + Math.min(span, 4) * 12 + (lane % 3) * 14;
    const bx = forward ? sx + out : sx - out;
    const ay = a.y + nodeH / 2;
    const by = b.y + nodeH / 2;
    const end = forward ? x0 + nodeW + 5 : x0 - 5;
    snSvg("path", { d: `M ${sx} ${ay} C ${bx} ${ay}, ${bx} ${by}, ${end} ${by}`, class: cls + " jump", "marker-end": "url(#snOk)" }, svg);
    if (label) {
      // Etiket eğrinin en dış noktasına, arkası boyalı küçük bir kutu olarak oturur (kesilmez, düğmeye binmez).
      const apex = (2 * sx + 6 * bx + (forward ? 5 : -5)) / 8;
      const text = snTrim(label, 13);
      const boxW = text.length * 6 + 12;
      const my = (ay + by) / 2;
      snSvg("rect", { x: apex - boxW / 2, y: my - 9, width: boxW, height: 18, rx: 9, class: "sn-arrow-pill" }, svg);
      snSvg("text", { x: apex, y: my + 4, class: "sn-arrow-text", "text-anchor": "middle" }, svg).textContent = text;
    }
  }

  for (const scene of scenes) {
    const p = pos.get(scene.ad);
    const group = snSvg("g", { class: "sn-flow-node", transform: `translate(${x0},${p.y})`, tabindex: 0, role: "button" }, svg);
    snSvg("rect", { width: nodeW, height: nodeH, rx: 10, class: "sn-flow-box" }, group);
    snSvg("text", { x: 12, y: 20, class: "sn-flow-name" }, group).textContent = `${p.index + 1}. ${snTrim(scene.ad, 24)}`;
    snSvg("text", { x: 12, y: 36, class: "sn-flow-sub" }, group).textContent = scene.cekimler.length ? `${scene.cekimler.length} çekim` : "çekim yok";
    snSvg("title", {}, group).textContent = scene.ad;
    group.addEventListener("click", () => snOpenScene(scene.ad, true));
    group.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        snOpenScene(scene.ad, true);
      }
    });
  }
  sn.flow.append(svg);
}

// ---- sekmeler ve açma/kapama -------------------------------------------------------------------
async function snShowTab(name) {
  if (sn.dirty) await snSave();
  if (typeof mkSave === "function") await mkSave(); // Mekân 3B (static/mekan.js)
  sn.tab = name;
  for (const button of sn.panel.querySelectorAll("[data-sn-tab]")) {
    const active = button.dataset.snTab === name;
    button.classList.toggle("active", active);
    button.setAttribute("aria-selected", String(active));
  }
  for (const pane of sn.panel.querySelectorAll("[data-sn-pane]")) pane.hidden = pane.dataset.snPane !== name;
  sn.summary.hidden = name === "film"; // sahne ve çekim sayısı Film sekmesinde gereksiz
  if (name === "film") {
    if (typeof filmAc === "function") await filmAc(); // static/film.js
    return;
  }
  if (!sn.data) return;
  if (name === "cekim") {
    snFillFilter();
    snRenderShots();
  } else if (name === "agac") {
    snRenderTree();
    snRenderFlow();
  } else if (name === "mekan") {
    if (typeof mkAc === "function") await mkAc(); // static/mekan.js
  } else {
    snRenderScenes();
  }
}

function snOpenScene(name, save = false) {
  if (save) void snSave();
  sn.filtre = name;
  void snShowTab("cekim");
}

for (const button of sn.panel.querySelectorAll("[data-sn-tab]")) {
  button.addEventListener("click", () => snShowTab(button.dataset.snTab));
}

async function openSenaryo(tab) {
  sn.backdrop.hidden = false;
  sn.panel.classList.add("open");
  sn.panel.setAttribute("aria-hidden", "false");
  snStatus("");
  sn.loaded = false;
  try {
    const data = await api("/api/senaryo");
    sn.cekimler = data.senaryo.cekimler;
    sn.notlar = data.senaryo.notlar;
    sn.text.value = data.senaryo.metin;
    sn.data = data;
    sn.filtre = SN_ALL;
    sn.dirty = false;
    sn.loaded = true;
    const empty = !data.senaryo.metin.trim();
    const hints = [];
    if (empty && data.kaynaklar.temiz) hints.push("Temiz metinden al");
    if (empty && data.kaynaklar.belge) hints.push(`Yüklü belgeden al (${data.kaynaklar.belge.ad})`);
    if (hints.length) snStatus(`Senaryo boş. Şunu kullanabilirsin: ${hints.join(" ya da ")}`);
    snApplyServer(data);
    await snShowTab(tab || sn.tab);
  } catch (error) {
    snStatus(error.message, true);
    if ((tab || sn.tab) === "film") await snShowTab("film"); // Film sekmesi kendi verisini ayrı okur
  }
}

async function closeSenaryo() {
  await snSave();
  if (typeof mkSave === "function") await mkSave();
  sn.panel.classList.remove("open");
  sn.panel.setAttribute("aria-hidden", "true");
  window.setTimeout(() => { sn.backdrop.hidden = true; }, 180);
}

sn.button.addEventListener("click", () => openSenaryo());
sn.close.addEventListener("click", closeSenaryo);
sn.backdrop.addEventListener("click", closeSenaryo);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && sn.panel.classList.contains("open")) closeSenaryo();
});
