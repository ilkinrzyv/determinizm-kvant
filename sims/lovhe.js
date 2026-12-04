// Cover plate: single electrons build a two-slit pattern (Born dots) under the exact |ψ|² curve (Laplas line).
// Same physics as iki-yariq.js (d = 3,66, a = 0,99 in screen units); decorative, no controls except the two layers.
import { mulberry32, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { intensity, sample } from "./iki-yariq.js";
import { button } from "./lib/ui.js";

const P = { d: 3.66, a: 0.99, detector: false };

export default function mount(el) {
  const S = { dots: [], N: 0, showL: true, showB: true, rnd: mulberry32(7), acc: 0 };
  const cv = h("canvas", { style: "display:block;width:100%;height:clamp(180px,28vh,300px)", role: "img",
    "aria-label": "Tək elektron interferensiyası: nöqtələr bir-bir toplanır, xətt Şrödinger tənliyinin proqnozudur" });
  const n = h("span", { class: "mono" });
  const lB = button("Laplas qatı", () => { S.showL = !S.showL; lB.setAttribute("aria-pressed", String(S.showL)); draw(); }, true);
  const bB = button("Born qatı", () => { S.showB = !S.showB; bB.setAttribute("aria-pressed", String(S.showB)); draw(); }, true);
  el.classList.add("plate");
  el.replaceChildren(cv, h("div", { class: "plate-cap" },
    h("p", {}, h("span", { class: "k" }, "Lövhə 0 · iki yarıq"), h("br"),
      "Elektronlar bir-bir gəlir. ", h("i", { class: "sw" }), "Xətt — Şrödinger tənliyinin dəqiq, deterministik proqnozu. ",
      h("i", { class: "sw d" }), "Nöqtələr — Born qaydasının hər dəfə təsadüfi nəticəsi."),
    h("div", { class: "plate-tools" }, lB, bB, n)));

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el);
    const base = H * 0.94, top = H * 0.06, curveH = H * 0.42, y0 = top + curveH + 14;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(0, base + 0.5); g.lineTo(w, base + 0.5); g.stroke();
    if (S.showB) {
      g.fillStyle = t.born; g.globalAlpha = 0.75;
      for (let i = 0; i < S.dots.length; i += 2) g.fillRect(((S.dots[i] + 1) / 2) * w - 1, y0 + S.dots[i + 1] * (base - y0 - 4), 2, 2);
      g.globalAlpha = 1;
    }
    if (S.showL) {
      g.strokeStyle = t.laplas; g.lineWidth = 1.4; g.beginPath();
      for (let i = 0; i <= w; i++) { const y = top + curveH - intensity((i / w) * 2 - 1, P) * curveH; i ? g.lineTo(i, y) : g.moveTo(i, y); }
      g.stroke(); g.fillStyle = t.laplas; g.font = `500 11px ${t.mono}`; g.fillText("|ψ(x)|²", 6, top + 12);
    }
    n.textContent = "N = " + fmtInt(S.N);
  }
  const add = (k) => { for (let i = 0; i < k; i++) S.dots.push(sample(S.rnd, P), S.rnd()); S.N += k; };
  const life = lifecycle(el, draw, (dt) => {
    S.acc += dt * Math.min(1600, 6 + S.N * 0.7);
    const k = Math.floor(S.acc); S.acc -= k;
    if (!k) return false;
    add(k);
    if (S.N > 9000) { S.dots = []; S.N = 0; }
  });
  if (reducedMotion()) add(4000);
  draw();
  return { destroy: () => life.stop() };
}
