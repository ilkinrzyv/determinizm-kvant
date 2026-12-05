// Double slit in the frame's own pixels (1920×1080). Schematic scale: λ is drawn hugely magnified (the book's
// electrons: λ ≈ 50 pm, d ≈ 4 µm), but inside the drawing the physics is exact for that geometry:
// - incoming wave from the source: ψ_in = e^{ikr}/√r (2D);
// - each slit = M Huygens points: ψ_s(P) = Σ_j ψ_in(Q_j) · e^{ikρ}/√ρ · (1 + cos θ)/2 (Kirchhoff obliquity);
// - screen without path information: I = |ψ₁ + ψ₂|²; with a which-path detector: I = |ψ₁|² + |ψ₂|²
//   (the reading "slit s" has probability ∝ |ψ_s|², so each electron lands by |ψ_s|² of its slit);
// - electrons: every hit is drawn from I (Born rule) with a seeded PRNG; bullets: straight lines through one slit.
// Checks in test/model.test.mjs: bright fringes where r₂ − r₁ = mλ, dark ones where it is (m + ½)λ; no fringes
// with the detector; the 10 000 sampled hits follow I.
// Plain TypeScript, no imports: Node runs it directly in the test (type stripping).

export const YC = 680;
export const TOP = 370;
export const BOT = 990;
export const SRC_X = 240;
export const BAR_X = 760;
export const SCR_X = 1380;
export const SCR_W = 70;
export const PLOT_X = 1490;
export const PLOT_W = 290;
export const LAMBDA = 32;
export const D = 160; // slit separation (centre to centre)
export const A = 32; // slit width
export const K = (2 * Math.PI) / LAMBDA;
export const SLITS = [YC - D / 2, YC + D / 2];
const M = 9;

const huygens = SLITS.map((c) =>
  Array.from({ length: M }, (_, j) => {
    const y = c + ((j + 0.5) / M - 0.5) * A;
    const r = Math.hypot(BAR_X - SRC_X, y - YC);
    return { y, re: Math.cos(K * r) / Math.sqrt(r), im: Math.sin(K * r) / Math.sqrt(r) };
  }),
);

/** [Re ψ₁, Im ψ₁, Re ψ₂, Im ψ₂] at a point behind the barrier (x > BAR_X). */
export function psi(x: number, y: number): number[] {
  const out = [0, 0, 0, 0];
  for (let s = 0; s < 2; s++) {
    for (const q of huygens[s]) {
      const dx = x - BAR_X;
      const rho = Math.hypot(dx, y - q.y);
      const f = (1 + dx / rho) / 2 / Math.sqrt(rho);
      const c = Math.cos(K * rho) * f;
      const sn = Math.sin(K * rho) * f;
      out[2 * s] += q.re * c - q.im * sn;
      out[2 * s + 1] += q.re * sn + q.im * c;
    }
  }
  return out;
}

/** Path difference r₂ − r₁ from the two slit centres. */
export const pathDiff = (x: number, y: number) =>
  Math.hypot(x - BAR_X, y - SLITS[1]) - Math.hypot(x - BAR_X, y - SLITS[0]);

// The screen, one sample per pixel row (y = TOP + i + ½).
export const NS = BOT - TOP;
export const screenY = (i: number) => TOP + i + 0.5;
function screenArrays() {
  const coh = new Float64Array(NS);
  const wp = new Float64Array(NS);
  const p1 = new Float64Array(NS);
  const p2 = new Float64Array(NS);
  for (let i = 0; i < NS; i++) {
    const [a, b, c, d] = psi(SCR_X, screenY(i));
    p1[i] = a * a + b * b;
    p2[i] = c * c + d * d;
    coh[i] = (a + c) ** 2 + (b + d) ** 2;
    wp[i] = p1[i] + p2[i];
  }
  return { coh, wp, p1, p2 };
}
export const SCREEN = screenArrays();

// Bullets: straight line from the gun through a point of one slit; small jitter σ.
export const MAG = (SCR_X - SRC_X) / (BAR_X - SRC_X);
export const BULLET_SIGMA = 8;
const erf = (x: number) => {
  const t = 1 / (1 + 0.3275911 * Math.abs(x));
  const y = 1 - (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t) * Math.exp(-x * x);
  return x < 0 ? -y : y;
};
/** Density of bullet hits from slit s (uniform image of the slit, blurred by σ); integrates to 1. */
export function bulletDensity(y: number, s: number) {
  const c = YC + (SLITS[s] - YC) * MAG;
  const half = (A * MAG) / 2;
  const z = (v: number) => (1 + erf(v / (BULLET_SIGMA * Math.SQRT2))) / 2;
  return (z(y - c + half) - z(y - c - half)) / (2 * half);
}

// Seeded randomness (same generator as sims/lib/core.js).
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const gauss = (rnd: () => number) => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());

function cdf(arr: Float64Array) {
  const c = new Float64Array(arr.length + 1);
  for (let i = 0; i < arr.length; i++) c[i + 1] = c[i] + arr[i];
  return c;
}
function sampleY(rnd: () => number, c: Float64Array) {
  const u = rnd() * c[c.length - 1];
  let lo = 0;
  let hi = c.length - 1;
  while (hi - lo > 1) {
    const m = (lo + hi) >> 1;
    if (c[m] <= u) lo = m;
    else hi = m;
  }
  return TOP + lo + (u - c[lo]) / (c[lo + 1] - c[lo] || 1);
}

export type Kind = "gun" | "coh" | "wp";
export type Hit = { y: number; v: number; side: number; ySlit: number };
const CDF = { coh: cdf(SCREEN.coh), p1: cdf(SCREEN.p1), p2: cdf(SCREEN.p2) };
const P1_SHARE = CDF.p1[NS] / (CDF.p1[NS] + CDF.p2[NS]);

/** n hits on the screen: y (px), v (0…1 across the screen band), side (slit, or −1 when unknown). */
export function makeHits(kind: Kind, n: number, seed: number): Hit[] {
  const rnd = mulberry32(seed);
  const out: Hit[] = [];
  while (out.length < n) {
    if (kind === "coh") {
      out.push({ y: sampleY(rnd, CDF.coh), v: rnd(), side: -1, ySlit: 0 });
    } else if (kind === "wp") {
      const side = rnd() < P1_SHARE ? 0 : 1;
      out.push({ y: sampleY(rnd, side ? CDF.p2 : CDF.p1), v: rnd(), side, ySlit: SLITS[side] });
    } else {
      const side = rnd() < 0.5 ? 0 : 1;
      const ySlit = SLITS[side] + (rnd() - 0.5) * A;
      const y = YC + (ySlit - YC) * MAG + BULLET_SIGMA * gauss(rnd);
      const v = rnd();
      if (y > TOP + 1 && y < BOT - 1) out.push({ y, v, side, ySlit });
    }
  }
  return out;
}

/** Arrival times (s) of n hits for a count curve count(t) that grows from 0. */
export function arrivals(count: (t: number) => number, n: number, tEnd: number) {
  const out = new Float64Array(n).fill(Infinity);
  let i = 0;
  for (let t = 0; t <= tEnd && i < n; t += 1 / 600) {
    while (i < n && count(t) >= i + 1) out[i++] = t;
  }
  return out;
}

/** Points (x, y) behind the barrier where r₂ − r₁ = delta: bright line for mλ, dark line for (m + ½)λ. */
export function fringeLine(delta: number, steps = 60) {
  const pts: [number, number][] = [];
  for (let k = 0; k <= steps; k++) {
    const x = BAR_X + 6 + ((SCR_X - BAR_X - 6) * k) / steps;
    let lo = TOP;
    let hi = BOT;
    const f = (y: number) => pathDiff(x, y) - delta; // decreasing in y
    if (f(lo) < 0 || f(hi) > 0) continue;
    for (let it = 0; it < 40; it++) {
      const m = (lo + hi) / 2;
      if (f(m) > 0) lo = m;
      else hi = m;
    }
    pts.push([x, (lo + hi) / 2]);
  }
  return pts;
}
