// 6.2 — de Broglie–Bohm trajectories behind two slits. Units ħ = m = 1; transverse wave function = two free
// Gaussian packets (σ₀ = 0,2) at y = ±1; guidance equation dy/dt = Im(ψ′/ψ) (text: dQ/dt = (ħ/m) Im(∇ψ/ψ)).
// Starting positions are drawn from |ψ(y,0)|² (quantum equilibrium), then everything is deterministic.
// Checks: no trajectory crosses the symmetry axis y = 0; endpoints reproduce the spread of |ψ(y,T)|².
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, rk4 } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const PAR = { s0: 0.2, c: 1, T: 1 };

// returns { v: velocity, rho: |ψ|² up to a common factor } at (y, t)
export function field(y, t, { s0, c } = PAR) {
  const sr = s0, si = t / (2 * s0), m2 = sr * sr + si * si;     // s = σ₀ + i t/(2σ₀)
  const ir = sr / m2, ii = -si / m2;                             // 1/s
  let re = 0, im = 0, dre = 0, dim = 0;
  const parts = [y - c, y + c].map((z) => { const k = -(z * z) / (4 * s0); return [k * ir, k * ii, z]; });
  const mx = Math.max(parts[0][0], parts[1][0]);
  for (const [wr, wi, z] of parts) {
    const e = Math.exp(wr - mx), gr = e * Math.cos(wi), gi = e * Math.sin(wi);
    re += gr; im += gi;
    const fr = (-z / (2 * s0)) * ir, fi = (-z / (2 * s0)) * ii; // g′ = g · (−z / (2σ₀ s))
    dre += gr * fr - gi * fi; dim += gr * fi + gi * fr;
  }
  const n2 = re * re + im * im;
  return { v: (dim * re - dre * im) / n2, rho: n2 * Math.exp(2 * mx) };
}
const hexRgb = (c) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(c);
  if (m) return [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16));
  const n = c.match(/\d+/g); return n ? n.slice(0, 3).map(Number) : [80, 100, 200];
};
export function gaussPair(rnd) { const u = Math.max(1e-12, rnd()), v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
export function startY(rnd, p = PAR) { return (rnd() < 0.5 ? -p.c : p.c) + p.s0 * gaussPair(rnd); }
export function trajectory(y0, steps = 1500, p = PAR) {
  const dt = p.T / steps, out = [y0];
  let y = [y0];
  for (let i = 0; i < steps; i++) { y = rk4((t, [q]) => [field(q, t, p).v], i * dt, y, dt); out.push(y[0]); }
  return out;
}

export default function mount(el, opts = {}) {
  const S = { n: +opts.n || 60, seed: +opts.seed || 1952, lines: [], ends: [], crossings: 0 };
  const ui = frame(el, {
    title: "Bom trayektoriyaları: deterministik yollar, tanış zolaqlar",
    tag: "Alət 6.2",
    question: "De Broyl–Bom nəzəriyyəsi (6.2): hissəciklərin həmişə dəqiq mövqeyi var, dalğa funksiyası isə onların hərəkətini idarə edir. İki yarıqdan keçən hissəciklər burada deterministik trayektoriyalarla hərəkət edir — yalnız başlanğıc mövqe bilinmir.",
    ask: [
      ["Bom nəzəriyyəsi deterministikdirmi?", "tam deterministikdir. Kollaps fundamental proses deyil; ölçmə adi fiziki qarşılıqlı təsirdir.", "6.2"],
      ["Ehtimal haradan gəlir?", "Ehtimal Laplas ruhunda məlumatsızlıqdır, lakin bu məlumatsızlıq prinsipialdır", "6.2"],
      ["Qiyməti nədir?", "açıq qeyri-lokallıq — bir hissəciyin sürəti istənilən qədər uzaq digər hissəciklərin ani mövqelərindən asılıdır.", "6.2"],
    ],
    legend: [
      ["l", "deterministik trayektoriyalar və |ψ|² proqnozu"],
      ["b", "başlanğıc mövqelər və ekrana düşən hissəciklər"],
      ["d", "simmetriya oxu"],
    ],
    result: "Hər trayektoriya başlanğıc mövqe ilə tam müəyyəndir, amma başlanğıc mövqelər |ψ|²-yə görə paylandığı üçün ekrandakı statistika Born qaydası ilə eynidir. Bom nəzəriyyəsində təsadüf təbiətdə yox, başlanğıc mövqeni bilməməyimizdədir. Trayektoriyalar simmetriya oxunu keçmir: ekranın yuxarı yarısına düşən hissəcik yuxarı yarıqdan keçib.",
  });
  const cv = h("canvas", { style: "height:380px", role: "img", "aria-label": "İki yarıqdan sonra Bom trayektoriyaları" });
  ui.body.append(cv);
  const sN = slider("Trayektoriya sayı", { min: 10, max: 120, step: 10, value: S.n }, (v) => { S.n = v; compute(); });
  ui.controls.append(button("Yeni başlanğıclar", () => { S.seed = (Math.random() * 1e9) | 0; compute(); }));
  ui.more.append(h("div", { class: "controls" }, sN.el));
  const r = { n: stat("Trayektoriya"), e: stat("Ekrana düşən (histoqram)", "b"), x: stat("Oxu keçən", "l", "oxu keçən trayektoriya: həmişə 0") };
  ui.readout.append(r.e.el, r.x.el);
  ui.more.append(h("div", { class: "readout" }, r.n.el));

  function compute() {
    const rnd = mulberry32(S.seed);
    S.lines = Array.from({ length: S.n }, () => trajectory(startY(rnd), 600));
    S.ends = Array.from({ length: 1200 }, () => trajectory(startY(rnd), 250).at(-1));
    S.crossings = S.lines.filter((l) => l.some((y) => Math.sign(y) !== Math.sign(l[0]))).length;
    draw();
  }

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), side = Math.min(150, w * 0.24), W = w - side - 8, ymax = 6;
    const X = (i, n) => 8 + (i / n) * (W - 16), Y = (y) => H / 2 - (y / ymax) * (H / 2 - 12);
    g.clearRect(0, 0, w, H);
    // background: |ψ(y,t)|², each time column scaled to its own maximum — the fringes forming
    const iw = Math.max(2, Math.round(W - 16)), ih = Math.round(H), img = g.createImageData(iw, ih), rgb = hexRgb(t.laplas);
    for (let i = 0; i < iw; i++) {
      const tt = (i / (iw - 1)) * PAR.T, col = new Float64Array(ih);
      let mx = 0;
      for (let j = 0; j < ih; j++) { const y = ((H / 2 - j) / (H / 2 - 12)) * ymax; col[j] = field(y, tt).rho; if (col[j] > mx) mx = col[j]; }
      for (let j = 0; j < ih; j++) { const k = (j * iw + i) * 4; img.data[k] = rgb[0]; img.data[k + 1] = rgb[1]; img.data[k + 2] = rgb[2]; img.data[k + 3] = 130 * (col[j] / mx) ** 0.8; }
    }
    const off = document.createElement("canvas"); off.width = iw; off.height = ih; off.getContext("2d").putImageData(img, 0, 0);
    g.drawImage(off, 8, 0, iw, ih);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(8, H / 2); g.lineTo(W, H / 2); g.stroke(); g.setLineDash([]);
    g.fillStyle = t.ink3; g.fillRect(4, 0, 3, H); // barrier
    g.strokeStyle = t.laplas; g.lineWidth = 0.9; g.globalAlpha = 0.75;
    for (const l of S.lines) { g.beginPath(); l.forEach((y, i) => (i ? g.lineTo(X(i, l.length - 1), Y(y)) : g.moveTo(X(0, 1), Y(y)))); g.stroke(); }
    g.globalAlpha = 1; g.fillStyle = t.born;
    for (const l of S.lines) { g.beginPath(); g.arc(X(0, 1), Y(l[0]), 1.8, 0, 7); g.fill(); g.beginPath(); g.arc(W - 8, Y(l.at(-1)), 1.8, 0, 7); g.fill(); }
    // right panel: histogram of endpoints (Born dots) + |ψ(y,T)|² (Laplas line)
    const x0 = W + 8, bins = 70, cnt = new Array(bins).fill(0);
    for (const y of S.ends) { const b = Math.floor(((y + ymax) / (2 * ymax)) * bins); if (b >= 0 && b < bins) cnt[b]++; }
    const cmax = Math.max(...cnt, 1), bh = (H - 24) / bins;
    g.globalAlpha = 0.8;
    cnt.forEach((c, b) => { const yb = Y(-ymax + ((b + 0.5) / bins) * 2 * ymax); g.fillRect(x0, yb - bh / 2 + 0.5, (c / cmax) * (side - 14), Math.max(1, bh - 1)); });
    g.globalAlpha = 1;
    const rh = []; for (let k = 0; k <= 200; k++) { const y = -ymax + (k / 200) * 2 * ymax; rh.push([y, field(y, PAR.T).rho]); }
    const rmax = Math.max(...rh.map((p) => p[1]));
    g.strokeStyle = t.laplas; g.lineWidth = 1.4; g.beginPath();
    rh.forEach(([y, v], k) => { const X2 = x0 + (v / rmax) * (side - 14); k ? g.lineTo(X2, Y(y)) : g.moveTo(X2, Y(y)); }); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3;
    g.fillText("YARIQLAR", 12, 14); g.fillText("EKRAN", x0, 14);
    r.n.set(fmtInt(S.lines.length)); r.e.set(fmtInt(S.ends.length)); r.x.set(fmtInt(S.crossings));
  }
  const life = lifecycle(el, draw);
  compute();
  return { destroy: () => life.stop() };
}
