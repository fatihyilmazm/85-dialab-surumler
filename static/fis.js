// 85 Dialab: Fişler (85 Home'un muhasebe parçası, 0.120.0). Fotoğrafı çekince kayıt HEMEN düşer; tutar, yer ve kategori sonra da yazılabilir.
// Kişisel ve Şirket harcaması ayrı sütundur (karışmasın), ay toplamı ve muhasebeciye CSV vardır. Hiçbir şey silinmez: "Arşive taşı" bayrak koyar, "Geri al" kaldırır.
// Veri yalnız bu Mac'tedir (GET/POST /api/fis, /api/fis/foto, /api/fis/csv); model çağrısı, internet ve dış hesap YOK.
// Katı CSP: satır içi stil ve betik yok, bütün metin textContent ile yazılır. Kullanıcının yazdığı metin (yer, not, tutar) çevrilmez (data-dil="yok").
// Telefonda "Fiş çek" doğrudan kamerayı açar (capture), Mac'te dosya seçtirir. Fotoğraf yüklenmeden önce tarayıcıda küçültülür (uzun kenar 1800 piksel).
// 0.135.0: "Dosya yükle" HER tür dosyayı alır (fatura PDF'i, ekstre...), sürükle-bırak da olur; her dosya kendi kaydını açar ve dosyalar birer birer gider.
// "Klasör seç" önce "N dosya bulundu, M tanesi alınacak" der, Al'a basınca yükler. "Gelen klasörü": Mac'teki fisler/gelen klasörüne atılan dosyalar
// düğmeye basınca alınır (kendiliğinden taranmaz). Diske yalnız sunucu yazar; dosya adı yalnız ekranda görünür, hiçbir dosya modele gitmez.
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
    box: document.querySelector("#fisKutu"),
    upload: document.querySelector("#fisYukle"),
    uploadFile: document.querySelector("#fisYukleDosya"),
    folder: document.querySelector("#fisKlasor"),
    folderFile: document.querySelector("#fisKlasorDosya"),
    status: document.querySelector("#fisYukleDurum"),
    statusTitle: document.querySelector("#fisYukleBaslik"),
    statusList: document.querySelector("#fisYukleListe"),
    statusGo: document.querySelector("#fisYukleAl"),
    statusCancel: document.querySelector("#fisYukleVazgec"),
    statusDone: document.querySelector("#fisYukleTamam"),
    inbox: document.querySelector("#fisGelen"),
    inboxPath: document.querySelector("#fisGelenYol"),
    inboxCount: document.querySelector("#fisGelenSay"),
    inboxOpen: document.querySelector("#fisGelenAc"),
    inboxTake: document.querySelector("#fisGelenAl"),
  };
  const OWNER_KEY = "dialab.fis.kimin";
  const SHRINK_EDGE = 1800;
  const MB = 1024 * 1024;
  const SCAN_MAX = 2000; // sürüklenen klasörde en çok bu kadar dosyaya bakılır (dev ağaçta takılmasın)
  const KIND_NAMES = { pdf: "PDF", tablo: "Tablo", word: "Word", metin: "Metin", diger: "Diğer" };
  const state = {
    month: thisMonth(), data: null, editing: "", busy: false, shown: false, pending: [], inbox: null,
    limits: { dosya_mb: 25, toplu_dosya: 200, toplu_mb: 500 },
  };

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
      if (state.data.sinirlar) state.limits = state.data.sinirlar;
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

  function sizeText(bytes) {
    if (!bytes) return "";
    return bytes >= MB ? `${(bytes / MB).toLocaleString(tag(), { maximumFractionDigits: 1 })} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  function fileCell(item) {
    const cell = node("div", "fis-foto fis-dosya-kutu");
    cell.append(node("span", "", KIND_NAMES[item.ek_tur] || KIND_NAMES.diger));
    if (item.boyut) cell.append(plain("span", "boyut", sizeText(item.boyut)));
    return cell;
  }

  function photoCell(item) {
    if (item.ek && !item.foto) return fileCell(item);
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

  function downloadButton(id) {
    const button = node("button", "ghost-button small", "İndir");
    button.type = "button";
    button.addEventListener("click", () => {
      const link = document.createElement("a");
      link.href = `/api/fis/dosya?id=${encodeURIComponent(id)}`;
      link.download = "";
      document.body.append(link);
      link.click();
      link.remove();
    });
    return button;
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
    if (item.dosya_ad) info.append(plain("div", "fis-satir-not", item.dosya_ad));
    if (item.not) info.append(plain("div", "fis-satir-not", item.not));
    box.append(info);
    const actions = node("div", "fis-islem");
    if (archived) {
      const back = node("button", "ghost-button small", "Geri al");
      back.type = "button";
      back.addEventListener("click", () => act("geri", item.id));
      actions.append(back);
      if (item.ek) actions.append(downloadButton(item.id));
    } else {
      const edit = node("button", "ghost-button small", "Düzelt");
      edit.type = "button";
      edit.addEventListener("click", () => openForm(item));
      const archive = node("button", "ghost-button small", "Arşive taşı");
      archive.type = "button";
      archive.addEventListener("click", () => act("arsivle", item.id));
      actions.append(edit, archive);
      if (item.ek) actions.append(downloadButton(item.id));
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

  // ---- Dosya yükleme, klasör seçme, Gelen klasörü -----------------------------------------------------------------------
  function setBusy(on) {
    state.busy = on;
    for (const button of [ui.take, ui.upload, ui.folder, ui.inboxTake, ui.inboxOpen]) button.disabled = on;
  }

  function statusButtons(go, cancel, done) {
    ui.statusGo.hidden = !go;
    ui.statusCancel.hidden = !cancel;
    ui.statusDone.hidden = !done;
  }

  function addLine(name, kind, message) {
    const line = node("div", `fis-yukle-satir ${kind}`);
    line.append(plain("span", "ad", name), node("span", "son", message));
    ui.statusList.append(line);
    return line;
  }

  function addNote(text) {
    ui.statusList.append(node("div", "fis-yukle-satir", text));
  }

  function clearStatus() {
    state.pending = [];
    ui.status.hidden = true;
    ui.statusList.replaceChildren();
    statusButtons(false, false, false);
  }

  function capFiles(items) {
    const take = [];
    let total = 0;
    for (const item of items) {
      if (take.length >= state.limits.toplu_dosya || total + item.file.size > state.limits.toplu_mb * MB) break;
      take.push(item);
      total += item.file.size;
    }
    return { take, rest: items.length - take.length };
  }

  async function uploadOne(file) {
    if (file.size === 0) throw new Error("Dosya boş geldi.");
    if (file.size > state.limits.dosya_mb * MB) throw new Error(`Dosya çok büyük. En çok ${state.limits.dosya_mb} MB.`);
    const response = await fetch(`/api/fis/yukle?ad=${encodeURIComponent(file.name)}&kimin=${rememberedOwner()}`, {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream" },
      body: file,
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(data.error || `İstek başarısız (${response.status}).`);
      error.status = response.status;
      throw error;
    }
    return data.kayit;
  }

  // Dosyalar sırayla, birer birer gider; biri hata verse öbürleri alınır. Her dosya kendi kaydını açar.
  async function sendFiles(items, rest) {
    if (state.busy || !items.length) return;
    setBusy(true);
    showError("");
    ui.status.hidden = false;
    ui.statusList.replaceChildren();
    statusButtons(false, false, false);
    let taken = 0;
    let same = 0;
    let failed = 0;
    let index = 0;
    try {
      for (const item of items) {
        index += 1;
        ui.statusTitle.textContent = `Yükleniyor: ${index} / ${items.length}`;
        try {
          await uploadOne(item.file);
          taken += 1;
          addLine(item.file.name, "ok", "Alındı");
        } catch (error) {
          if (error.status === 409) {
            same += 1;
            addLine(item.file.name, "var", error.message);
          } else {
            failed += 1;
            addLine(item.file.name, "hata", error.message);
          }
        }
      }
      if (rest) addNote(`${rest} dosya sonraya kaldı: tek seferde en çok ${state.limits.toplu_dosya} dosya alınır. Yine seç.`);
      ui.statusTitle.textContent = `${taken} alındı, ${same} zaten vardı, ${failed} alınamadı.`;
      state.month = thisMonth();
      await load();
    } finally {
      setBusy(false);
      statusButtons(false, false, true);
      ui.uploadFile.value = "";
      ui.folderFile.value = "";
    }
  }

  function startFiles(list) {
    const items = Array.from(list || []).map((file) => ({ file, path: file.name }));
    const { take, rest } = capFiles(items);
    sendFiles(take, rest);
  }

  // Klasör: önce önizleme ("N dosya bulundu, M tanesi alınacak"), Al'a basınca yüklenir. Gizli dosya ve gizli klasörler atlanır.
  function askFolder(items) {
    if (state.busy) return;
    const usable = items.filter((item) => !item.path.split("/").some((part) => part.startsWith(".")));
    const hidden = items.length - usable.length;
    const { take, rest } = capFiles(usable);
    ui.status.hidden = false;
    ui.statusList.replaceChildren();
    ui.statusTitle.textContent = `${items.length} dosya bulundu, ${take.length} tanesi alınacak.`;
    if (hidden) addNote(`${hidden} gizli dosya atlanacak.`);
    if (rest) addNote(`${rest} dosya bu sefer alınmayacak: tek seferde en çok ${state.limits.toplu_dosya} dosya ve ${state.limits.toplu_mb} MB alınır. Sonra yine klasör seç.`);
    state.pending = take;
    state.pendingRest = rest;
    statusButtons(take.length > 0, true, false);
  }

  function startFolder(list) {
    askFolder(Array.from(list || []).map((file) => ({ file, path: file.webkitRelativePath || file.name })));
  }

  // Sürüklenen klasörü gez (webkitGetAsEntry); bırakma olayı bitmeden girdileri almak gerekir.
  function walkEntry(entry, out) {
    return new Promise((resolve) => {
      if (out.length >= SCAN_MAX) return resolve();
      if (entry.isFile) {
        entry.file((file) => {
          out.push({ file, path: (entry.fullPath || file.name).replace(/^\//, "") });
          resolve();
        }, () => resolve());
        return undefined;
      }
      if (!entry.isDirectory) return resolve();
      const reader = entry.createReader();
      const readBatch = () => reader.readEntries(async (batch) => {
        if (!batch.length) return resolve();
        for (const child of batch) await walkEntry(child, out);
        return readBatch();
      }, () => resolve());
      readBatch();
      return undefined;
    });
  }

  async function handleDrop(transfer) {
    const entries = Array.from(transfer.items || []).map((item) => (item.webkitGetAsEntry ? item.webkitGetAsEntry() : null)).filter(Boolean);
    const plainFiles = Array.from(transfer.files || []);
    if (entries.some((entry) => entry.isDirectory)) {
      const out = [];
      for (const entry of entries) await walkEntry(entry, out);
      askFolder(out);
    } else {
      startFiles(plainFiles);
    }
  }

  function hasFiles(event) {
    return Array.from((event.dataTransfer && event.dataTransfer.types) || []).includes("Files");
  }

  function renderInbox() {
    const data = state.inbox;
    if (!data) return;
    ui.inboxPath.textContent = data.yol || "";
    const waiting = data.dosya || 0;
    ui.inboxCount.textContent = waiting ? `${waiting} dosya bekliyor.` : "Klasör boş.";
    ui.inboxTake.disabled = state.busy || !waiting;
  }

  async function postInbox(body) {
    return call("/api/fis/gelen", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  }

  async function prepareInbox() {
    try {
      state.inbox = await postInbox({ islem: "hazirla" });
      showError("");
      renderInbox();
    } catch (error) {
      showError(error.message);
    }
  }

  async function takeInbox() {
    if (state.busy) return;
    setBusy(true);
    showError("");
    try {
      const result = await postInbox({ islem: "al", kimin: rememberedOwner() });
      ui.status.hidden = false;
      ui.statusList.replaceChildren();
      for (const item of result.sonuc) {
        addLine(item.ad, item.durum === "alindi" ? "ok" : item.durum === "zaten" ? "var" : "hata", item.durum === "alindi" ? "Alındı" : item.mesaj);
      }
      if (result.kalan) addNote(`${result.kalan} dosya sonraya kaldı: tek seferde en çok ${state.limits.toplu_dosya} dosya alınır. Yine bas.`);
      if (result.gizli) addNote(`${result.gizli} gizli dosya atlandı.`);
      if (result.atlanan) addNote(`${result.atlanan} klasör ya da kısayol atlandı.`);
      ui.statusTitle.textContent = `${result.alinan} alındı, ${result.zaten} zaten vardı, ${result.hata} alınamadı.`;
      statusButtons(false, false, true);
      state.month = thisMonth();
      await load();
      state.inbox = await call("/api/fis/gelen");
    } catch (error) {
      showError(error.message);
    } finally {
      setBusy(false);
      renderInbox();
    }
  }

  async function openInbox() {
    try {
      const result = await postInbox({ islem: "ac" });
      state.inbox = result;
      renderInbox();
      if (!result.acildi && result.mesaj) showError(result.mesaj);
      else showError("");
    } catch (error) {
      showError(error.message);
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
  ui.upload.addEventListener("click", () => ui.uploadFile.click());
  ui.uploadFile.addEventListener("change", () => startFiles(ui.uploadFile.files));
  ui.folder.addEventListener("click", () => ui.folderFile.click());
  ui.folderFile.addEventListener("change", () => startFolder(ui.folderFile.files));
  ui.statusGo.addEventListener("click", () => {
    const items = state.pending;
    const rest = state.pendingRest || 0;
    state.pending = [];
    sendFiles(items, rest);
  });
  ui.statusCancel.addEventListener("click", clearStatus);
  ui.statusDone.addEventListener("click", clearStatus);
  ui.inbox.addEventListener("toggle", () => {
    if (ui.inbox.open) prepareInbox();
  });
  ui.inboxTake.addEventListener("click", takeInbox);
  ui.inboxOpen.addEventListener("click", openInbox);
  ui.box.addEventListener("dragover", (event) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    ui.box.classList.add("fis-surukle");
  });
  ui.box.addEventListener("dragleave", (event) => {
    if (!ui.box.contains(event.relatedTarget)) ui.box.classList.remove("fis-surukle");
  });
  ui.box.addEventListener("drop", (event) => {
    if (!hasFiles(event)) return;
    event.preventDefault();
    ui.box.classList.remove("fis-surukle");
    handleDrop(event.dataTransfer);
  });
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
