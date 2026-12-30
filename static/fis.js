// 85 Dialab: Fişler (85 Home'un muhasebe parçası, 0.120.0). Fotoğrafı çekince kayıt HEMEN düşer; tutar, yer ve kategori sonra da yazılabilir.
// Kişisel ve Şirket harcaması ayrı sütundur (karışmasın), ay toplamı ve muhasebeciye CSV vardır. Hiçbir şey silinmez: "Arşive taşı" bayrak koyar, "Geri al" kaldırır.
// Veri yalnız bu Mac'tedir (GET/POST /api/fis, /api/fis/foto, /api/fis/csv); model çağrısı, internet ve dış hesap YOK.
// Katı CSP: satır içi stil ve betik yok, bütün metin textContent ile yazılır. Kullanıcının yazdığı metin (yer, not, tutar) çevrilmez (data-dil="yok").
// Telefonda "Fiş çek" doğrudan kamerayı açar (capture), Mac'te dosya seçtirir. Fotoğraf yüklenmeden önce tarayıcıda küçültülür (uzun kenar 1800 piksel).
(() => {
  "use strict";

  const panel = document.querySelector("#housePanel");
  const floor = document.querySelector("#houseKat-home");
  if (!panel || !floor || !document.querySelector("#fisKutu")) return;

  const ui = {
    take: document.querySelector("#fisCek"),
    file: document.querySelector("#fisDosya"),
    manual: document.querySelector("#fisElle"),
    error: document.querySelector("#fisHata"),
    form: document.querySelector("#fisForm"),
    formTitle: document.querySelector("#fisFormBaslik"),
    amount: document.querySelector("#fisTutar"),
    vat: document.querySelector("#fisKdv"),
    place: document.querySelector("#fisNerede"),
    category: document.querySelector("#fisKategori"),
    owner: document.querySelector("#fisKimin"),
    date: document.querySelector("#fisTarih"),
    note: document.querySelector("#fisNot"),
    save: document.querySelector("#fisKaydet"),
    cancel: document.querySelector("#fisVazgec"),
    prev: document.querySelector("#fisAyOnce"),
    next: document.querySelector("#fisAySonra"),
    month: document.querySelector("#fisAy"),
    summary: document.querySelector("#fisOzet"),
    list: document.querySelector("#fisListe"),
    csv: document.querySelector("#fisCsv"),
    csvAll: document.querySelector("#fisCsvHepsi"),
    archive: document.querySelector("#fisArsiv"),
    archiveTitle: document.querySelector("#fisArsivBaslik"),
    archiveList: document.querySelector("#fisArsivListe"),
  };
  const OWNER_KEY = "dialab.fis.kimin";
  const SHRINK_EDGE = 1800;
  const state = { month: thisMonth(), data: null, editing: "", busy: false, shown: false };

  const tag = () => (window.DIL && typeof window.DIL.tag === "function" ? window.DIL.tag() : undefined);

  function node(name, className, text) {
    const item = document.createElement(name);
    if (className) item.className = className;
    if (text !== undefined && text !== null) item.textContent = text;
    return item;
  }

  // Kullanıcının yazdığı ya da sayı olan metin: çeviri motoru dokunmasın.
  function plain(name, className, text) {
    const item = node(name, className, text);
    item.setAttribute("data-dil", "yok");
    return item;
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function thisMonth() {
    const now = new Date();
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
  }

  function today() {
    const now = new Date();
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  }

  function moveMonth(month, step) {
    const [year, mon] = month.split("-").map(Number);
    const moved = new Date(year, mon - 1 + step, 1);
    return `${moved.getFullYear()}-${pad(moved.getMonth() + 1)}`;
  }

  function monthName(month) {
    const [year, mon] = month.split("-").map(Number);
    return new Date(year, mon - 1, 1).toLocaleDateString(tag(), { month: "long", year: "numeric" });
  }

  function money(kurus) {
    return new Intl.NumberFormat(tag(), { style: "currency", currency: "TRY" }).format((kurus || 0) / 100);
  }

  // Forma yazılan sade biçim: virgüllü, binlik ayırıcısız ("120,50"); sunucu ayrıca her biçimi okur.
  function plainAmount(kurus) {
    return kurus ? `${Math.floor(kurus / 100)},${pad(kurus % 100)}` : "";
  }

  async function call(path, options) {
    const response = await fetch(path, options);
    let data = {};
    try {
      data = await response.json();
    } catch {
      data = {};
    }
    if (!response.ok) throw new Error(data.error || `İstek başarısız (${response.status}).`);
    return data;
  }

  const post = (body) => call("/api/fis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

  function showError(message) {
    ui.error.hidden = !message;
    ui.error.textContent = message || "";
  }

  function rememberedOwner() {
    try {
      return window.localStorage.getItem(OWNER_KEY) === "sirket" ? "sirket" : "kisisel";
    } catch {
      return "kisisel";
    }
  }

  function rememberOwner(owner) {
    try {
      window.localStorage.setItem(OWNER_KEY, owner);
    } catch {
      // saklanamazsa yalnız bu oturumda geçerli
    }
  }

  // ---- Yükleme ve çizim -------------------------------------------------------------------------------------------------
  async function load() {
    try {
      state.data = await call(`/api/fis?ay=${encodeURIComponent(state.month)}`);
      showError("");
      render();
    } catch (error) {
      showError(error.message);
    }
  }

  function categoryName(id) {
    const hit = ((state.data && state.data.kategoriler) || []).find((item) => item.id === id);
    return hit ? hit.ad : id;
  }

  function fillCategories() {
    const list = (state.data && state.data.kategoriler) || [];
    if (!list.length || ui.category.options.length === list.length) return;
    ui.category.replaceChildren(...list.map((item) => {
      const option = node("option", "", item.ad);
      option.value = item.id;
      return option;
    }));
    ui.category.value = "diger";
  }

  function ownerBadge(owner) {
    return node("span", `fis-rozet ${owner}`, owner === "sirket" ? "Şirket" : "Kişisel");
  }

  function photoCell(item) {
    const cell = node("div", "fis-foto");
    if (!item.foto) {
      cell.classList.add("yok");
      cell.append(node("span", "", "Fotoğraf yok"));
      return cell;
    }
    const link = node("a", "fis-foto-link");
    link.href = `/api/fis/foto?id=${encodeURIComponent(item.id)}`;
    link.target = "_blank";
    link.rel = "noopener";
    link.title = "Fotoğrafı aç";
    const image = document.createElement("img");
    image.loading = "lazy";
    image.alt = "";
    image.src = link.href;
    image.addEventListener("error", () => {
      image.remove();
      link.append(node("span", "fis-foto-yok", "Fotoğraf (önizleme yok)"));
    });
    link.append(image);
    cell.append(link);
    return cell;
  }

  function row(item, archived) {
    const box = node("div", `fis-satir${item.eksik ? " eksik" : ""}`);
    box.dataset.id = item.id;
    box.append(photoCell(item));
    const info = node("div", "fis-bilgi");
    const top = node("div", "fis-satir-ust");
    top.append(item.eksik ? node("strong", "fis-tutar eksik", "Tutar yok") : plain("strong", "fis-tutar", money(item.tutar_kurus)), ownerBadge(item.kimin));
    info.append(top);
    const where = item.nerede ? plain("span", "fis-yer", item.nerede) : node("span", "fis-yer bos", "Yer yazılmadı");
    const sub = node("div", "fis-satir-alt");
    sub.append(where, plain("span", "fis-tarih", item.tarih), node("span", "fis-kategori", categoryName(item.kategori)));
    info.append(sub);
    if (item.kdv_kurus) info.append(node("div", "fis-kdv", `KDV ${money(item.kdv_kurus)}`));
    if (item.not) info.append(plain("div", "fis-satir-not", item.not));
    box.append(info);
    const actions = node("div", "fis-islem");
    if (archived) {
      const back = node("button", "ghost-button small", "Geri al");
      back.type = "button";
      back.addEventListener("click", () => act("geri", item.id));
      actions.append(back);
    } else {
      const edit = node("button", "ghost-button small", "Düzelt");
      edit.type = "button";
      edit.addEventListener("click", () => openForm(item));
      const archive = node("button", "ghost-button small", "Arşive taşı");
      archive.type = "button";
      archive.addEventListener("click", () => act("arsivle", item.id));
      actions.append(edit, archive);
    }
    box.append(actions);
    return box;
  }

  function render() {
    const data = state.data;
    if (!data) return;
    fillCategories();
    ui.month.textContent = monthName(data.ay);
    ui.next.disabled = data.ay >= thisMonth();
    const sum = data.ozet;
    const totals = node("div", "fis-toplamlar");
    for (const [owner, label, value] of [["kisisel", "Kişisel", sum.kisisel_kurus], ["sirket", "Şirket", sum.sirket_kurus]]) {
      const box = node("div", `fis-toplam ${owner}`);
      box.append(node("span", "fis-toplam-ad", label), plain("strong", "fis-toplam-tutar", money(value)));
      if (owner === "sirket" && sum.sirket_kdv_kurus) box.append(node("span", "fis-toplam-kdv", `KDV ${money(sum.sirket_kdv_kurus)}`));
      totals.append(box);
    }
    const lines = node("div", "fis-ozet-satir");
    lines.append(node("span", "", `${sum.adet} fiş`));
    if (sum.eksik) lines.append(node("span", "fis-uyari", `${sum.eksik} fişin tutarı eksik`));
    ui.summary.replaceChildren(totals, lines);

    const parts = [];
    if (data.eksikler.length) {
      parts.push(node("h4", "fis-baslik", "Başka aylardan tutarı eksik fişler"), ...data.eksikler.map((item) => row(item, false)));
      parts.push(node("h4", "fis-baslik", "Bu ayın fişleri"));
    }
    parts.push(...(data.kayitlar.length ? data.kayitlar.map((item) => row(item, false)) : [node("p", "fis-bos", "Bu ayda fiş yok. Fotoğraf çekince burada görünür.")]));
    ui.list.replaceChildren(...parts);

    ui.archive.hidden = !sum.arsiv;
    ui.archiveTitle.textContent = `Arşiv (${sum.arsiv})`;
    ui.archiveList.replaceChildren(...data.arsivde.map((item) => row(item, true)));
  }

  // ---- Eylemler ---------------------------------------------------------------------------------------------------------
  async function act(islem, id) {
    try {
      await post({ islem, id });
      showError("");
      await load();
    } catch (error) {
      showError(error.message);
    }
  }

  function openForm(item) {
    state.editing = item ? item.id : "";
    ui.formTitle.textContent = item ? "Fişi düzelt" : "Yeni fiş";
    ui.amount.value = item ? plainAmount(item.tutar_kurus) : "";
    ui.vat.value = item ? plainAmount(item.kdv_kurus) : "";
    ui.place.value = item ? item.nerede : "";
    ui.category.value = item ? item.kategori : "diger";
    ui.owner.value = item ? item.kimin : rememberedOwner();
    ui.date.value = item ? item.tarih : today();
    ui.note.value = item ? item.not : "";
    ui.form.hidden = false;
    ui.amount.focus();
    ui.form.scrollIntoView({ block: "nearest" });
  }

  function closeForm() {
    ui.form.hidden = true;
    state.editing = "";
  }

  async function submitForm(event) {
    event.preventDefault();
    if (state.busy) return;
    const body = {
      islem: state.editing ? "guncelle" : "ekle",
      id: state.editing || undefined,
      tutar: ui.amount.value,
      kdv: ui.vat.value,
      nerede: ui.place.value,
      kategori: ui.category.value || "diger",
      kimin: ui.owner.value,
      tarih: ui.date.value,
      not: ui.note.value,
    };
    state.busy = true;
    ui.save.disabled = true;
    try {
      const saved = await post(body);
      rememberOwner(body.kimin);
      showError("");
      closeForm();
      state.month = saved.kayit.tarih.slice(0, 7) || state.month;
      await load();
    } catch (error) {
      showError(error.message);
    } finally {
      state.busy = false;
      ui.save.disabled = false;
    }
  }

  // Büyük telefon fotoğrafını küçültür (okunur kalır). Çözülemezse (HEIC, eski tarayıcı) olduğu gibi gider; sunucu HEIC'i de saklar.
  async function shrink(file) {
    try {
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, SHRINK_EDGE / Math.max(bitmap.width, bitmap.height));
      if (scale === 1 && file.type === "image/jpeg" && file.size < 1.5 * 1024 * 1024) {
        bitmap.close();
        return file;
      }
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
      return blob && blob.size < file.size ? blob : file;
    } catch {
      return file;
    }
  }

  // Fotoğraf seçilince: ÖNCE kayıt açılır (tutarsız), sonra fotoğraf eklenir, sonra tutarı yazman için form açılır.
  async function takePhoto(file) {
    if (!file || state.busy) return;
    state.busy = true;
    ui.take.disabled = true;
    showError("");
    let created = null;
    try {
      const body = await shrink(file);
      created = (await post({ islem: "ekle", kimin: rememberedOwner(), tarih: today() })).kayit;
      const response = await fetch(`/api/fis/foto?id=${encodeURIComponent(created.id)}`, {
        method: "POST",
        headers: { "Content-Type": "application/octet-stream" },
        body,
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || `İstek başarısız (${response.status}).`);
      created = data.kayit;
      state.month = created.tarih.slice(0, 7);
      await load();
      openForm(created);
    } catch (error) {
      showError(error.message);
      if (created) {
        state.month = created.tarih.slice(0, 7);
        await load();
      }
    } finally {
      state.busy = false;
      ui.take.disabled = false;
      ui.file.value = "";
    }
  }

  function download(owner) {
    const link = document.createElement("a");
    link.href = `/api/fis/csv?ay=${encodeURIComponent(state.month)}${owner ? `&kimin=${owner}` : ""}`;
    link.download = "";
    document.body.append(link);
    link.click();
    link.remove();
  }

  // ---- Bağlama ----------------------------------------------------------------------------------------------------------
  function visible() {
    return panel.getAttribute("aria-hidden") === "false" && !floor.hidden;
  }

  function check() {
    const now = visible();
    if (now && !state.shown) load();
    state.shown = now;
  }

  ui.take.addEventListener("click", () => ui.file.click());
  ui.file.addEventListener("change", () => takePhoto(ui.file.files && ui.file.files[0]));
  ui.manual.addEventListener("click", () => openForm(null));
  ui.cancel.addEventListener("click", closeForm);
  ui.form.addEventListener("submit", submitForm);
  ui.prev.addEventListener("click", () => {
    state.month = moveMonth(state.month, -1);
    load();
  });
  ui.next.addEventListener("click", () => {
    if (state.month >= thisMonth()) return;
    state.month = moveMonth(state.month, 1);
    load();
  });
  ui.csv.addEventListener("click", () => download("sirket"));
  ui.csvAll.addEventListener("click", () => download(""));
  window.addEventListener("dil", () => {
    if (state.data) render();
  });
  new MutationObserver(check).observe(panel, { attributes: true, attributeFilter: ["aria-hidden"] });
  new MutationObserver(check).observe(floor, { attributes: true, attributeFilter: ["hidden"] });
  check();
})();
