// 2×2 map with axis labels, shared by matris-2x2 (figure 1) and xerite (figure 4).
// cols = [left, right], rows = [top, bottom]; cells come back row-major. With `pick`, cells act as buttons.
import { h } from "./core.js";

export function quad({ cols, rows, label, pick }) {
  const cells = [0, 1, 2, 3].map((i) => {
    const c = h("div", { class: "cell" });
    if (pick) {
      Object.assign(c, { tabIndex: 0 });
      c.setAttribute("role", "button");
      c.setAttribute("aria-pressed", "false");
      c.addEventListener("click", () => pick(i));
      c.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(i); } });
    }
    return c;
  });
  const el = h("div", { class: "quad", role: "group", "aria-label": label },
    h("span"), h("span", { class: "ax" }, "← " + cols[0]), h("span", { class: "ax r" }, cols[1] + " →"),
    h("span", { class: "ax v" }, rows[0]), cells[0], cells[1],
    h("span", { class: "ax v" }, rows[1]), cells[2], cells[3]);
  return {
    el, cells,
    select(i) { cells.forEach((c, k) => c.getAttribute("role") && c.setAttribute("aria-pressed", String(k === i))); },
  };
}
