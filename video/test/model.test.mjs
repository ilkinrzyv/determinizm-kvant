// Physics checks for the double-slit video (src/iki-yariq/model.ts): node --test test/
import test from "node:test";
import assert from "node:assert/strict";
import { SCREEN, NS, screenY, pathDiff, SCR_X, LAMBDA, YC, makeHits, bulletDensity, TOP, BOT } from "../src/iki-yariq/model.ts";

const at = (arr, y) => arr[Math.min(NS - 1, Math.max(0, Math.round(y - TOP - 0.5)))];
// screen row where r₂ − r₁ = delta (path difference decreases down the screen)
const rowFor = (delta) => {
  let lo = TOP, hi = BOT;
  for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (pathDiff(SCR_X, m) > delta) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
const localMax = (arr, y, r = 12) => {
  let best = y, v = -1;
  for (let yy = y - r; yy <= y + r; yy++) { const a = at(arr, yy); if (a > v) { v = a; best = yy; } }
  return best;
};

// The sinc² envelope pulls each maximum a few px towards the centre (spacing ≈ 125 px): allow 6 px.
test("bright fringes where r₂ − r₁ = mλ, within 6 px", () => {
  for (const m of [-2, -1, 0, 1, 2]) {
    const y = rowFor(m * LAMBDA);
    assert.ok(Math.abs(localMax(SCREEN.coh, y) - y) <= 6, `m = ${m}: max at ${localMax(SCREEN.coh, y)}, expected ${y}`);
  }
});

// Off axis the two slits are at different distances, so ψ₁ and ψ₂ differ a little and a dark fringe keeps a little
// light: require less than 15% of the brighter neighbouring maximum.
test("dark fringes where r₂ − r₁ = (m + ½)λ", () => {
  for (const m of [-2, -1, 0, 1]) {
    const y = rowFor((m + 0.5) * LAMBDA);
    let min = Infinity;
    for (let yy = y - 3; yy <= y + 3; yy++) min = Math.min(min, at(SCREEN.coh, yy));
    const peak = Math.max(at(SCREEN.coh, localMax(SCREEN.coh, rowFor(m * LAMBDA))), at(SCREEN.coh, localMax(SCREEN.coh, rowFor((m + 1) * LAMBDA))));
    assert.ok(min / peak < 0.15, `m + ½ = ${m + 0.5}: ${min / peak}`);
  }
});

test("five bright fringes on the screen, the side ones dimmer", () => {
  let n = 0;
  for (let i = 1; i < NS - 1; i++) if (SCREEN.coh[i] > SCREEN.coh[i - 1] && SCREEN.coh[i] >= SCREEN.coh[i + 1] && SCREEN.coh[i] > 0.05 * at(SCREEN.coh, YC)) n++;
  assert.equal(n, 5);
  assert.ok(at(SCREEN.coh, rowFor(2 * LAMBDA)) < 0.9 * at(SCREEN.coh, YC));
});

test("which-path detector: the sum |ψ₁|² + |ψ₂|² has no fringes", () => {
  const c = at(SCREEN.wp, YC), d = at(SCREEN.wp, rowFor(LAMBDA / 2));
  assert.ok(d / c > 0.8, `dark fringe position keeps ${d / c} of the centre`);
  let wiggles = 0;
  for (let i = 1; i < NS - 1; i++) if (SCREEN.wp[i] > SCREEN.wp[i - 1] && SCREEN.wp[i] > SCREEN.wp[i + 1]) wiggles++;
  assert.ok(wiggles <= 2, `local maxima: ${wiggles}`);
});

test("10 000 sampled electrons follow |ψ|² (Born rule): bins within 5σ", () => {
  const hits = makeHits("coh", 10000, 1989), NB = 31, cnt = new Array(NB).fill(0), exp = new Array(NB).fill(0);
  for (const h of hits) cnt[Math.min(NB - 1, Math.floor(((h.y - TOP) / NS) * NB))]++;
  let Z = 0;
  for (let i = 0; i < NS; i++) { exp[Math.floor((i / NS) * NB)] += SCREEN.coh[i]; Z += SCREEN.coh[i]; }
  for (let b = 0; b < NB; b++) {
    const e = (exp[b] / Z) * 10000;
    assert.ok(Math.abs(cnt[b] - e) <= 5 * Math.sqrt(e + 1), `bin ${b}: ${cnt[b]} vs ${e.toFixed(1)}`);
  }
});

test("bullets: one hump behind each slit, the density integrates to 1", () => {
  let s = 0;
  for (let y = -500; y < 2000; y += 0.5) s += bulletDensity(y, 0) * 0.5;
  assert.ok(Math.abs(s - 1) < 1e-3, `∫ = ${s}`);
  const hits = makeHits("gun", 2000, 7);
  const mid = hits.filter((h) => Math.abs(h.y - YC) < 40).length;
  assert.ok(mid / hits.length < 0.02, `between the humps: ${mid}`);
  assert.ok(hits.every((h) => h.side === (h.y > YC ? 1 : 0)), "each bullet lands behind its own slit");
});

test("screen rows are pixel centres", () => assert.equal(screenY(0), TOP + 0.5));
