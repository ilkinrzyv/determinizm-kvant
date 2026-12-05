// Figure chrome shared by every tool. A tool starts as a closed card: tag, title, «Aləti aç», the question it
// answers. Opening it (the button or a click on the card) fills the window and keeps Tab inside it; «Bağla ×», Escape
// or Back closes it.
//   head  tag, title, the open / close button
//   main  body (the visual), controls, readouts
//   side  guide (question + steps), legend, result, caption: beside main on wide screens, under it on narrow ones
// Guide = what the reader needs to use a tool without the text beside it:
//   question  one sentence: the question this tool answers (what it explains)
//   steps     2–4 actions, "«Button» basın: what happens" («…» renders as a control name)
//   legend    [[tone, text], …] what each mark means; tone l = Laplas line, b = Born dot, L / B = filled
//             area, i = grey line
//   result    what to notice and what it shows for the text's claim
import { h } from "./core.js";

const rich = (s) => String(s).split(/«([^»]+)»/).map((p, i) => (i % 2 ? h("span", { class: "ctl" }, p) : p));
const NARROW = "(max-width: 640px)"; // sims/sim.css uses the same width
const FOCUSABLE = "a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex='-1'])";

export function frame(el, { title, tag, question, steps = [], legend = [], result, caption, wide = true }) {
  el.classList.add("sim", "shut");
  if (wide) el.classList.add("wide");
  const narrow = matchMedia(NARROW);
  const body = h("div", { class: "sim-body" });
  const controls = h("div", { class: "controls" });
  const readout = h("div", { class: "readout" });
  const cap = h("figcaption", {}, caption || "");
  const how = steps.length ? h("details", { class: "how", open: !narrow.matches },
    h("summary", {}, "Necə işlədilir", h("i", {}, steps.length + " addım")),
    h("ol", {}, steps.map((s) => h("li", {}, rich(s))))) : null;
  const guide = h("div", { class: "guide" },
    question ? h("p", { class: "q" }, h("span", {}, "Nəyi izah edir"), question) : null, how);
  // Phones, open: the controls dock to the bottom of the screen while the visual is in view, unless they are a single
  // button, would cover over a third of the screen, or the tool moved them above its visual.
  const dock = () => controls.classList.toggle("dock", el.classList.contains("fs") && narrow.matches
    && controls.querySelectorAll("button,input").length > 1
    && controls.offsetHeight > 0 && controls.offsetHeight < innerHeight * 0.36
    && !!(body.compareDocumentPosition(controls) & Node.DOCUMENT_POSITION_FOLLOWING));
  new ResizeObserver(dock).observe(controls);
  narrow.addEventListener("change", dock);
  const leg = h("ul", { class: "legend", "aria-label": "İşarələr" }, legend.map(([tone, text]) => h("li", { class: tone }, rich(text))));
  const res = h("p", { class: "result" }, result ? [h("span", {}, "Nəticə"), rich(result)] : null);
  const head = h("div", { class: "sim-head" }, h("b", {}, title), h("span", { class: "mono" }, tag || ""));
  el.replaceChildren(head, h("div", { class: "sim-main" }, body, controls, readout), h("div", { class: "sim-side" }, guide, leg, res, cap));
  opener(el, { title, head, body, controls, readout, dock });
  return { body, controls, readout, cap, result: res };
}

// Closed: the tool is laid out out of sight (sim.css .shut), so it mounts and draws at its real size, and its
// animation waits (lifecycle watches the body). Open (.fs): visual, controls and numbers first; canvases of 100 px or
// more share the window height the rest leaves (never under 60% of their own, at least 120 px) and redraw through
// the "simresize" event (core.js lifecycle). A spacer holds the card's place, so the page does not move.
function opener(el, { title, head, body, controls, readout, dock }) {
  const btn = h("button", { type: "button", class: "fs-btn", "aria-expanded": "false" }, "Aləti aç");
  head.append(btn);
  let on = false, spacer = null, last = "";
  const caps = new Map(); // canvas → its own max-height before opening
  const fit = () => {
    if (!on) return;
    const cvs = [...body.querySelectorAll("canvas")].filter((c) => caps.has(c) || c.offsetHeight >= 100);
    for (const c of cvs) { if (!caps.has(c)) caps.set(c, c.style.maxHeight); c.style.maxHeight = "none"; }
    controls.classList.remove("dock");
    const rows = new Map(), nat = new Map(); // canvases side by side share a row
    for (const c of cvs) {
      const r = c.getBoundingClientRect(), y = Math.round(r.top);
      nat.set(c, r.height); rows.set(y, Math.max(rows.get(y) || 0, r.height));
    }
    const top = el.getBoundingClientRect().top - el.scrollTop;
    const end = Math.max(...[body, controls, readout].map((e) => e.getBoundingClientRect().bottom)) - top;
    const rest = end + parseFloat(getComputedStyle(el).paddingBottom) - [...rows.values()].reduce((a, b) => a + b, 0);
    const each = Math.floor((el.clientHeight - rest) / Math.max(1, rows.size));
    for (const c of cvs) { const n = nat.get(c); c.style.maxHeight = Math.max(each, Math.min(n, Math.max(120, Math.round(n * 0.6)))) + "px"; }
    dock();
    const now = cvs.map((c) => c.style.maxHeight).join(); // redraw only when a canvas changed size
    if (now !== last) { last = now; el.dispatchEvent(new Event("simresize")); }
  };
  const onKey = (e) => { // Escape closes; Tab and Shift+Tab go round the open tool, never to the page behind it
    if (e.key === "Escape") return close();
    if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey) return;
    const f = [...el.querySelectorAll(FOCUSABLE)].filter((n) => n.getClientRects().length);
    const a = f[0], z = f[f.length - 1], at = document.activeElement;
    if (!a) return;
    const to = !el.contains(at) ? (e.shiftKey ? z : a) : e.shiftKey && at === a ? z : !e.shiftKey && at === z ? a : null;
    if (to) { e.preventDefault(); to.focus(); }
  };
  const onPop = () => set(false);
  const close = () => { if (history.state?.simfs) history.back(); else set(false); };
  function set(v) {
    if (v === on) return;
    on = v;
    if (on) {
      const cs = getComputedStyle(el);
      spacer = h("div", { "aria-hidden": "true", style: `height:${el.offsetHeight}px;margin:${cs.marginTop} 0 ${cs.marginBottom}` });
      el.before(spacer);
    } else { spacer?.remove(); spacer = null; }
    el.classList.toggle("fs", on);
    el.classList.toggle("shut", !on);
    document.documentElement.classList.toggle("sim-fs", on);
    btn.textContent = on ? "Bağla ×" : "Aləti aç";
    btn.setAttribute("aria-expanded", String(on));
    for (const [k, val] of [["role", "dialog"], ["aria-modal", "true"], ["aria-label", title]]) {
      if (on) el.setAttribute(k, val); else el.removeAttribute(k);
    }
    const listen = on ? addEventListener : removeEventListener;
    listen("keydown", onKey); listen("popstate", onPop); listen("resize", fit);
    if (on) { history.pushState({ simfs: true }, ""); el.scrollTop = 0; fit(); btn.focus({ preventScroll: true }); return; }
    for (const [c, val] of caps) c.style.maxHeight = val;
    caps.clear(); last = "";
    dock();
    el.dispatchEvent(new Event("simresize"));
    btn.focus({ preventScroll: true });
  }
  el.addEventListener("click", (e) => {
    if (e.target.closest(".fs-btn") === btn) on ? close() : set(true);
    else if (!on) set(true);
  });
  new ResizeObserver(fit).observe(controls);
  new ResizeObserver(fit).observe(readout);
}

export function button(label, onclick, pressed) {
  const b = h("button", { type: "button", onclick }, label);
  if (pressed != null) b.setAttribute("aria-pressed", String(pressed));
  return b;
}

// Segmented choice: returns {el, set(value)}; onchange(value)
export function segmented(options, value, onchange) {
  const btns = options.map(([v, label]) =>
    button(label, () => { set(v); onchange(v); }, v === value));
  const el = h("div", { class: "seg", role: "group" }, btns);
  function set(v) { btns.forEach((b, i) => b.setAttribute("aria-pressed", String(options[i][0] === v))); }
  return { el, set };
}

export function slider(label, { min, max, step = 1, value, unit = "", format }, oninput) {
  const out = h("output");
  const show = (v) => { out.textContent = (format ? format(v) : v) + unit; };
  const input = h("input", { type: "range", min, max, step, value, "aria-label": label });
  input.addEventListener("input", () => { show(+input.value); oninput(+input.value); });
  show(value);
  const el = h("label", {}, label, input, out);
  return { el, input, set(v) { input.value = v; show(v); } };
}

// Readout cell: returns {el, set(text)}; tone "l" (Laplas), "b" (Born) or ""; hint = what the number means
export function stat(label, tone = "", hint) {
  const out = h("output", { class: tone });
  const el = h("div", {}, h("span", {}, label), out, hint ? h("small", {}, hint) : null);
  return { el, set(t) { out.textContent = t; } };
}
