// Figure chrome shared by every tool: head, guide, body, controls, readouts, result, caption.
// Guide = what the reader needs to use a tool without the text beside it:
//   question  one sentence: the question this tool answers (what it explains)
//   steps     2–4 actions, "«Button» basın: what happens" («…» renders as a control name)
//   legend    [[tone, text], …] what each mark means; tone l = Laplas line, b = Born dot, L / B = filled
//             area, i = grey line
//   result    what to notice and what it shows for the text's claim
import { h } from "./core.js";

// Phones (sims/sim.css uses the same width): the steps start folded, and the controls dock to the bottom of the
// screen while the tool is in view, unless they are a single button, would cover over a third of the screen, or the
// tool moved them above its visual.
const rich = (s) => String(s).split(/«([^»]+)»/).map((p, i) => (i % 2 ? h("span", { class: "ctl" }, p) : p));
const NARROW = "(max-width: 640px)";

export function frame(el, { title, tag, question, steps = [], legend = [], result, caption, wide = true }) {
  el.classList.add("sim");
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
  const dock = () => controls.classList.toggle("dock", narrow.matches && controls.querySelectorAll("button,input").length > 1
    && controls.offsetHeight > 0 && controls.offsetHeight < innerHeight * 0.36
    && !!(body.compareDocumentPosition(controls) & Node.DOCUMENT_POSITION_FOLLOWING));
  new ResizeObserver(dock).observe(controls);
  narrow.addEventListener("change", dock);
  const leg = h("ul", { class: "legend", "aria-label": "İşarələr" }, legend.map(([tone, text]) => h("li", { class: tone }, rich(text))));
  const res = h("p", { class: "result" }, result ? [h("span", {}, "Nəticə"), rich(result)] : null);
  el.replaceChildren(
    h("div", { class: "sim-head" }, h("b", {}, title), h("span", { class: "mono" }, tag || "")),
    guide, leg, body, controls, readout, res, cap,
  );
  return { body, controls, readout, cap, result: res };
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
