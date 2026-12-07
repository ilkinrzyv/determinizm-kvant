// Bələdçi: answers a question with the dissertation's own text, offline. On first use it loads bilik.json (built by
// build_site.py: every paragraph, list item and table row with its section; Əlavə C's research questions; step 8's
// claims; the glossary) and ranks paragraphs by BM25 over Azerbaijani-folded word prefixes. Nothing is generated:
// every line shown is the owner's text, a section title or a glossary entry, and each result links to its paragraph.
//   fold, words, makeIndex, search, snippet: pure (no DOM), tested in build/test/bilik.test.mjs
//   open(button): the panel; app.js imports this module on the first click on «Axtar» or the "/" key

const STOP = new Set(("ve ile bu bir da de ki ya yaxud yoxsa ne nece niye nedir mi mu olan olur olar ucun kimi ise amma " +
  "lakin hem her o onun ona onu edir edirmi deyil var yox hansi haqqinda gore daha en cox the of and is").split(" "));

export const fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/ə/g, "e").replace(/ı/g, "i");
export const words = (s) => fold(s).match(/[\p{L}\p{N}]+/gu) || [];
// a query word matches every form that starts like it: "ölçmə" → olcm… (ölçmənin, ölçməyə); short words match exactly
const key = (w) => (w.length <= 4 ? w : w.slice(0, w.length <= 6 ? w.length - 1 : w.length - 2));
const hits = (w, k) => (k.length < 3 ? w === k : w.startsWith(k));

export function makeIndex(data) {
  const docs = [], post = new Map(); // word → [doc, tf, doc, tf, …]
  const add = (sec, id, text, weight) => {
    const ws = words(text).filter((w) => w.length > 1 && !STOP.has(w));
    const tf = new Map();
    for (const w of ws) tf.set(w, (tf.get(w) || 0) + 1);
    const d = docs.length;
    docs.push({ sec, id, text, len: ws.length || 1, weight });
    for (const [w, c] of tf) { if (!post.has(w)) post.set(w, []); post.get(w).push(d, c); }
  };
  data.secs.forEach((s, i) => add(i, s[1], s[3], 2)); // section titles weigh double
  for (const [sec, id, text] of data.blocks) add(sec, id, text, 1);
  return { data, docs, post, vocab: [...post.keys()], avg: docs.reduce((a, d) => a + d.len, 0) / docs.length };
}

export function search(ix, query, limit = 8) {
  const keys = [...new Set(words(query).filter((w) => w.length > 1 && !STOP.has(w)))].map(key);
  const nums = [...query.matchAll(/(?<![\d.])((?:[1-8]|C)\.\d{1,2})(?![\d.])/gi)].map((m) => m[1].toUpperCase());
  const res = { keys, sections: [], terms: [] };
  const score = new Map(), cover = new Map(), N = ix.docs.length;
  for (const k of keys) {
    const tf = new Map();
    for (const w of ix.vocab) {
      if (!hits(w, k)) continue;
      const p = ix.post.get(w);
      for (let i = 0; i < p.length; i += 2) tf.set(p[i], (tf.get(p[i]) || 0) + p[i + 1]);
    }
    const idf = Math.log(1 + (N - tf.size + 0.5) / (tf.size + 0.5));
    for (const [d, f] of tf) {
      const doc = ix.docs[d];
      score.set(d, (score.get(d) || 0) + doc.weight * idf * (f * 2.2) / (f + 1.2 * (0.25 + 0.75 * doc.len / ix.avg)));
      cover.set(d, (cover.get(d) || 0) + 1);
    }
  }
  const secs = new Map(); // section → its matching docs, best first
  for (const [d, s] of score) {
    const doc = ix.docs[d], all = (cover.get(d) / keys.length) ** 2; // paragraphs with every word come first
    if (!secs.has(doc.sec)) secs.set(doc.sec, []);
    secs.get(doc.sec).push({ doc, s: s * all });
  }
  for (const n of nums) { // "5.3", "C.2": that section first
    const i = ix.data.secs.findIndex((s) => s[2] === n);
    if (i >= 0) secs.set(i, [{ doc: ix.docs[i], s: Infinity }, ...(secs.get(i) || [])]);
  }
  res.sections = [...secs].map(([i, list]) => {
    list.sort((a, b) => b.s - a.s);
    const text = list.find((x) => x.doc.weight === 1);
    return { sec: ix.data.secs[i], score: list[0].s + 0.3 * (list[1]?.s || 0), doc: text?.doc || list[0].doc, count: list.length };
  }).sort((a, b) => b.score - a.score).slice(0, limit);
  if (keys.length) { // glossary: the query names a term (all its words), in Azerbaijani or English
    const named = (t) => { const ws = words(t).filter((w) => !STOP.has(w)); return ws.length > 0 && ws.every((w) => keys.some((k) => hits(w, k))); };
    res.terms = ix.data.t.filter((t) => named(t[0]) || named(t[1])).sort((a, b) => words(b[0]).length - words(a[0]).length).slice(0, 2);
  }
  return res;
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// HTML: about `size` characters around the first match, matched words in <mark>
export function snippet(text, keys, size = 230) {
  const re = /[\p{L}\p{N}]+/gu, marks = [];
  for (let m; (m = re.exec(text));) if (keys.some((k) => hits(fold(m[0]), k))) marks.push([m.index, m.index + m[0].length]);
  let a = 0, b = text.length;
  if (b > size) {
    a = Math.max(0, Math.min((marks[0]?.[0] ?? 0) - 70, b - size));
    b = Math.min(text.length, a + size);
    if (a > 0) { const sp = text.indexOf(" ", a); if (sp > 0 && sp < a + 25) a = sp + 1; }
    if (b < text.length) { const sp = text.lastIndexOf(" ", b); if (sp > b - 25) b = sp; }
  }
  let out = a > 0 ? "… " : "", pos = a;
  for (const [s, e] of marks) {
    if (e <= pos || s >= b) continue;
    out += esc(text.slice(pos, s)) + "<mark>" + esc(text.slice(s, Math.min(e, b))) + "</mark>";
    pos = Math.min(e, b);
  }
  return out + esc(text.slice(pos, b)) + (b < text.length ? " …" : "");
}

/* ---------------------------------------------------------------- the panel */
let ix = null, panel, input, out, status, opener, timer;
function el(tag, attrs, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
  e.append(...kids.flat().filter((k) => k != null && k !== false));
  return e;
}
const rich = (cls, htmlText) => { const s = el("span", { class: cls }); s.innerHTML = htmlText; return s; };

function hit(r, keys) {
  const [pi, , num, title, tools] = r.sec, [slug, kicker] = ix.data.pages[pi];
  return el("a", { class: "hit", href: `${slug}.html${r.doc.id ? "#" + r.doc.id : ""}` },
    el("span", { class: "where" }, num ? el("span", { class: "n" }, num) : null, kicker + (tools ? " · alət var" : "")),
    el("span", { class: "t" }, title),
    r.doc.weight === 1 ? rich("s", snippet(r.doc.text, keys)) : null);
}
const term = (t) => el("a", { class: "hit term", href: t[3] },
  el("span", { class: "where" }, "Termin · Əlavə A"), el("span", { class: "t" }, t[0], " · ", el("i", {}, t[1])), el("span", { class: "s" }, t[2]));
const list = (items) => el("ul", {}, items.map(([text, href]) => el("li", {}, el("a", { href }, text))));

function render() {
  if (!ix) return;
  const q = input.value.trim();
  try { sessionStorage.setItem("dikv-q", q); } catch { /* private mode */ }
  if (!q) {
    status.textContent = "";
    out.replaceChildren(
      el("p", { class: "lead" }, "Sual yazın və ya aşağıdan birini seçin. Bələdçi cavabı dissertasiyanın öz mətnindən tapır və o yerə aparır."),
      el("h3", {}, "Tədqiqat sualları"), list(ix.data.q),
      el("h3", {}, "İddialar, etirazlar və cavablar (8-ci addım)"), list(ix.data.c));
    return;
  }
  const r = search(ix, q);
  status.textContent = r.sections.length ? `${r.sections.length} yer tapıldı` : "Mətndə uyğun yer tapılmadı. Başqa sözlə yoxlayın: «Bell», «ölçmə», «3.7».";
  out.replaceChildren(...r.terms.map(term), ...r.sections.map((x) => hit(x, r.keys)));
}

function close(refocus = true) {
  if (!panel || panel.hidden) return;
  panel.hidden = true;
  document.querySelectorAll("#bilik-btn").forEach((b) => b.setAttribute("aria-expanded", "false"));
  if (refocus) opener?.focus({ preventScroll: true });
}

function make() {
  input = el("input", { type: "search", placeholder: "Sual və ya söz: Bell teoremi, ölçmə, 3.7", "aria-label": "Dissertasiyada axtar", autocomplete: "off", enterkeyhint: "search", spellcheck: "false" });
  status = el("p", { class: "bilik-status", role: "status" });
  out = el("div", { class: "bilik-out" });
  const x = el("button", { type: "button" }, "Bağla ×");
  panel = el("div", { id: "bilik", class: "bilik", role: "dialog", "aria-label": "Bələdçi: dissertasiyada axtarış" },
    el("div", { class: "bilik-head" }, el("span", { class: "k" }, el("b", {}, "Bələdçi"), " yalnız dissertasiyanın mətni"), x), input, status, out);
  document.body.append(panel);
  x.addEventListener("click", () => close());
  input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(render, 120); });
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") out.querySelector("a")?.click(); });
  out.addEventListener("click", (e) => { if (e.target.closest("a")) close(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && !e.target.closest("#bilik-btn,[data-bilik]")) close(false);
  });
  try { input.value = sessionStorage.getItem("dikv-q") || ""; } catch { /* private mode */ }
}

export async function open(btn) {
  opener = btn || document.activeElement;
  if (!panel) make();
  panel.hidden = false;
  document.querySelectorAll("#bilik-btn").forEach((b) => b.setAttribute("aria-expanded", "true"));
  input.focus();
  input.select();
  if (!ix) {
    status.textContent = "Mətn yüklənir…";
    try { ix = makeIndex(await (await fetch("bilik.json")).json()); } catch { status.textContent = "Bələdçi yüklənmədi: səhifəni yeniləyin."; return; }
  }
  render();
}
