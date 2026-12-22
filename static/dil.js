// Dil: arayüz metinlerini seçilen dile çevirir. Türkçe varsayılandır ve Türkçede hiçbir şey değişmez.
// Kodun içindeki metinler Türkçe kalır; çeviri çalışma anında sözlükten (dil_en.js) yapılır.
// Sözlükte olmayan metin olduğu gibi (Türkçe) görünür. Yeni bir arayüz metni eklediysen sözlüğe de ekle.
//
// Sözlük biçimi: window.DIL_EN = { s: { "Türkçe metin": "English" }, k: { "{0} çağrı": "{0} calls" }, h: { "<b>Türkçe</b> metin": "<b>English</b> text" } }
// s: tam eşleşen metinler. k: içinde değişken olan kalıplar ({0}, {1} ya da {ad}).
// h: index.html'de data-dil="html" ile işaretli, içinde <b>, <code> gibi biçim etiketi olan paragraflar (içerik bütün olarak çevrilir).
(() => {
  "use strict";

  const KEY = "dil";
  const TAGS = { tr: "tr-TR", en: "en-US" };
  const TABLES = { en: () => (typeof window !== "undefined" && window.DIL_EN) || null };
  const BODY_MIN = 40; // sohbet gövdesinde yalnız bu uzunluktaki hazır iletiler çevrilir (kısa metni kullanıcı yazmış olabilir)
  const BODY_PATTERN_MIN = 60; // aynı kural değişkenli kalıplar için (sabit kısmın uzunluğu)
  const CACHE_MAX = 4000;
  const HOLE = /\{(\w+)\}/g;
  const HAS_LETTERS = /[A-Za-zÇĞİÖŞÜçğıöşü]{2}/;

  let lang = "tr";
  try {
    const saved = window.localStorage.getItem(KEY);
    if (saved && TAGS[saved]) lang = saved;
  } catch {
    /* tarayıcı saklamaya izin vermiyor */
  }

  const built = {};

  function escapeRe(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function build(code) {
    if (built[code]) return built[code];
    const table = TABLES[code] && TABLES[code]();
    const exact = new Map(Object.entries((table && table.s) || {}));
    const templates = new Map(Object.entries((table && table.k) || {}));
    const markup = new Map(Object.entries((table && table.h) || {}));
    const patterns = [];
    for (const [key, value] of templates) {
      const names = [];
      let source = "";
      let last = 0;
      key.replace(HOLE, (hole, name, offset) => {
        source += `${escapeRe(key.slice(last, offset))}(.*?)`; // isteğe bağlı parçalar boş kalabilir ("... tur).{2}")
        names.push(name);
        last = offset + hole.length;
        return hole;
      });
      source += escapeRe(key.slice(last));
      patterns.push({ re: new RegExp(`^${source}$`, "s"), names, value, fixed: key.replace(HOLE, "").length });
    }
    patterns.sort((a, b) => b.fixed - a.fixed || a.names.length - b.names.length); // en çok sabit metni olan, eşitse en az boşluklu kalıp önce
    built[code] = { exact, templates, markup, patterns, cache: new Map() };
    return built[code];
  }

  function fill(template, values) {
    return template.replace(HOLE, (hole, name) => (Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : hole));
  }

  // Sözlükte tam karşılığı olmayan birleşik metinler için: "Boşta 3", "güçlü", "Seç:", "A. B.", "A · B", "Ad1, Ad2", "Ad: sonuç".
  function fallback(table, core, depth) {
    if (depth > 2) return null;
    const capital = core.charAt(0).toLocaleUpperCase("tr") + core.slice(1);
    if (capital !== core) {
      const hit = lookup(table, capital, false, depth + 1);
      if (hit !== null) return hit.charAt(0).toLowerCase() + hit.slice(1); // küçük harfle başlayan metin: büyüğünü bulup küçült
    }
    const ending = /^(.+?)([:…!?]+)$/.exec(core);
    if (ending) {
      const hit = lookup(table, ending[1], false, depth + 1);
      if (hit !== null) return hit + ending[2];
    }
    const sentences = core.split(/(?<=[.!?…])\s+/);
    if (sentences.length > 1 && sentences.length <= 12) {
      // Kalıp birkaç cümleye yayılabilir: soldan başlayıp en uzun eşleşen cümle öbeğini çevir
      const parts = [];
      let changed = false;
      let at = 0;
      while (at < sentences.length) {
        let hit = null;
        let end = at + 1;
        for (let to = sentences.length; to > at; to--) {
          const group = sentences.slice(at, to).join(" ");
          if (group === core) continue;
          hit = to - at > 1 ? match(table, group, depth + 1, false, false) : lookup(table, group, false, depth + 1);
          if (hit !== null) {
            end = to;
            break;
          }
        }
        parts.push(hit === null ? sentences[at] : hit);
        if (hit !== null) changed = true;
        at = end;
      }
      if (changed) return parts.join(" ");
    }
    for (const sep of [" · ", ", ", ": ", " ya da "]) {
      if (!core.includes(sep)) continue;
      const lead = sep.trim();
      let changed = false;
      const parts = core.split(sep).map((part) => {
        let hit = lookup(table, part, false, depth + 1);
        if (hit === null) {
          // kalıp "· parça" ya da ", parça" diye ayraçla başlıyor olabilir
          const led = lookup(table, `${lead} ${part}`, false, depth + 1);
          if (led !== null) hit = led.startsWith(lead) ? led.slice(lead.length).trimStart() : led;
        }
        if (hit === null) return part;
        changed = true;
        return hit;
      });
      if (changed) return parts.join(sep);
    }
    const counted = /^(.+?) (\d+)$/.exec(core);
    if (counted) {
      const hit = lookup(table, counted[1], false, depth + 1);
      if (hit !== null) return `${hit} ${counted[2]}`;
    }
    return null;
  }

  const SENTENCE_GAP = /[.!?…]\s+\S/;

  // Tam karşılık ya da kalıp; yedek yol (cümle bölme vb.) yok. loose değilse bir boşluk birkaç cümleyi yutan kalıp geçmez.
  function match(table, core, depth, body, loose) {
    const direct = table.exact.get(core);
    if (direct !== undefined) return body && core.length < BODY_MIN ? null : direct;
    if (!HAS_LETTERS.test(core)) return null;
    for (const pattern of table.patterns) {
      if (body && pattern.fixed < BODY_PATTERN_MIN) break; // sohbet gövdesinde yalnız uzun hazır iletiler (kalıplar uzundan kısaya sıralı)
      const hit = pattern.re.exec(core);
      if (!hit) continue;
      if (!loose && hit.slice(1).some((part) => SENTENCE_GAP.test(part.trim()))) continue;
      const values = {};
      pattern.names.forEach((name, index) => {
        const part = hit[index + 1];
        const inner = depth > 2 ? null : lookup(table, part.trim(), false, depth + 1);
        const space = /^(\s*)[\s\S]*?(\s*)$/.exec(part);
        values[name] = inner === null ? part : space[1] + inner + space[2]; // yakalanan parça da çevrilebiliyorsa çevrilir (boşlukları korunur)
      });
      return fill(pattern.value, values);
    }
    return null;
  }

  function lookup(table, core, body, depth = 0) {
    if (!body && table.cache.has(core)) return table.cache.get(core);
    let result = match(table, core, depth, body, body);
    if (body) return result;
    if (result === null) result = fallback(table, core, depth);
    if (result === null) result = match(table, core, depth, false, true); // son çare: boşluğu birkaç cümleye yayılan kalıp
    if (table.cache.size >= CACHE_MAX) table.cache.clear();
    table.cache.set(core, result);
    return result;
  }

  // Bir metni seçilen dile çevirir; bulamazsa metni olduğu gibi döner. body: sohbet gövdesi kuralı.
  function cevir(text, body) {
    if (lang === "tr" || typeof text !== "string") return text;
    const parts = /^(\s*)([\s\S]*?)(\s*)$/.exec(text);
    const core = parts[2].replace(/\s+/g, " ");
    if (!core) return text;
    const out = lookup(build(lang), core, Boolean(body));
    return out === null ? text : parts[1] + out + parts[3];
  }

  // Kodun ürettiği ve ekranda görünmeyen metinler (onay kutusu, panoya kopyalanan istem) için.
  // Anahtar Türkçe metindir; {0}, {1} yer tutucularına değerler verilir. Türkçede yalnız yer tutucular dolar.
  function t(key, ...vals) {
    const values = {};
    vals.forEach((value, index) => {
      values[index] = value;
    });
    let text = key;
    if (lang !== "tr") {
      const table = build(lang);
      const core = key.replace(/\s+/g, " ").trim();
      const found = table.exact.has(core) ? table.exact.get(core) : table.templates.get(core);
      if (found !== undefined) text = found;
    }
    return fill(text, values);
  }

  const api = {
    kod: () => lang,
    tag: () => TAGS[lang],
    kisa: () => lang,
    cevir,
    t,
    ayarla(code) {
      if (!TAGS[code]) return lang;
      lang = code;
      try {
        window.localStorage.setItem(KEY, code);
      } catch {
        /* geç */
      }
      if (typeof document !== "undefined") {
        uygula();
        window.dispatchEvent(new Event("dil")); // ses ve tarih biçimleri yeni dile geçsin
      }
      return lang;
    },
  };
  window.DIL = api;

  // ---- Sayfa: metin ve öznitelik çevirisi (yalnız Türkçe dışında çalışır) ----
  if (typeof document === "undefined" || !document.documentElement) return;

  const ATTRS = ["title", "placeholder", "aria-label", "alt"];
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEXTAREA"]);
  const htmlRecs = new WeakMap(); // data-dil="html" öğesi -> { tr: ilk alt düğümler, en: yazılan işaretleme }
  const textRecs = new WeakMap(); // metin düğümü -> { tr, en }
  const attrRecs = new WeakMap(); // öğe -> { öznitelik: { tr, en } }

  function modeOf(node, attribute) {
    for (let el = node.nodeType === 1 ? node : node.parentElement; el; el = el.parentElement) {
      if (!attribute && SKIP_TAGS.has(el.tagName)) return "skip";
      const mark = el.getAttribute && el.getAttribute("data-dil");
      if (mark === "yok" || (!attribute && mark === "html")) return "skip"; // "html" paragrafı bütün olarak çevrilir, parçaları ayrıca çevrilmez
      if (el.classList && el.classList.contains("message-text")) return "body";
    }
    return "full";
  }

  function doText(node) {
    const value = node.nodeValue;
    const rec = textRecs.get(node);
    if (rec && value === rec.en) return; // kendi yazdığımız metin
    const mode = modeOf(node);
    if (mode === "skip") {
      textRecs.delete(node);
      return;
    }
    const en = cevir(value, mode === "body");
    if (en !== value) {
      textRecs.set(node, { tr: value, en });
      node.nodeValue = en;
    } else {
      textRecs.delete(node);
    }
  }

  function doAttr(el, name) {
    const value = el.getAttribute(name);
    if (value === null) return;
    const recs = attrRecs.get(el) || {};
    if (recs[name] && value === recs[name].en) return;
    if (modeOf(el, true) === "skip") {
      delete recs[name];
      return;
    }
    const en = cevir(value, false);
    if (en !== value) {
      recs[name] = { tr: value, en };
      attrRecs.set(el, recs);
      el.setAttribute(name, en);
    } else {
      delete recs[name];
    }
  }

  // data-dil="html" paragrafları: içindeki <b>, <code> gibi biçim etiketleri korunarak bütün olarak çevrilir.
  // Sayfaya HTML metni yazılmaz; yalnız izinli etiketler createElement ile kurulur, metin düğüm olarak eklenir.
  const MARKUP_TAGS = new Set(["b", "strong", "i", "em", "code", "kbd", "small"]);

  function markupOf(el) {
    let out = "";
    for (const node of el.childNodes) {
      if (node.nodeType === 3) {
        out += node.nodeValue.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      } else if (node.nodeType === 1 && MARKUP_TAGS.has(node.localName) && !node.attributes.length) {
        const inner = markupOf(node);
        if (inner === null) return null;
        out += `<${node.localName}>${inner}</${node.localName}>`;
      } else {
        return null; // tanımadığımız öğe (bağlantı, görsel vb.): bu paragraf çevrilmez
      }
    }
    return out;
  }

  function plain(text) {
    return text.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  }

  function nodesOf(markup) {
    const root = document.createDocumentFragment();
    const stack = [root];
    let last = 0;
    for (const hit of markup.matchAll(/<(\/?)([a-z]+)>/g)) {
      if (!MARKUP_TAGS.has(hit[2])) continue;
      if (hit.index > last) stack[stack.length - 1].append(plain(markup.slice(last, hit.index)));
      last = hit.index + hit[0].length;
      if (hit[1]) {
        if (stack.length > 1) stack.pop();
      } else {
        const el = document.createElement(hit[2]);
        stack[stack.length - 1].append(el);
        stack.push(el);
      }
    }
    if (last < markup.length) stack[stack.length - 1].append(plain(markup.slice(last)));
    return root;
  }

  function doHtml(el) {
    const rec = htmlRecs.get(el);
    const value = markupOf(el);
    if (value === null || (rec && value === rec.en)) return;
    const en = build(lang).markup.get(value.replace(/\s+/g, " ").trim());
    if (en !== undefined) {
      htmlRecs.set(el, { tr: [...el.childNodes], en });
      el.replaceChildren(nodesOf(en));
    }
  }

  function walk(root) {
    if (root.nodeType === 3) {
      doText(root);
      return;
    }
    if (root.nodeType !== 1) return;
    if (root.matches('[data-dil="html"]')) doHtml(root);
    for (const el of root.querySelectorAll('[data-dil="html"]')) doHtml(el);
    const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    for (let node = texts.nextNode(); node; node = texts.nextNode()) nodes.push(node);
    for (const node of nodes) doText(node);
    const els = [root, ...root.querySelectorAll("[title],[placeholder],[aria-label],[alt]")];
    for (const el of els) for (const name of ATTRS) if (el.hasAttribute(name)) doAttr(el, name);
  }

  function undo(root) {
    for (const el of [root, ...root.querySelectorAll('[data-dil="html"]')]) {
      const rec = htmlRecs.get(el);
      if (rec && markupOf(el) === rec.en) el.replaceChildren(...rec.tr);
      htmlRecs.delete(el);
    }
    const texts = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = texts.nextNode(); node; node = texts.nextNode()) {
      const rec = textRecs.get(node);
      if (rec && node.nodeValue === rec.en) node.nodeValue = rec.tr;
      textRecs.delete(node);
    }
    for (const el of root.querySelectorAll("[title],[placeholder],[aria-label],[alt]")) {
      const recs = attrRecs.get(el);
      if (!recs) continue;
      for (const [name, rec] of Object.entries(recs)) if (el.getAttribute(name) === rec.en) el.setAttribute(name, rec.tr);
      attrRecs.delete(el);
    }
  }

  const observer = new MutationObserver((records) => {
    observer.disconnect(); // kendi yazdıklarımız yeniden tetiklemesin
    try {
      for (const record of records) {
        if (record.type === "characterData") doText(record.target);
        else if (record.type === "attributes") doAttr(record.target, record.attributeName);
        else record.addedNodes.forEach(walk);
      }
    } finally {
      watch();
    }
  });

  function watch() {
    observer.observe(document.documentElement, {
      subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS,
    });
  }

  function uygula() {
    observer.disconnect();
    document.documentElement.lang = lang;
    if (lang === "tr") {
      undo(document.documentElement);
      return;
    }
    walk(document.documentElement);
    watch();
  }

  if (lang !== "tr") uygula();
})();
