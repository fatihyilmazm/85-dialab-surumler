// 85 Dialab: Film Yapım ekranının "Film" sekmesi (panel static/senaryo.js'te, ilk sekme).
// Ne yapmak istiyorsun: kendi cümlenle yaz ve/veya dokun (birden çok seçilir, hiçbiri zorunlu değil). Seçilen her
// şey için hazır ekipli oda kurulur; var olan odalar filme bağlanır; hepsi buradan açılır ve bitti işaretlenir.
// Tür sorulmaz. Ekran kendiliğinden model çağırmaz; oda kurmak çağrı harcamaz (çağrı, odaya mesaj yazınca harcanır).
// "Senaryodan öner" yalnız düğmeyle tam 1 çağrı yapar ve önizleme gösterir: kullanıcı işaretleyip "Seçilenleri kur" diyene kadar
// hiçbir şey kurulmaz.
// Katı CSP: satır içi stil yok; bütün metinler textContent ile yazılır (kullanıcının yazısı ve oda adları çevrilmez).

const filmUi = {
  pane: document.querySelector('[data-sn-pane="film"]'),
  proje: document.querySelector("#filmProje"),
  projeAd: document.querySelector("#filmProjeAd"),
  projeAc: document.querySelector("#filmProjeAc"),
  projeler: document.querySelector("#filmProjeler"),
  projeListe: document.querySelector("#filmProjeListe"),
  ilk: document.querySelector("#filmIlk"),
  yonet: document.querySelector("#filmYonet"),
  is: document.querySelector("#filmIs"),
  secenekler: document.querySelector("#filmSecenekler"),
  basla: document.querySelector("#filmBasla"),
  not: document.querySelector("#filmNot"),
  senaryoGit: document.querySelector("#filmSenaryoGit"),
  isOzet: document.querySelector("#filmIsOzet"),
  simdi: document.querySelector("#filmSimdi"),
  simdiAd: document.querySelector("#filmSimdiAd"),
  simdiNot: document.querySelector("#filmSimdiNot"),
  simdiAc: document.querySelector("#filmSimdiAc"),
  odalar: document.querySelector("#filmOdalar"),
  ekleKutu: document.querySelector("#filmEkleKutu"),
  ekleSecenekler: document.querySelector("#filmEkleSecenekler"),
  ekleBasla: document.querySelector("#filmEkleBasla"),
  baglaKutu: document.querySelector("#filmBaglaKutu"),
  baglanabilir: document.querySelector("#filmBaglanabilir"),
  oner: [document.querySelector("#filmOnerIlk"), document.querySelector("#filmOnerYonet")],
  oneri: document.querySelector("#filmOneri"),
  oneriBaslik: document.querySelector("#filmOneriBaslik"),
  oneriNot: document.querySelector("#filmOneriNot"),
  oneriNasil: document.querySelector("#filmOneriNasil"),
  oneriOdalar: document.querySelector("#filmOneriOdalar"),
  oneriKur: document.querySelector("#filmOneriKur"),
  oneriVazgec: document.querySelector("#filmOneriVazgec"),
  oneriSayi: document.querySelector("#filmOneriSayi"),
  durum: document.querySelector("#filmDurum"),
  ekran: "", // şu an görünen ekran: proje, ilk, yonet ya da oneri (değişince panel en üste döner)
  data: null, // sunucudan gelen son yanıt
  konu: null, // verinin ait olduğu konu: konu değişince yazılan cümle ve işaretler sıfırlanır
  secili: new Set(), // ilk ekranda işaretlenenler
  eklenecek: new Set(), // "Yeni bir şey ekle" içinde işaretlenenler
  oneriVeri: null, // "Senaryodan öner" cevabı; doluyken önizleme görünür
  oneriOda: new Set(), // önizlemede işaretli odalar (sıra numarası)
  oneriUzman: new Set(), // işaretli araç uzmanları ("oda:kişi")
  oneriYol: new Set(), // model önerisi yapılamadığında işaretlenen hazır aşamalar
  mesgul: false,
};

function filmEl(tag, className = "", text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function filmDurum(text, isError = false) {
  filmUi.durum.classList.toggle("error", isError);
  filmUi.durum.textContent = text;
}

function filmMesgul(on) {
  filmUi.mesgul = on;
  filmUi.pane.classList.toggle("film-mesgul", on);
  filmUi.pane.setAttribute("aria-busy", String(on));
}

function filmDuzen(text, className, onClick) {
  const node = filmEl("button", className, text);
  node.type = "button";
  node.addEventListener("click", onClick);
  return node;
}

// ---- seçenekler: gerçek onay kutuları, klavye ile de seçilir ------------------------------------
function filmSecenekCiz(box, options, chosen, onChange = null) {
  box.replaceChildren();
  for (const option of options) {
    const label = filmEl("label", "film-chip");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.value = option.id;
    input.checked = chosen.has(option.id);
    label.classList.toggle("on", input.checked);
    input.addEventListener("change", () => {
      if (input.checked) chosen.add(option.id);
      else chosen.delete(option.id);
      label.classList.toggle("on", input.checked);
      if (onChange) onChange();
    });
    const text = filmEl("span", "film-chip-metin");
    text.append(
      filmEl("strong", "", option.ad),
      filmEl("small", "", option.ipucu),
      filmEl("small", "film-chip-cagri", `Mesaj başına ${option.cagri} çağrı`)
    );
    label.append(input, text);
    box.append(label);
  }
}

// ---- ilk ekran: tek soru ----------------------------------------------------------------------------
function filmIlkCiz(data) {
  filmUi.is.maxLength = data.is_max;
  if (!filmUi.is.value && data.is) filmUi.is.value = data.is;
  filmSecenekCiz(filmUi.secenekler, data.secenekler, filmUi.secili);
  filmUi.not.textContent = "Oda kurmak çağrı harcamaz; çağrı, odaya mesaj yazınca harcanır.";
}

// ---- Şef, Geliştirme odası, Santral: orada film kurulmaz; yeni proje aç ya da var olanda devam et ------------
function filmProjeCiz(data) {
  filmUi.projeler.hidden = !data.projeler.length;
  filmUi.projeListe.replaceChildren(
    ...data.projeler.map((project) => {
      const button = filmDuzen(project.ad, "ghost-button small", () => void filmProjeSec(project.konu));
      button.dataset.dil = "yok"; // proje adı kullanıcının; çevrilmez
      return button;
    })
  );
}

// ---- Senaryodan öner: önizleme (işaretle, sonra kur) ------------------------------------------------------
function filmOneriSayi() {
  const veri = filmUi.oneriVeri;
  if (!veri) return;
  if (veri.kaynak === "yol") {
    const n = filmUi.oneriYol.size;
    filmUi.oneriSayi.textContent = n ? `Seçilen: ${n} oda` : "Kurmak istediğine dokun.";
    filmUi.oneriKur.disabled = !n;
    return;
  }
  const rooms = filmUi.oneriOda.size;
  const experts = [...filmUi.oneriUzman].filter((key) => filmUi.oneriOda.has(Number(key.split(":")[0]))).length;
  filmUi.oneriSayi.textContent = !rooms ? "Kurmak istediğine dokun." : experts ? `Seçilen: ${rooms} oda, ${experts} uzman` : `Seçilen: ${rooms} oda`;
  filmUi.oneriKur.disabled = !rooms;
}

function filmOneriOdaCiz(room, index, plan) {
  const box = filmEl("div", "film-oneri-oda");
  const label = filmEl("label", "film-chip");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.checked = filmUi.oneriOda.has(index);
  label.classList.toggle("on", input.checked);
  const text = filmEl("span", "film-chip-metin");
  const name = filmEl("strong", "", room.ad);
  name.dataset.dil = "yok"; // modelin yazdığı ad; çevrilmez
  const aim = filmEl("small", "", room.amac);
  aim.dataset.dil = "yok";
  const team = filmEl("small", "");
  const names = filmEl("span", "", room.uyeler.filter((m) => !m.arac).map((m) => m.ad).join(", "));
  names.dataset.dil = "yok";
  team.append(filmEl("span", "", "Ekip:"), " ", names);
  text.append(name, aim, team);
  if (plan) text.append(filmEl("small", "film-chip-cagri", `Bu odaya yazınca en çok ${plan.en_cok} çağrı`));
  if (plan && plan.uyari) text.append(filmEl("small", "film-uyari", plan.uyari));
  label.append(input, text);
  box.append(label);
  const experts = [];
  room.uyeler.forEach((member, j) => {
    if (!member.arac) return;
    const key = `${index}:${j}`;
    const row = filmEl("label", "film-chip film-uzman");
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = filmUi.oneriUzman.has(key);
    check.disabled = !input.checked;
    row.classList.toggle("on", check.checked && input.checked);
    const info = filmEl("span", "film-chip-metin");
    const who = filmEl("strong", "", member.ad);
    who.dataset.dil = "yok";
    info.append(who, filmEl("small", "", `Aracı çalıştırmaz, ${member.arac} için çıktıyı hazırlar.`));
    row.append(check, info);
    check.addEventListener("change", () => {
      if (check.checked) filmUi.oneriUzman.add(key);
      else filmUi.oneriUzman.delete(key);
      row.classList.toggle("on", check.checked);
      filmOneriSayi();
    });
    experts.push({ row, check });
    box.append(row);
  });
  input.addEventListener("change", () => {
    if (input.checked) filmUi.oneriOda.add(index);
    else filmUi.oneriOda.delete(index);
    label.classList.toggle("on", input.checked);
    for (const { row, check } of experts) {
      check.disabled = !input.checked;
      row.classList.toggle("on", check.checked && input.checked);
    }
    filmOneriSayi();
  });
  return box;
}

function filmOneriCiz() {
  const veri = filmUi.oneriVeri;
  if (!veri) return;
  const yol = veri.kaynak === "yol";
  filmUi.oneriBaslik.textContent = yol ? "Hazır film aşamaları" : veri.kaynak_tur === "senaryo" ? "Senaryondan çıkan öneri" : "Yazdığından çıkan öneri";
  filmUi.oneriNot.textContent = yol ? veri.not : `Bu öneri 1 çağrı harcadı (${veri.oneren}). Seçip Kur'a basana kadar hiçbir şey kurulmaz.`;
  filmUi.oneriNasil.hidden = yol || !veri.nasil;
  filmUi.oneriNasil.textContent = yol ? "" : veri.nasil;
  filmUi.oneriNasil.dataset.dil = "yok";
  if (yol) filmSecenekCiz(filmUi.oneriOdalar, veri.asamalar, filmUi.oneriYol, filmOneriSayi);
  else filmUi.oneriOdalar.replaceChildren(...veri.ortam.odalar.map((room, i) => filmOneriOdaCiz(room, i, veri.onizleme[i])));
  filmOneriSayi();
}

// ---- ikinci ekran: odalar ve sohbetler ----------------------------------------------------------
function filmSatir(room, baglanabilir = false) {
  const item = filmEl("li", "film-oda");
  item.classList.toggle("tamam", !baglanabilir && room.tamam);
  item.classList.toggle("yok", !baglanabilir && !room.var);
  item.classList.toggle("simdi", !baglanabilir && room.simdi);
  const text = filmEl("span", "film-oda-metin");
  const name = filmEl("strong", "film-oda-ad", room.ad);
  name.dataset.dil = "yok"; // oda adı kullanıcının ya da kurulumun; çevrilmez
  text.append(name);
  if (!baglanabilir) {
    const note = !room.var ? "Arşivde" : room.tamam ? "Bitti ✓" : room.simdi ? "Şu an buradasın" : room.ipucu;
    if (note) text.append(filmEl("small", "", note));
  }
  const actions = filmEl("span", "film-oda-eylem");
  if (baglanabilir) {
    actions.append(filmDuzen("Bağla", "ghost-button small", () => filmGonder({ islem: "bagla", oda: room.oda }, "Odayı filme bağladım.")));
  } else {
    if (room.var) actions.append(filmDuzen("Aç", "ghost-button small", () => filmOdaAc(room.oda)));
    if (room.var) {
      const label = room.tamam ? "Tekrar aç" : "Bitti";
      actions.append(filmDuzen(label, "ghost-button small", () => filmGonder({ islem: "bitti", oda: room.oda, tamam: !room.tamam }, "")));
    }
    if (room.tur === "bagli") {
      actions.append(filmDuzen("Filmden çıkar", "ghost-button small", () => filmGonder({ islem: "cikar", oda: room.oda }, "Filmden çıkardım; oda yerinde duruyor.")));
    }
  }
  item.append(text, actions);
  return item;
}

function filmYonetCiz(data) {
  const text = filmUi.isOzet;
  text.replaceChildren();
  text.hidden = !data.is;
  if (data.is) {
    const mine = filmEl("span", "", data.is);
    mine.dataset.dil = "yok"; // kullanıcının kendi cümlesi
    text.append(filmEl("strong", "", "Senin işin:"), " ", mine);
  }

  const start = data.baslangic;
  filmUi.simdiAd.hidden = !start;
  filmUi.simdiAc.hidden = !start;
  filmUi.simdiAd.textContent = start ? start.ad : "";
  filmUi.simdiAd.dataset.dil = "yok";
  filmUi.simdiNot.textContent = start ? start.ipucu : "Hepsi bitti ya da arşivde. Aşağıdan yeni bir şey ekleyebilirsin.";

  filmUi.odalar.replaceChildren(...data.odalar.map((room) => filmSatir(room)));

  const open = data.secenekler.filter((option) => !option.oda);
  filmUi.ekleKutu.hidden = !open.length;
  for (const id of [...filmUi.eklenecek]) if (!open.some((option) => option.id === id)) filmUi.eklenecek.delete(id);
  filmSecenekCiz(filmUi.ekleSecenekler, open, filmUi.eklenecek);

  filmUi.baglaKutu.hidden = !data.baglanabilir.length;
  filmUi.baglanabilir.replaceChildren(...data.baglanabilir.map((room) => filmSatir({ oda: room.oda, ad: room.ad }, true)));
}

function filmCiz() {
  const data = filmUi.data;
  if (!data) return;
  if (filmUi.konu !== data.konu) {
    filmUi.konu = data.konu;
    filmUi.is.value = "";
    filmUi.secili.clear();
    filmUi.eklenecek.clear();
    filmUi.oneriVeri = null;
  }
  const screen = data.ozel ? "proje" : filmUi.oneriVeri ? "oneri" : data.kurulu ? "yonet" : "ilk";
  filmUi.proje.hidden = screen !== "proje";
  filmUi.ilk.hidden = screen !== "ilk";
  filmUi.yonet.hidden = screen !== "yonet";
  filmUi.oneri.hidden = screen !== "oneri";
  if (filmUi.ekran && filmUi.ekran !== screen) {
    const panel = filmUi.pane.closest(".settings-panel"); // uzun ilk ekrandan inen kullanıcı yönetim ekranını ortasında görmesin
    if (panel) panel.scrollTo({ top: 0 });
  }
  filmUi.ekran = screen;
  if (data.ozel) filmProjeCiz(data);
  else if (screen === "oneri") filmOneriCiz();
  else if (data.kurulu) filmYonetCiz(data);
  else filmIlkCiz(data);
}

// ---- sunucuya gidenler --------------------------------------------------------------------------------
async function filmGonder(body, iyi) {
  if (filmUi.mesgul) return; // çift basma
  filmMesgul(true);
  filmDurum("Yazılıyor…");
  try {
    const result = await api("/api/film", { method: "POST", body: JSON.stringify(body) });
    filmUi.data = result.film;
    if (body.islem === "oner_kur" || body.islem === "baslat") filmUi.oneriVeri = null; // kuruldu; önizleme kapanır
    if (result.kuruldu) {
      filmUi.secili.clear();
      filmUi.eklenecek.clear();
      window.dispatchEvent(new Event("dialab:yenile")); // kenar çubuğu yeni odaları göstersin
    }
    filmCiz();
    if (result.kuruldu) filmDurum(`${result.kuruldu} oda kuruldu.`);
    else filmDurum(body.islem === "baslat" ? "Yazdığın kaydedildi. İstersen şimdi bir şey seç." : iyi);
  } catch (error) {
    filmDurum(error.message, true);
  } finally {
    filmMesgul(false);
  }
}

async function filmOdaAc(room) {
  if (filmUi.mesgul) return;
  filmMesgul(true);
  try {
    await topicAction({ islem: "sec", konu: filmUi.data.konu, oda: room });
    await closeSenaryo();
  } finally {
    filmMesgul(false);
  }
}

filmUi.basla.addEventListener("click", () => {
  const text = filmUi.is.value.trim();
  const chosen = [...filmUi.secili];
  if (!text && !chosen.length) {
    filmDurum("Bir şey yaz ya da seç.", true);
    filmUi.is.focus();
    return;
  }
  void filmGonder({ islem: "baslat", is: text, asamalar: chosen }, "");
});

// Yeni proje aç (ya da var olana geç), sonra Film ekranı o projede yeniden açılır. Model çağırmaz.
async function filmProjeGit(eylem, iyi) {
  if (filmUi.mesgul) return;
  filmMesgul(true);
  filmDurum("Açılıyor…");
  try {
    await eylem();
    await loadAll();
    filmUi.data = await api("/api/film");
    filmCiz();
    filmDurum(iyi);
  } catch (error) {
    filmDurum(error.message, true);
  } finally {
    filmMesgul(false);
  }
}

// Proje yolu karşılaması ("Önce işin türünü seç") yeni ya da boş konuda kendiliğinden açılır; Film Yapım tür sormaz, açılmasın.
function filmKarsilamaGec(topic, room) {
  yolSeen.add(topic);
  if (room) kadroSeen.add(`${topic}/${room}`);
}

function filmProjeSec(topic) {
  return filmProjeGit(
    async () => {
      filmKarsilamaGec(topic);
      await api("/api/konular", { method: "POST", body: JSON.stringify({ islem: "sec", konu: topic }) });
    },
    "Projeyi açtım. Şimdi ne yapmak istediğini yaz."
  );
}

filmUi.projeAc.addEventListener("click", () => {
  const name = filmUi.projeAd.value.trim();
  if (!name) {
    filmDurum("Filmin adını yaz.", true);
    filmUi.projeAd.focus();
    return;
  }
  void filmProjeGit(async () => {
    const result = await api("/api/konular", { method: "POST", body: JSON.stringify({ islem: "konu_yeni", ad: name }) });
    if (result.aktif) filmKarsilamaGec(result.aktif.konu, result.aktif.oda);
    filmUi.projeAd.value = "";
  }, "Film projesi açıldı. Şimdi ne yapmak istediğini yaz.");
});

filmUi.projeAd.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    filmUi.projeAc.click();
  }
});

// "Senaryodan öner": YALNIZ bu düğmeyle, tam 1 çağrı. Önizleme gelir; kullanıcı işaretleyip Kur diyene kadar hiçbir şey kurulmaz.
async function filmOner() {
  if (filmUi.mesgul) return;
  filmMesgul(true);
  filmDurum("Şef senaryona bakıyor… (1 çağrı)");
  try {
    const veri = await api("/api/film", { method: "POST", body: JSON.stringify({ islem: "oner", is: filmUi.is.value.trim() }) });
    filmUi.oneriVeri = veri;
    filmUi.oneriYol = new Set();
    filmUi.oneriOda = new Set(veri.ortam ? veri.ortam.odalar.map((_, i) => i) : []);
    filmUi.oneriUzman = new Set();
    if (veri.ortam) veri.ortam.odalar.forEach((room, i) => room.uyeler.forEach((m, j) => m.arac && filmUi.oneriUzman.add(`${i}:${j}`)));
    filmCiz();
    filmDurum("");
  } catch (error) {
    filmDurum(error.message, true);
  } finally {
    filmMesgul(false);
  }
}

for (const button of filmUi.oner) button.addEventListener("click", () => void filmOner());

filmUi.oneriVazgec.addEventListener("click", () => {
  filmUi.oneriVeri = null;
  filmDurum("");
  filmCiz();
});

filmUi.oneriKur.addEventListener("click", () => {
  const veri = filmUi.oneriVeri;
  if (!veri) return;
  if (veri.kaynak === "yol") {
    const chosen = [...filmUi.oneriYol];
    if (!chosen.length) {
      filmDurum("Kurmak istediğine dokun.", true);
      return;
    }
    void filmGonder({ islem: "baslat", asamalar: chosen }, "");
    return;
  }
  const odalar = [];
  veri.ortam.odalar.forEach((room, i) => {
    if (!filmUi.oneriOda.has(i)) return;
    odalar.push({ ...room, uyeler: room.uyeler.filter((m, j) => !m.arac || filmUi.oneriUzman.has(`${i}:${j}`)) });
  });
  if (!odalar.length) {
    filmDurum("Kurmak istediğine dokun.", true);
    return;
  }
  void filmGonder({ islem: "oner_kur", ortam: { ...veri.ortam, odalar } }, "");
});

filmUi.ekleBasla.addEventListener("click", () => {
  const chosen = [...filmUi.eklenecek];
  if (!chosen.length) {
    filmDurum("Eklemek istediğine dokun.", true);
    return;
  }
  void filmGonder({ islem: "baslat", asamalar: chosen }, "");
});

filmUi.simdiAc.addEventListener("click", () => {
  if (filmUi.data && filmUi.data.baslangic) void filmOdaAc(filmUi.data.baslangic.oda);
});

filmUi.senaryoGit.addEventListener("click", async () => {
  await snShowTab("metin");
  document.querySelector("#snText").focus();
});

// Panel "Film" sekmesini açarken çağrılır (static/senaryo.js snShowTab).
async function filmAc() {
  filmDurum("");
  try {
    filmUi.data = await api("/api/film");
    filmCiz();
  } catch (error) {
    filmDurum(error.message, true);
  }
}
