// Reading site behaviour: theme, table of contents, guide (search), progress, resume, tools (lazy), offline updates.
const doc = document.documentElement;
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } },
};

/* ---- theme ---- */
const themeBtn = document.getElementById("theme-btn");
const isDark = () => (doc.dataset.theme ? doc.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
const syncTheme = () => { themeBtn.textContent = isDark() ? "Gündüz" : "Gecə"; };
themeBtn.addEventListener("click", () => {
  doc.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("dikv-theme", doc.dataset.theme); } catch { /* ignore */ }
  syncTheme();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", syncTheme);
syncTheme();

/* ---- table of contents drawer ---- */
const toc = document.getElementById("toc"), tocBtn = document.getElementById("toc-btn");
const setToc = (open) => {
  toc.hidden = !open; tocBtn.setAttribute("aria-expanded", String(open));
  const cur = open && toc.querySelector('[aria-current="page"]');
  if (cur) toc.scrollTop = cur.closest(".ch").offsetTop - 40;
};
tocBtn.addEventListener("click", () => setToc(toc.hidden));
toc.addEventListener("click", (e) => { if (e.target.closest("a")) setToc(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && !toc.hidden) setToc(false); });
document.addEventListener("click", (e) => { if (!toc.hidden && !toc.contains(e.target) && e.target !== tocBtn) setToc(false); });

/* ---- notes: a tap on a term or a citation never moves the page. Wide screens: the margin note lights up;
   narrow ones (notes hidden): the note opens in a sheet at the bottom of the screen («×», Escape, a tap elsewhere) ---- */
const wideNotes = matchMedia("(min-width: 1101px)");
let sheet = null, sheetFrom = null;
const closeSheet = (refocus) => {
  if (!sheet || sheet.hidden) return;
  sheet.hidden = true;
  if (refocus) sheetFrom?.focus({ preventScroll: true });
};
function openSheet(note, from) {
  if (!sheet) {
    sheet = document.createElement("div");
    sheet.className = "note-sheet";
    sheet.setAttribute("role", "dialog");
    sheet.tabIndex = -1;
    document.body.append(sheet);
  }
  const x = document.createElement("button");
  x.type = "button"; x.className = "x"; x.textContent = "Bağla ×";
  x.addEventListener("click", () => closeSheet(true));
  sheet.replaceChildren(x, ...[...note.childNodes].map((n) => n.cloneNode(true)));
  sheet.classList.toggle("ref", note.classList.contains("ref"));
  sheet.setAttribute("aria-label", note.classList.contains("ref") ? "Mənbə" : "Termin");
  sheet.hidden = false;
  sheet.scrollTop = 0;
  sheetFrom = from;
  sheet.focus({ preventScroll: true });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a.term[href^="#n-"], a.cite[href^="#n-"]');
  const note = a && document.getElementById(a.hash.slice(1));
  if (!note) {
    if (sheet && !sheet.hidden && !sheet.contains(e.target)) closeSheet(false);
    return;
  }
  e.preventDefault();
  if (!wideNotes.matches) return openSheet(note, a);
  note.classList.remove("lit");
  void note.offsetWidth; // restart the highlight
  note.classList.add("lit");
  const r = note.getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) note.scrollIntoView({ block: "nearest", behavior: "smooth" });
});
addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(true); });
wideNotes.addEventListener("change", () => closeSheet(false));

/* ---- Bələdçi (search in the text, build/bilik.js): loaded on first use; «Axtar», the cover's button or "/" ---- */
let guide = null;
const openGuide = (btn) => { setToc(false); (guide ||= import("./bilik.js")).then((m) => m.open(btn)); };
document.querySelectorAll("#bilik-btn,[data-bilik]").forEach((b) => b.addEventListener("click", () => openGuide(b)));
addEventListener("keydown", (e) => {
  if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || doc.classList.contains("sim-fs")) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable) return;
  e.preventDefault();
  openGuide(document.getElementById("bilik-btn"));
});

/* ---- reading progress + resume ---- */
const page = document.body.dataset.page;
const bar = document.querySelector(".progress i");
let saveT = 0;
function onScroll() {
  const max = doc.scrollHeight - innerHeight;
  const f = max > 0 ? Math.min(1, scrollY / max) : 0;
  if (bar) bar.style.transform = `scaleX(${f})`;
  if (page !== "index") {
    clearTimeout(saveT);
    saveT = setTimeout(() => store.set("dikv-last", { page, title: document.querySelector("h1")?.textContent, y: Math.round(scrollY), f }), 400);
  }
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
if (page === "index") {
  const last = store.get("dikv-last"), a = document.getElementById("resume");
  if (last && a && last.page) {
    a.hidden = false;
    a.href = `${last.page}.html#y${last.y}`;
    a.textContent = `Davam et: ${last.title} (${Math.round(last.f * 100)}%)`;
  }
} else if (/^#y\d+$/.test(location.hash)) {
  const y = +location.hash.slice(2);
  history.replaceState(null, "", location.pathname);
  addEventListener("load", () => scrollTo(0, y), { once: true });
}

/* ---- tools: mount when near the viewport ---- */
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    io.unobserve(e.target);
    const el = e.target, name = el.dataset.sim;
    let opts = {};
    try { opts = JSON.parse(el.dataset.opts || "{}"); } catch { /* ignore */ }
    import(`./sims/${name}.js`)
      .then((m) => m.default(el, opts))
      .catch((err) => { el.textContent = `Alət yüklənmədi: ${name}`; console.error(err); });
  }
}, { rootMargin: "600px 0px" });
document.querySelectorAll("figure.sim-slot").forEach((el) => io.observe(el));
/* ---- «Düsturu izah et»: the explanation opens in its own panel (right on wide screens, a bottom sheet on phones), the
   formula repeated on top, so it never runs into the dissertation's text («Bağla ×», Escape, a click elsewhere).
   Without JS the <details> opens in place. ---- */
let izah = null, izahFrom = null;
function closeIzah(back) {
  if (!izah || izah.hidden) return;
  izah.hidden = true;
  izahFrom?.setAttribute("aria-expanded", "false");
  if (back) izahFrom?.focus({ preventScroll: true });
}
function openIzah(sum) {
  const box = sum.parentElement;
  if (!izah) {
    izah = document.createElement("aside");
    izah.className = "izah-panel";
    izah.setAttribute("role", "dialog");
    izah.setAttribute("aria-label", "Düsturu izah et");
    izah.tabIndex = -1;
    document.body.append(izah);
  }
  closeIzah(false);
  let h = box, sec = "";
  while ((h = h.previousElementSibling)) if (/^H[23]$/.test(h.tagName)) { sec = h.querySelector(".n")?.textContent.trim() || ""; break; }
  const head = document.createElement("div");
  head.className = "izah-h";
  const title = document.createElement("b");
  title.textContent = "Düsturu izah et";
  const x = document.createElement("button");
  x.type = "button"; x.className = "x"; x.textContent = "Bağla ×";
  x.addEventListener("click", () => closeIzah(true));
  head.append(title);
  if (sec) { const s = document.createElement("span"); s.className = "sec"; s.textContent = sec; head.append(s); }
  const q = sum.querySelector(".izah-q");
  if (q) head.append(q.cloneNode(true));
  head.append(x);
  const eq = box.previousElementSibling?.classList.contains("eq") ? [box.previousElementSibling.cloneNode(true)] : [];
  izah.replaceChildren(head, ...eq, box.querySelector(".izah-b").cloneNode(true));
  izah.hidden = false;
  izah.scrollTop = 0;
  izahFrom = sum;
  sum.setAttribute("aria-expanded", "true");
  izah.focus({ preventScroll: true });
}
document.querySelectorAll("details.izah > summary").forEach((s) => { s.setAttribute("aria-haspopup", "dialog"); s.setAttribute("aria-expanded", "false"); });
document.addEventListener("click", (e) => {
  const sum = e.target.closest("details.izah > summary");
  if (sum) {
    e.preventDefault();
    return izahFrom === sum && izah && !izah.hidden ? closeIzah(true) : openIzah(sum);
  }
  if (izah && !izah.hidden && (!izah.contains(e.target) || e.target.closest("[data-open-sim]"))) closeIzah(false);
});
addEventListener("keydown", (e) => { if (e.key === "Escape") closeIzah(true); });

// «Aləti aç» in a formula's explanation: bring the tool in (it mounts), then open it
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-open-sim]");
  const slot = a && document.querySelector(`figure.sim-slot[data-sim="${a.dataset.openSim}"]`);
  if (!slot) return;
  e.preventDefault();
  slot.scrollIntoView({ block: "center" });
  const t0 = Date.now();
  const tryOpen = () => { const b = slot.querySelector(".fs-btn"); if (b) b.click(); else if (Date.now() - t0 < 5000) setTimeout(tryOpen, 80); };
  tryOpen();
});

/* ---- offline: service worker + update notice ---- */
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("sw.js").then((reg) => {
    const offer = (w) => {
      if (!navigator.serviceWorker.controller) return; // first install: nothing to replace
      const n = document.createElement("div");
      n.className = "update";
      n.innerHTML = '<span>Yeni versiya hazırdır.</span><button type="button">Yenilə</button>';
      n.querySelector("button").onclick = () => { w.postMessage("skip-waiting"); };
      document.body.append(n);
    };
    if (reg.waiting) offer(reg.waiting);
    reg.addEventListener("updatefound", () => {
      const w = reg.installing;
      w?.addEventListener("statechange", () => { if (w.state === "installed") offer(w); });
    });
  }).catch(() => { /* offline support is optional */ });
  // reload only when an update replaces a worker, not when the first one takes control (clients.claim)
  const hadController = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadController && !reloaded) { reloaded = true; location.reload(); } });
}
