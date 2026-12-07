// 6.3 — Everett branching: n repeated measurements, each with Born weight p for ↑ (the text's "30%").
// Text: book/07-addim6-interpretasiyalar.md §6.3. The universal state is deterministic: all 2ⁿ branches exist, a
// branch with k ups carries weight pᵏ(1−p)ⁿ⁻ᵏ. Checks: weights sum to 1; the Born-weighted mean frequency is p,
// while simply counting branches gives ½ — the "probability problem"; "my branch" is a weighted random walk
// (self-locating uncertainty).
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export function binom(n) { const c = [1]; for (let k = 1; k <= n; k++) c[k] = (c[k - 1] * (n - k + 1)) / k; return c; }
export const weights = (n, p) => binom(n).map((c, k) => c * p ** k * (1 - p) ** (n - k));
export const counts = (n) => binom(n).map((c) => c / 2 ** n);
export const meanFreq = (dist, n) => dist.reduce((s, w, k) => s + (w * k) / n, 0);

export default function mount(el, opts = {}) {
  let n = 6, p = 0.3, rnd = mulberry32(+opts.seed || 30), path = [];
  const ui = frame(el, {
    title: "Everett: bütün budaqlar, bir “mən”",
    tag: "Alət 6.3",
    question: "Everett interpretasiyası (6.3): yalnız universal dalğa funksiyası mövcuddur və o, həmişə deterministik təkamül edir. Hər ölçmədə dünya budaqlanır və bütün nəticələr baş verir. Alət iki sualı göstərir: “mən” hansı budaqdayam və “30% ehtimal” nə deməkdir?",
    ask: [
      ["Everett deterministikdirmi?", "qlobal səviyyədə tam deterministikdir.", "6.3"],
      ["Mən hansı budaqda olacağam?", "Lakin müşahidəçinin perspektivindən paradoks yaranır: ölçmədən əvvəl “mən hansı budaqda olacağam?” sualının cavabı yoxdur.", "6.3"],
      ["Ehtimal nə deməkdir?", "əgər bütün nəticələr reallaşırsa, “nəticənin 30% ehtimalı” nə deməkdir?", "6.3"],
      ["Paradoks nədir?", "ən deterministik interpretasiya fərdin şəxsi gələcəyini ən qeyri-müəyyən edir.", "6.3"],
    ],
    legend: [
      ["l", "budaqlar (qalınlıq — Born çəkisi)"],
      ["b", "“mənim budağım” və onda ↑ tezliyi"],
    ],
    result: "Bütün ağac qabaqcadan tam müəyyəndir: Everett nəzəriyyəsi qlobal səviyyədə deterministikdir. Təsadüf yalnız müşahidəçinin perspektivində qalır — ölçmədən əvvəl hansı budaqda olacağımın cavabı yoxdur. Budaqları sadəcə saymaq ½ verir, təcrübə isə p göstərir: bütün nəticələr reallaşırsa, “30% ehtimal” nə deməkdir? Bu, Everettin ehtimal problemidir.",
  });
  const cvT = h("canvas", { style: "height:280px", role: "img", "aria-label": "Budaqlanma ağacı" });
  const cvH = h("canvas", { style: "height:280px", role: "img", "aria-label": "Budaqlarda ↑ tezliyi" });
  ui.body.append(cvT, cvH);
  const sN = slider("Ölçmə sayı n", { min: 1, max: 9, value: n }, (v) => { n = v; path = []; draw(); });
  const sP = slider("P(↑) = p", { min: 0.1, max: 0.9, step: 0.05, value: p, format: (v) => fmt(v) }, (v) => { p = v; path = []; draw(); });
  ui.controls.append(button("Mənim budağım", () => { path = Array.from({ length: n }, () => rnd() < p); draw(); }));
  ui.more.append(h("div", { class: "controls" }, sN.el, sP.el));
  const R = { b: stat("Budaq sayı 2ⁿ"), c: stat("Sayla: orta tezlik", "", "hər budaq bərabər sayılsa"), w: stat("Çəki ilə: orta tezlik", "l", "Born çəkiləri ilə"), m: stat("Mənim budağımda ↑", "b") };
  ui.readout.append(R.c.el, R.w.el, R.m.el);
  ui.more.append(h("div", { class: "readout" }, R.b.el));

  function drawTree(t) {
    const { g, w, h: H } = fit(cvT), T = 14, B = H - 14, L = 14, Rr = w - 14;
    const X = (lvl, idx) => L + ((idx + 0.5) / 2 ** lvl) * (Rr - L), Y = (lvl) => T + (lvl / n) * (B - T);
    g.clearRect(0, 0, w, H);
    const walk = (lvl, idx, wgt) => {
      if (lvl === n) return;
      for (const up of [true, false]) {
        const ni = idx * 2 + (up ? 0 : 1), nw = wgt * (up ? p : 1 - p);
        g.strokeStyle = t.laplas; g.globalAlpha = Math.min(1, 0.12 + nw * 3); g.lineWidth = 0.6 + 5 * Math.sqrt(nw);
        g.beginPath(); g.moveTo(X(lvl, idx), Y(lvl)); g.lineTo(X(lvl + 1, ni), Y(lvl + 1)); g.stroke();
        walk(lvl + 1, ni, nw);
      }
    };
    walk(0, 0, 1); g.globalAlpha = 1;
    if (path.length === n) {
      let idx = 0; g.strokeStyle = t.born; g.lineWidth = 2.2; g.beginPath(); g.moveTo(X(0, 0), Y(0));
      path.forEach((up, l) => { idx = idx * 2 + (up ? 0 : 1); g.lineTo(X(l + 1, idx), Y(l + 1)); }); g.stroke();
      g.fillStyle = t.born; g.beginPath(); g.arc(X(n, idx), Y(n), 4.5, 0, 7); g.fill();
    }
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("↑ sola, ↓ sağa", L, H - 2);
  }
  function drawHist(t) {
    const { g, w, h: H } = fit(cvH), L = 30, Rr = w - 8, T = 22, B = H - 24, W = weights(n, p), C = counts(n), mx = Math.max(...W, ...C);
    const X = (k) => L + ((k + 0.5) / (n + 1)) * (Rr - L), bw = Math.max(3, ((Rr - L) / (n + 1)) * 0.36);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B); g.lineTo(Rr, B); g.stroke();
    for (let k = 0; k <= n; k++) {
      g.fillStyle = t.ink3; g.globalAlpha = 0.5; g.fillRect(X(k) - bw, B - (C[k] / mx) * (B - T), bw, (C[k] / mx) * (B - T)); g.globalAlpha = 1;
      g.fillStyle = t.laplas; g.fillRect(X(k), B - (W[k] / mx) * (B - T), bw, (W[k] / mx) * (B - T));
    }
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "center";
    for (let k = 0; k <= n; k++) if (n <= 6 || k % 2 === 0) g.fillText(fmt(k / n, n > 4 ? 1 : 2), X(k), B + 14);
    g.textAlign = "start"; g.fillText("■ budaq sayı", L, 10); g.fillStyle = t.laplas; g.fillText("■ Born çəkisi", L + 90, 10);
    g.fillStyle = t.ink3; g.fillText("↑ tezliyi k/n", Rr - 80, H - 2);
    if (path.length === n) { const k = path.filter(Boolean).length; g.fillStyle = t.born; g.beginPath(); g.arc(X(k) + bw / 2, B - 6, 4, 0, 7); g.fill(); }
  }
  function draw() {
    const t = theme(el); drawTree(t); drawHist(t);
    R.b.set(fmtInt(2 ** n)); R.c.set(fmt(meanFreq(counts(n), n))); R.w.set(fmt(meanFreq(weights(n, p), n)));
    R.m.set(path.length === n ? `${path.filter(Boolean).length} / ${n}` : "—");
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
