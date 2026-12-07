// 3.7 — Wave packet and Δx·Δp ≥ ħ/2 (statistical reading: spreads over an ensemble of identically prepared systems).
// Text: book/04-addim3-formalizm.md §3.7. Units ħ = 1; ψ on a grid, φ(p) by direct Fourier sum.
// Checks: a Gaussian ψ ∝ exp(−x²/4σ²) gives Δx = σ, Δp = 1/(2σ), Δx·Δp = 0,5 = ħ/2 for every σ (the minimum);
// a chirp or two humps give more, never less; sampled spreads of measured x and p reproduce the products.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, segmented, slider, stat } from "./lib/ui.js";

const N = 320, L = 16, M = 256, P = 12;
export const X = Float64Array.from({ length: N }, (_, j) => -L + ((j + 0.5) * 2 * L) / N);
export const PG = Float64Array.from({ length: M }, (_, k) => -P + ((k + 0.5) * 2 * P) / M);

// ψ as [re[], im[]] on X
export function packet(shape, s) {
  const re = new Float64Array(N), im = new Float64Array(N);
  for (let j = 0; j < N; j++) {
    const x = X[j];
    let a = Math.exp(-(x * x) / (4 * s * s)), ph = 0;
    if (shape === "cirp") ph = (0.5 * x * x) / (s * s);
    if (shape === "iki") a = Math.exp(-((x - 2 * s) ** 2) / (4 * s * s)) + Math.exp(-((x + 2 * s) ** 2) / (4 * s * s));
    re[j] = a * Math.cos(ph); im[j] = a * Math.sin(ph);
  }
  return [re, im];
}
export function momentum([re, im]) {
  const out = new Float64Array(M);
  for (let k = 0; k < M; k++) {
    let sr = 0, si = 0;
    for (let j = 0; j < N; j++) { const c = Math.cos(PG[k] * X[j]), s = Math.sin(PG[k] * X[j]); sr += re[j] * c + im[j] * s; si += im[j] * c - re[j] * s; }
    out[k] = sr * sr + si * si;
  }
  return out;
}
export function spread(grid, w) {
  let n = 0, m = 0, m2 = 0;
  for (let i = 0; i < grid.length; i++) { n += w[i]; m += w[i] * grid[i]; m2 += w[i] * grid[i] * grid[i]; }
  m /= n; return Math.sqrt(m2 / n - m * m);
}
export const density = ([re, im]) => re.map((r, j) => r * r + im[j] * im[j]);
export function draws(rnd, grid, w, k) {
  const cdf = new Float64Array(w.length); let acc = 0;
  for (let i = 0; i < w.length; i++) cdf[i] = acc += w[i];
  const dg = grid[1] - grid[0];
  return Array.from({ length: k }, () => { const u = rnd() * acc; let lo = 0, hi = w.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; cdf[m] < u ? (lo = m + 1) : (hi = m); } return grid[lo] + (rnd() - 0.5) * dg; });
}
export const sd = (a) => { const m = a.reduce((s, v) => s + v, 0) / a.length; return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / a.length); };

export default function mount(el, opts = {}) {
  let s = 1, shape = "qauss", rho, phi, xs = [], ps = [], rnd = mulberry32(+opts.seed || 21);
  const ui = frame(el, {
    title: "Dalğa paketi: Δx·Δp ≥ ħ/2",
    tag: "Alət 3.7",
    question: "Qeyri-müəyyənlik münasibəti Δx·Δp ≥ ħ/2: dalğa paketi mövqedə nə qədər dar olsa, impulsda bir o qədər geniş olur. 3.7-dəki statistik oxunuş: Δx və Δp eyni cür hazırlanmış çoxlu sistemdə ölçmə nəticələrinin səpələnməsidir.",
    ask: [
      ["Determinizmi təkzib edirmi?", "Vacib nəticə: qeyri-müəyyənlik prinsipi özlüyündə determinizmi təkzib etmir.", "3.7"],
      ["Bom nəzəriyyəsində necədir?", "De Broyl–Bom nəzəriyyəsində hissəciklərin hər an dəqiq trayektoriyası var, lakin həmin nəzəriyyə qeyri-müəyyənlik münasibətlərini tam ödəyir", "3.7"],
      ["Heyzenberqin nəticəsi zəruri idimi?", "Heyzenberqin 1927-ci ildə səbəbiyyətin qəti olaraq etibarsız olduğu barədə nəticəsi epistemik fərziyyədən ontoloji nəticəyə keçid idi və bu keçid məntiqi cəhətdən zəruri deyil.", "3.7"],
    ],
    view: {
      options: [
        ["poz", "Pozuntu oxunuşu", "Heyzenberqin 1927-ci il oxunuşu: ölçmə sistemi pozur, ona görə mövqe və impulsu eyni vaxtda dəqiq ölçmək olmur. Bu, epistemik oxunuşdur və müasir fizikada natamam sayılır."],
        ["stat", "Statistik oxunuş", "Eyni hazırlanmış sistemlər ansamblında mövqe və impulsun səpələnmələri birlikdə ixtiyari kiçik ola bilməz. Bu, riyazi teoremdir; aşağıdakı ölçmələr də bunu göstərir."],
        ["ont", "Ontoloji oxunuş", "Kopenhagen oxunuşu: hissəciyin eyni anda dəqiq mövqeyi və impulsu sadəcə mövcud deyil."],
      ],
      value: "poz", story: 8,
      onchange: (v) => { if (v === "stat" && !xs.length) add(1000); },
    },
    legend: [
      ["l", "|ψ(x)|² və |φ(p)|²: mövqe və impulsun ehtimal paylanması"],
      ["ld", "səpələnmə: ±Δx və ±Δp"],
      ["b", "ayrı-ayrı ölçmələrin nəticələri"],
    ],
    result: "Qauss paketində Δx·Δp istənilən enlikdə tam ħ/2-yə bərabərdir, başqa formalarda daha böyükdür. Ölçmə nəticələrindən hesablanan hasil də eyni qiyməti verir: münasibət eyni hazırlanmış sistemlər ansamblının statistikasıdır və bu, heç bir interpretasiyadan asılı olmayan riyazi teoremdir (3.7).",
  });
  const cvX = h("canvas", { style: "height:240px", role: "img", "aria-label": "Mövqe paylanması" });
  const cvP = h("canvas", { style: "height:240px", role: "img", "aria-label": "İmpuls paylanması" });
  ui.body.append(cvX, cvP);
  const sS = slider("Paketin eni σ", { min: 0.4, max: 2.5, step: 0.05, value: s, format: (v) => fmt(v) }, (v) => { s = v; recompute(); });
  const shS = segmented([["qauss", "Qauss"], ["cirp", "Qauss + faza"], ["iki", "İki zirvə"]], shape, (v) => { shape = v; recompute(); });
  ui.controls.append(sS.el, button("1000 ölçmə", () => add(1000)));
  ui.more.append(h("div", { class: "controls" }, shS.el, button("Sıfırla", () => { rnd = mulberry32((Math.random() * 1e9) | 0); xs = []; ps = []; draw(); })));
  const R = { dx: stat("Δx", "l", "mövqenin səpələnməsi"), dp: stat("Δp", "l", "impulsun səpələnməsi"), pr: stat("Δx·Δp / ħ", "l", "heç vaxt 0,5-dən kiçik deyil"), smp: stat("Ölçmələrdən", "b", "eyni hasil, ölçmə nəticələrindən"), n: stat("Ölçmə sayı") };
  ui.readout.append(R.pr.el, R.smp.el);
  ui.more.append(h("div", { class: "readout" }, R.dx.el, R.dp.el, R.n.el));

  function recompute() { const psi = packet(shape, s); rho = density(psi); phi = momentum(psi); xs = []; ps = []; add(2000); }
  function add(k) { xs.push(...draws(rnd, X, rho, k / 2)); ps.push(...draws(rnd, PG, phi, k / 2)); draw(); }

  function panel(cv, grid, w, pts, lim, label, th) {
    const { g, w: W, h: H } = fit(cv), L0 = 8, R0 = W - 8, Tp = 18, B = H - 52;
    const Xs = (v) => L0 + ((v + lim) / (2 * lim)) * (R0 - L0);
    let mx = 0; for (let i = 0; i < w.length; i++) if (Math.abs(grid[i]) <= lim) mx = Math.max(mx, w[i]);
    g.clearRect(0, 0, W, H);
    g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L0, B); g.lineTo(R0, B); g.moveTo(Xs(0), B); g.lineTo(Xs(0), B + 4); g.stroke();
    g.strokeStyle = th.laplas; g.lineWidth = 1.6; g.beginPath(); let on = false;
    for (let i = 0; i < w.length; i++) { if (Math.abs(grid[i]) > lim) continue; const y = B - (w[i] / mx) * (B - Tp); on ? g.lineTo(Xs(grid[i]), y) : g.moveTo(Xs(grid[i]), y); on = true; }
    g.stroke();
    const sp = spread(grid, w), m = 0;
    g.strokeStyle = th.laplas; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(Xs(m - sp), B + 8); g.lineTo(Xs(m + sp), B + 8); g.stroke(); g.setLineDash([]);
    // measured values as a dot histogram under the axis
    const bins = 48, cnt = new Array(bins).fill(0); g.fillStyle = th.born;
    for (const v of pts) { const b = Math.floor(((v + lim) / (2 * lim)) * bins); if (b >= 0 && b < bins) cnt[b]++; }
    const per = Math.max(1, Math.ceil(Math.max(...cnt) / 8)); // one dot = `per` measurements
    cnt.forEach((c, b) => { for (let k = 0; k < Math.round(c / per); k++) { g.beginPath(); g.arc(Xs(-lim + ((b + 0.5) * 2 * lim) / bins), B + 16 + k * 4.2, 1.7, 0, 7); g.fill(); } });
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink2; g.fillText(label, L0, 11);
  }

  function draw() {
    const th = theme(el), dx = spread(X, rho), dp = spread(PG, phi);
    panel(cvX, X, rho, xs, 8, "|ψ(x)|²  — mövqe", th); panel(cvP, PG, phi, ps, 6, "|φ(p)|²  — impuls", th);
    R.dx.set(fmt(dx)); R.dp.set(fmt(dp)); R.pr.set(fmt(dx * dp, 3) + " ≥ 0,5");
    const pr = sd(xs) * sd(ps); // relative σ of a product of two sample spreads ≈ 1/√n
    R.smp.set(xs.length > 4 ? fmt(pr, 2) + " ± " + fmt(pr / Math.sqrt(xs.length), 2) : "—"); R.n.set(fmtInt(xs.length + ps.length));
  }
  const life = lifecycle(el, draw);
  recompute();
  return { destroy: () => life.stop() };
}
