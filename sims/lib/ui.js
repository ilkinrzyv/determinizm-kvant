// Figure chrome shared by every tool: head, body, controls, readouts, caption.
import { h } from "./core.js";

export function frame(el, { title, tag, caption, wide = true }) {
  el.classList.add("sim");
  if (wide) el.classList.add("wide");
  const body = h("div", { class: "sim-body" });
  const controls = h("div", { class: "controls" });
  const readout = h("div", { class: "readout" });
  const cap = h("figcaption", {}, caption || "");
  el.replaceChildren(
    h("div", { class: "sim-head" }, h("b", {}, title), h("span", { class: "mono" }, tag || "")),
    body, controls, readout, cap,
  );
  return { body, controls, readout, cap };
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

// Readout cell: returns {el, set(text)}; tone "l" (Laplas), "b" (Born) or ""
export function stat(label, tone = "") {
  const out = h("output", { class: tone });
  const el = h("div", {}, h("span", {}, label), out);
  return { el, set(t) { out.textContent = t; } };
}
