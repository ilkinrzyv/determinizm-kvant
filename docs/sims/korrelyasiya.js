// 5.3 — Correlation E(θ) = −cos θ against a local hidden-variable model. Text: book/06-addim5-bell.md §5.3.
// Local model (Bell's classic one): λ uniform on the circle, A = sign cos(a − λ), B = −sign cos(b − λ), which gives
// E(θ) = −1 + 2θ/π (0 ≤ θ ≤ 180°). Checks: both models agree at 0°, 90°, 180°; with a = 0°, a′ = 90°, b = β,
// b′ = β + 90° the local S(β) never exceeds 2, the quantum S reaches 2√2 ≈ 2,83 at β = 45° (step 5 of the text).
import { mulberry32, fmt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";
import { Eqm, quantumPair } from "./chsh.js";

const RAD = Math.PI / 180;
const fold = (deg) => { const t = ((Math.abs(deg) % 360) + 360) % 360; return t > 180 ? 360 - t : t; };
export const Eloc = (a, b) => -1 + (2 * fold(a - b)) / 180;
export function localPair(rnd, a, b) {
  const l = rnd() * 2 * Math.PI;
  return [Math.cos(a * RAD - l) >= 0 ? 1 : -1, Math.cos(b * RAD - l) >= 0 ? -1 : 1];
}
export const S = (E, beta) => Math.abs(E(0, beta) - E(0, beta + 90) + E(90, beta) + E(90, beta + 90));
export function sampleE(rnd, pair, a, b, n) { let s = 0; for (let i = 0; i < n; i++) { const [A, B] = pair(rnd, a, b); s += A * B; } return s / n; }

export default function mount(el, opts = {}) {
  let th = 45, beta = 45, rnd = mulberry32(+opts.seed || 13), dots = [];
  const ui = frame(el, {
    title: "Korrelyasiya: kvant −cos θ və lokal model",
    tag: "Alət 5.3",
    question: "Bell teoreminin rəqəmləri: iki ölçmə parametri arasındakı θ bucağından asılı korrelyasiya E(θ). Kvant mexanikası E(θ) = −cos θ deyir, ən sadə lokal gizli parametr modeli isə düz xətt verir. Fərq kiçik görünür, amma S kəmiyyətində həlledicidir.",
    ask: [
      ["Kvant mexanikası nə proqnozlaşdırır?", "Kvant mexanikası sinqlet halda olan spin cütü üçün korrelyasiyanı E(a, b) = −cos θ kimi proqnozlaşdırır; burada θ parametrlər arasındakı bucaqdır.", "5.3"],
      ["Lokal nəzəriyyə nəyə tabedir?", "Cavab belədir: istənilən lokal nəzəriyyə müəyyən statistik bərabərsizliyə tabe olmalıdır, kvant mexanikası isə bu bərabərsizliyi pozur.", "5.3"],
      ["2,83 nədir?", "Bu qiymət kvant mexanikasında mümkün olan maksimumdur (Tsirelson həddi, 1980).", "5.3"],
    ],
    legend: [
      ["l", "kvant proqnozu: E = −cos θ"],
      ["d", "lokal model"],
      ["b", "ölçülmüş korrelyasiyalar"],
      ["L", "lokal hədd: S ≤ 2"],
    ],
    result: "Lokal model ilə kvant mexanikası bir çox bucaqda yaxındır, amma S-də fərq açıq görünür: β = 45°-də 2 ilə 2√2 ≈ 2,83. Eksperimentlər (5.4) məhz bu fərqi ölçür və kvant proqnozunu təsdiqləyir.",
  });
  const cvE = h("canvas", { style: "height:260px", role: "img", "aria-label": "E(θ) qrafiki" });
  const cvS = h("canvas", { style: "height:260px", role: "img", "aria-label": "S(β) qrafiki" });
  ui.body.append(cvE, cvS);
  const sTh = slider("θ", { min: 0, max: 180, value: th, unit: "°" }, (v) => { th = v; draw(); });
  const sB = slider("β", { min: 0, max: 180, value: beta, unit: "°" }, (v) => { beta = v; draw(); });
  ui.controls.append(sTh.el, sB.el, button("θ-da 500 cüt ölç", () => measure(500)));
  ui.more.append(h("div", { class: "controls" }, button("Sıfırla", () => { dots = []; rnd = mulberry32((Math.random() * 1e9) | 0); draw(); })));
  const R = { q: stat("Kvant E(θ)", "l"), l: stat("Lokal E(θ)"), sq: stat("S kvant (β)", "l", "β = 45°-də 2√2 ≈ 2,83"), sl: stat("S lokal (β)", "", "heç vaxt 2-dən böyük deyil") };
  ui.readout.append(R.sq.el, R.sl.el);
  ui.more.append(h("div", { class: "readout" }, R.q.el, R.l.el));

  function measure(n) {
    dots.push([th, sampleE(rnd, quantumPair, 0, th, n), "q"], [th, sampleE(rnd, localPair, 0, th, n), "l"]);
    if (dots.length > 80) dots.splice(0, 2);
    draw();
  }
  function axes(g, t, w, H, ymin, ymax, ylab) {
    const L = 34, R = w - 8, T = 12, B = H - 24;
    const X = (d) => L + (d / 180) * (R - L), Y = (v) => B - ((v - ymin) / (ymax - ymin)) * (B - T);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3;
    for (const v of ylab) g.fillText(fmt(v, v % 1 ? 2 : 0), 2, Y(v) + 4);
    for (const d of [0, 45, 90, 135, 180]) { const s = d + "°", tw = g.measureText(s).width; g.fillText(s, Math.min(X(d) - tw / 2, w - tw - 1), B + 15); }
    return { X, Y, L, R, T, B };
  }
  const curve = (g, X, Y, f, col, dash = []) => { g.strokeStyle = col; g.lineWidth = 1.6; g.setLineDash(dash); g.beginPath(); for (let d = 0; d <= 180; d += 1) d ? g.lineTo(X(d), Y(f(d))) : g.moveTo(X(d), Y(f(d))); g.stroke(); g.setLineDash([]); };

  function draw() {
    const t = theme(el);
    { const { g, w, h: H } = fit(cvE), { X, Y } = axes(g, t, w, H, -1, 1, [-1, 0, 1]);
      g.strokeStyle = t.rule; g.beginPath(); g.moveTo(X(0), Y(0)); g.lineTo(X(180), Y(0)); g.stroke();
      curve(g, X, Y, (d) => Eqm(0, d), t.laplas); curve(g, X, Y, (d) => Eloc(0, d), t.ink2, [5, 4]);
      for (const [d, v, k] of dots) { g.fillStyle = k === "q" ? t.born : t.ink2; g.beginPath(); g.arc(X(d), Y(v), 3.2, 0, 7); g.fill(); }
      g.strokeStyle = t.ink3; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(th), Y(-1)); g.lineTo(X(th), Y(1)); g.stroke(); g.setLineDash([]);
      g.font = `500 12px ${t.mono}`; g.fillStyle = t.laplas; g.fillText("— kvant −cos θ", X(96), Y(-0.62));
      g.fillStyle = t.ink2; g.fillText("- - lokal model", X(96), Y(-0.8)); }
    { const { g, w, h: H } = fit(cvS), { X, Y } = axes(g, t, w, H, 0, 3, [0, 1, 2, 2 * Math.SQRT2]);
      g.fillStyle = t.laplasSoft; g.fillRect(X(0), Y(2), X(180) - X(0), Y(0) - Y(2));
      curve(g, X, Y, (d) => S(Eqm, d), t.laplas); curve(g, X, Y, (d) => S(Eloc, d), t.ink2, [5, 4]);
      g.strokeStyle = t.ink2; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(0), Y(2)); g.lineTo(X(180), Y(2)); g.stroke(); g.setLineDash([]);
      g.strokeStyle = t.ink3; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(beta), Y(0)); g.lineTo(X(beta), Y(3)); g.stroke(); g.setLineDash([]);
      g.fillStyle = t.laplas; g.beginPath(); g.arc(X(beta), Y(S(Eqm, beta)), 4.5, 0, 7); g.fill();
      g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink2; g.fillText("lokal hədd S ≤ 2", X(100), Y(1.75)); }
    R.q.set(fmt(Eqm(0, th))); R.l.set(fmt(Eloc(0, th))); R.sq.set(fmt(S(Eqm, beta))); R.sl.set(fmt(S(Eloc, beta)));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
