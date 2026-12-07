// 2.3 — Lorenz attractor (Lorenz 1963): σ = 10, ρ = 28, β = 8/3, two starts 10⁻⁶ apart, 3D view (drag to turn).
// Text: book/03-addim2-tarix.md §2.3 ("determinizm saxlanılsa da, proqnoz itə bilər"), also 1.4.
// Checks: identical starts give identical paths; the largest Lyapunov exponent comes out ≈ 0,9 per time unit, so a
// 10⁻⁶ difference reaches order 1 after roughly 15 time units.
import { fmt, theme, fit, h, lifecycle, rk4, reducedMotion } from "./lib/core.js";
import { frame, button, stat } from "./lib/ui.js";
import { camera, project, stroke3d, dragView } from "./lib/proj3d.js";

export const deriv = (_t, [x, y, z]) => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
export const DT = 0.005;
export function run(s, time) { let y = s; for (let i = 0, n = Math.round(time / DT); i < n; i++) y = rk4(deriv, 0, y, DT); return y; }
// Benettin: renormalise a nearby copy every `every` time units, average the log growth
export function lyapunov(s0, time, d0 = 1e-8, every = 0.5) {
  let a = run(s0, 20), b = [a[0] + d0, a[1], a[2]], sum = 0, n = 0;
  for (let t = 0; t < time; t += every) {
    a = run(a, every); b = run(b, every);
    const d = Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    sum += Math.log(d / d0); n++;
    b = a.map((v, i) => v + ((b[i] - v) * d0) / d);
  }
  return sum / (n * every);
}
const sup = (k) => String(k).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
const sci = (x) => { const e = Math.floor(Math.log10(x)); return e >= -1 ? fmt(x, 2) : fmt(x / 10 ** e, 1) + "·10" + sup(e); };

export default function mount(el) {
  const cam = camera(0.3, 0.12), S0 = run([1, 1, 1], 25); // start on the attractor
  let A, B, ta, tb, t, hz, play = !reducedMotion(), exp = -6;
  const ui = frame(el, {
    title: "Lorenz attraktoru: iki yaxın başlanğıc",
    tag: "Alət 2.3",
    question: "Lorenzin atmosfer modeli (1963) üç sadə deterministik tənlikdir. Burada iki trayektoriya (A və B) başlanğıcda milyonda bir fərqlənir. Alət 2.3-dəki fikri göstərir: determinizm saxlanılsa da, proqnoz itə bilər.",
    ask: [
      ["Proqnoz niyə itir?", "Anri Puankare (Henri Poincaré) 1890-cı ildə üç cisim problemində, Lorenz isə 1963-cü ildə atmosfer modelində göstərdi ki, determinizm saxlanılsa da, proqnoz itə bilər.", "2.3"],
      ["Klassik fizikada ehtimal nə idi?", "Nəticə: XIX əsrin sonunda ehtimal fizikada geniş istifadə olunurdu, lakin həmişə məlumatsızlığın ifadəsi kimi.", "2.3"],
      ["Kvant fizikasının yeniliyi nədir?", "Kvant fizikasının yeniliyi ehtimalın ilk dəfə fundamental, aradan qaldırıla bilməyən səviyyədə meydana çıxmasıdır.", "2.3"],
    ],
    view: {
      options: [
        [-6, "Δ₀ = 10⁻⁶", "A və B başlanğıcda milyonda bir fərqlənir. Əvvəl üst-üstə gedirlər, bir müddətdən sonra B başqa qanada keçir."],
        [-10, "Δ₀ = 10⁻¹⁰", "Fərq 10 000 dəfə kiçikdir: ayrılma cəmi təxminən 10 zaman vahidi gecikir, amma yenə baş verir. Tənliklərdə təsadüf yoxdur."],
      ],
      value: -6, story: 12,
      onchange: (v) => { exp = v; reset(); life.kick(); },
      onplay: (on) => { play = on; if (on) life.kick(); },
    },
    legend: [
      ["l", "trayektoriya A"],
      ["g", "trayektoriya B: başlanğıcda A-dan 10⁻⁶ fərqlidir"],
    ],
    result: "Başlanğıc fərqi 10 000 dəfə kiçiltmək ayrılmanı cəmi təxminən 10 zaman vahidi gecikdirir: fərq hər vahiddə təxminən 2,5 dəfə (e^0,9) böyüyür. Tənliklərdə heç bir təsadüf yoxdur; proqnozun itməsinin səbəbi başlanğıc vəziyyəti yalnız sonlu dəqiqliklə bilməyimizdir.",
  });
  const cv = h("canvas", { style: "height:340px;cursor:grab", role: "img", "aria-label": "Lorenz attraktoru; çevirmək üçün sürüşdürün" });
  ui.body.append(cv);
  ui.more.append(h("div", { class: "controls" }, button("Yenidən", () => reset())));
  const R = { t: stat("Zaman t"), d: stat("Fərq |Δ|", "l", "A ilə B arasındakı məsafə"), hz: stat("|Δ| > 1 anı", "", "proqnozun itdiyi an") };
  ui.readout.append(R.d.el, R.hz.el);
  ui.more.append(h("div", { class: "readout" }, R.t.el));

  function reset() {
    A = S0.slice(); B = [S0[0] + 10 ** exp, S0[1], S0[2]]; ta = []; tb = []; t = 0; hz = null;
    if (!play) step(30);
    draw(); life && life.kick();
  }
  function step(sec) {
    for (let i = 0, n = Math.round(sec / DT); i < n; i++) {
      A = rk4(deriv, 0, A, DT); B = rk4(deriv, 0, B, DT); t += DT;
      if (hz == null && Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) > 1) hz = t;
      if (i % 2 === 0) { ta.push(A); tb.push(B); if (ta.length > 3000) { ta.shift(); tb.shift(); } }
    }
  }
  function draw() {
    const { g, w, h: H } = fit(cv), th = theme(el), sc = Math.min(w, H) / 60, P = (v) => project(cam, [v[0], v[1], v[2] - 25], sc, w / 2, H / 2);
    g.clearRect(0, 0, w, H);
    if (ta.length > 1) {
      stroke3d(g, tb.map(P), { color: th.ink3, width: 1, back: 0.5, dash: [] });
      stroke3d(g, ta.map(P), { color: th.laplas, width: 1.2, back: 0.55, dash: [] });
    }
    for (const [v, col] of [[B, th.ink2], [A, th.laplas]]) { const [x, y] = P(v); g.fillStyle = col; g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill(); }
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.laplas; g.fillText("— A", 8, 14); g.fillStyle = th.ink3; g.fillText("— B = A + 10" + sup(exp), 8, 28);
    R.t.set(fmt(t, 1)); R.d.set(sci(Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]))); R.hz.set(hz != null ? "t ≈ " + fmt(hz, 1) : "—");
  }
  dragView(cv, cam, () => draw());
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    step(Math.min(dt, 1 / 30) * 1.5);
    if (t > 60) reset();
  });
  reset();
  return { destroy: () => life.stop() };
}
