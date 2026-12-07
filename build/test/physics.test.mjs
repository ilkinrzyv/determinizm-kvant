// Physics checks for sims/*.js: every tool must reproduce the numbers its section states.
//   cd build && npm test
import test from "node:test";
import assert from "node:assert/strict";
import { mulberry32 } from "../../sims/lib/core.js";
import * as chsh from "../../sims/chsh.js";
import * as born from "../../sims/born.js";
import * as slit from "../../sims/iki-yariq.js";
import * as xaos from "../../sims/xaos.js";
import * as pm from "../../sims/peres-mermin.js";
import * as bom from "../../sims/bom.js";
import * as modlin from "../../sims/modlin.js";
import * as movqe from "../../sims/movqe.js";
import * as matris from "../../sims/matris-2x2.js";
import * as dord from "../../sims/dord-yol.js";
import * as xerite from "../../sims/xerite.js";
import * as decay from "../../sims/parcalanma.js";
import * as norton from "../../sims/norton.js";
import * as blox from "../../sims/blox.js";
import * as hup from "../../sims/qeyri-mueyyenlik.js";
import * as korr from "../../sims/korrelyasiya.js";
import * as dek from "../../sims/dekogerensiya.js";
import * as laplas from "../../sims/laplas.js";
import * as dun from "../../sims/dunyalar.js";
import * as tez from "../../sims/tezlik.js";
import * as tarix from "../../sims/tarix.js";
import * as lor from "../../sims/lorenz.js";
import * as sg from "../../sims/stern-gerlax.js";
import * as ikili from "../../sims/ikili.js";
import * as olcme from "../../sims/olcme.js";
import * as pisik from "../../sims/pisik.js";
import * as epr from "../../sims/epr.js";
import * as eks from "../../sims/eksperimentler.js";
import * as eve from "../../sims/everett.js";
import * as grw from "../../sims/grw.js";
import * as retro from "../../sims/retro.js";
import * as cedvel from "../../sims/cedvel.js";
import * as ekv from "../../sims/ekvivalentlik.js";
import * as irade from "../../sims/irade.js";
import * as zaman from "../../sims/zaman.js";
import * as demon from "../../sims/demon-taleyi.js";
import * as uc from "../../sims/uc-seviyye.js";
import * as arq from "../../sims/arqument.js";
import { readdirSync, readFileSync } from "node:fs";

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b} (±${tol})`);

test("5.3 CHSH: every local table gives |s(λ)| = 2", () => {
  assert.equal(chsh.STRATEGIES.length, 16);
  for (const t of chsh.STRATEGIES) assert.equal(Math.abs(chsh.sLambda(...t)), 2);
});

test("5.3 CHSH: quantum S = 2√2 ≈ 2,83 at 0°, 90°, 45°, 135° (text, step 5)", () => {
  const S = chsh.theoryS({ mode: "quantum", angles: [0, 90, 45, 135] });
  near(S, 2 * Math.SQRT2, 1e-12, "S_QM");
  assert.equal(S.toFixed(2), "2.83");
  near(chsh.Eqm(0, 45), -Math.SQRT1_2, 1e-12, "E(a,b) = −√2/2");
});

test("5.3 CHSH: sampled local mixtures stay ≤ 2, quantum and superdeterministic reach ~2,83", () => {
  const go = (cfg) => chsh.estimate(chsh.run(chsh.emptyStats(), cfg, mulberry32(7), 200000)).S;
  const angles = [0, 90, 45, 135];
  assert.ok(go({ mode: "local", randomLambda: true, table: [1, 1, 1, 1], angles }) < 2.05);
  assert.equal(go({ mode: "local", randomLambda: false, table: [1, -1, 1, 1], angles }), 2);
  near(go({ mode: "quantum", angles }), 2 * Math.SQRT2, 0.03, "quantum sample");
  near(go({ mode: "superdet", angles }), 2 * Math.SQRT2, 0.03, "superdeterministic sample");
});

test("5.7 no signalling: Bob's P(+1) does not depend on Alice's setting", () => {
  const st = chsh.run(chsh.emptyStats(), { mode: "quantum", angles: [0, 90, 45, 135] }, mulberry32(3), 200000);
  near(st.bobPlus[0] / st.bobN[0], 0.5, 0.01, "P(+1|a)");
  near(st.bobPlus[1] / st.bobN[1], 0.5, 0.01, "P(+1|a′)");
});

test("3.4 Born: P(↑) = |α|², 50 % at α = β = 1/√2, frequency → |α|²", () => {
  near(born.probUp(45), 0.5, 1e-12, "45°");
  near(born.probUp(30), 0.75, 1e-12, "30°");
  near(born.probUp(30) + Math.sin(Math.PI / 6) ** 2, 1, 1e-12, "|α|²+|β|²");
  near(born.measure(mulberry32(9), 30, 100000) / 100000, 0.75, 0.01, "frequency");
});

test("3.8 double slit: fringes every λL/d, contrast √(1 − D²) measured from dots, bullets add P₁ + P₂", () => {
  const p = { d: 4, a: 0.8, D: 0 };
  near(slit.intensity(0, p), 1, 1e-12, "centre");
  near(slit.intensity(1 / (2 * p.d), p), 0, 1e-12, "first dark fringe at 1/(2d)");
  assert.ok(slit.intensity(1 / p.d, p) > 0.5, "next bright fringe at 1/d");
  const full = { ...p, D: 1 };
  assert.ok(slit.intensity(1 / (2 * p.d), full) > 0.9 * slit.intensity(0, full), "no dark fringe with full which-path information");
  near(slit.fringeUm(4), 12.5, 1e-12, "λL/d = 12,5 µm at d = 4 µm");
  near(slit.visibility(0), 1, 1e-12, "V(0)"); near(slit.visibility(0.6), 0.8, 1e-12, "V(0,6)"); near(slit.visibility(1), 0, 1e-12, "V(1)");
  for (const D of [0, 0.6, 1]) {
    const rnd = mulberry32(5), us = new Float64Array(40000);
    let left = 0;
    for (let i = 0; i < us.length; i++) { const [u, side] = slit.sample(rnd, { ...p, D }); us[i] = u; left += side === 0; }
    near(slit.measureV(us, us.length, p), slit.visibility(D), 0.03, `measured contrast at D = ${D}`);
    near(left / us.length, 0.5, 0.01, "detector reading is left half the time");
  }
  const rnd = mulberry32(7), c = slit.bulletGeom(p).c; let mid = 0, hump = 0;
  for (let i = 0; i < 20000; i++) { const [u] = slit.sample(rnd, p, "g"); if (Math.abs(u) < 0.02) mid++; if (Math.abs(Math.abs(u) - c) < 0.02) hump++; }
  assert.ok(mid < hump / 10, `bullets: a hump behind each slit (${hump}), none between (${mid})`);
  near(slit.bullets(0.1, p), slit.bullets(0.1, p, 0) + slit.bullets(0.1, p, 1), 1e-12, "P₁₂ = P₁ + P₂");
});

test("1.4 chaos: deterministic, energy conserved, 10⁻⁶ grows past 0,1 rad within 20 s", () => {
  const a = xaos.advance(xaos.start(150), 5), b = xaos.advance(xaos.start(150), 5);
  assert.deepEqual(a, b);
  const s0 = xaos.start(150);
  near(xaos.energy(xaos.advance(s0, 20)), xaos.energy(s0), 1e-4, "energy");
  let p = xaos.start(150), q = xaos.start(150, 1e-6), t = 0, hit = null;
  while (t < 20 && hit == null) { p = xaos.advance(p, 0.1); q = xaos.advance(q, 0.1); t += 0.1; if (xaos.gap(p, q) > 0.1) hit = t; }
  assert.ok(hit != null && hit < 20, `horizon ${hit}`);
});

test("5.6 Peres–Mermin: no ±1 assignment meets all six constraints", () => {
  assert.deepEqual(pm.bruteForce(), { best: 5, perfect: 0 });
});

test("6.2 Bohm: trajectories never cross y = 0; endpoints follow |ψ(y,T)|²", () => {
  const rnd = mulberry32(11);
  const ends = [];
  for (let i = 0; i < 300; i++) {
    const l = bom.trajectory(bom.startY(rnd), 400);
    assert.ok(l.every((y) => Math.sign(y) === Math.sign(l[0])), "crossed the axis");
    ends.push(l.at(-1));
  }
  // compare ⟨|y|⟩ of endpoints with the |ψ(y,T)|² prediction
  let num = 0, den = 0;
  for (let y = -40; y <= 40; y += 0.01) { const r = bom.field(y, bom.PAR.T).rho; num += Math.abs(y) * r; den += r; }
  const mean = ends.reduce((s, y) => s + Math.abs(y), 0) / ends.length;
  near(mean, num / den, 0.08 * (num / den), "⟨|y|⟩ at the screen");
});

test("4.3 Maudlin: two of three exits deterministic", () => {
  const det = ["A", "B", "C"].filter((k) => modlin.EXITS[k].tone === "l");
  assert.deepEqual(det, ["A", "C"]);
});

test("8 position chooser: majority decides, 2:2 is open", () => {
  assert.equal(movqe.verdict(["A", "A", "B", "A"]), "A");
  assert.equal(movqe.verdict(["B", "B", "A", "B"]), "B");
  assert.equal(movqe.verdict(["A", "B", "A", "B"]), "=");
  assert.equal(movqe.verdict(["A", null, "A", "A"]), null);
});

test("1.4 matrix: the five systems of the table fill all four cells (figure 1)", () => {
  const at = Object.fromEntries(matris.SYSTEMS.map((s) => [s.label, matris.cellOf(s)]));
  assert.deepEqual(at, {
    "Planetlərin hərəkəti (qısa müddətdə)": 0, "Radioaktiv nümunə (milyardlarla atom)": 1,
    "Lorenz atmosferi (deterministik xaos)": 2, "Bom mexanikasında hissəcik": 2, "Tək atomun parçalanma anı": 3,
  });
  assert.deepEqual([...new Set(Object.values(at))].sort(), [0, 1, 2, 3]);
  near(matris.decayCurve(2, 2), 0.5, 1e-12, "one half-life");
});

test("5.5 four ways: all four assumptions kept → S ≤ 2, deterministic or stochastic; any one dropped → 2√2", () => {
  assert.equal(dord.maxS(new Set(), true), 2);
  assert.equal(dord.maxS(new Set(), false), 2);
  assert.equal(dord.PATHS.length, 4);
  for (const p of dord.PATHS) {
    const d = new Set([p.key]);
    assert.equal(dord.maxS(d).toFixed(2), "2.83");
    assert.equal(dord.exitOf(d), p);
  }
  assert.deepEqual(dord.PATHS.map((p) => p.theory), ["De Broyl–Bom", "Everett", "Superdeterminizm", "Retrokauzallıq"]);
});

test("6.8 map: positions follow the table's determinism and locality columns (figure 4)", () => {
  const at = Object.fromEntries(xerite.ROWS.map((r) => [r[0], xerite.place(r)]));
  assert.deepEqual(at, { "Everett": 0, "Superdeterminizm": 0, "Relyasion": 1, "De Broyl–Bom": 2, "GRW / CSL": 3,
    "Kopenhagen": -1, "QBism": -1, "Retrokauzal": -1 });
  for (const r of xerite.ROWS.filter((r) => xerite.place(r) === 0)) assert.match(r[1], /Tək nəticə|Ölçmə müstəqilliyi/);
  for (const r of xerite.ROWS) assert.ok(xerite.FIG[r[0]], r[0]);
});

test("1.4 decay: one atom is chance, the sample's half-life is precise", () => {
  near(decay.survive(1), 0.5, 1e-12, "2^(−t/T) at T");
  const rnd = mulberry32(4), one = decay.sample(rnd, 40000);
  const mean = one.reduce((a, v) => a + v, 0) / one.length;
  near(mean, 1 / Math.LN2, 0.03, "single-atom mean lifetime T/ln 2");
  near(decay.halfLife(decay.sample(mulberry32(5), 100000)), 1, 0.015, "median of 10⁵ atoms");
  const est = Array.from({ length: 300 }, (_, i) => decay.halfLife(decay.sample(mulberry32(100 + i), 1000)));
  const m = est.reduce((a, v) => a + v, 0) / est.length, sd = Math.sqrt(est.reduce((a, v) => a + (v - m) ** 2, 0) / est.length);
  near(sd, decay.halfLifeSigma(1000), 0.2 * decay.halfLifeSigma(1000), "σ of the half-life ~ 1/(ln 2·√N)");
});

test("2.3 Norton's dome: r = (t−T)⁴/144 and r = 0 both solve r″ = √r from the same start", () => {
  for (const T of [0, 1.5, 3]) for (const t of [T + 0.5, T + 2, T + 3]) {
    const e = 1e-3, num = (norton.r(t + e, T) - 2 * norton.r(t, T) + norton.r(t - e, T)) / (e * e);
    near(num, Math.sqrt(norton.r(t, T)), 1e-5, `r″ at T=${T}, t=${t}`);
    near(norton.rdd(t, T), Math.sqrt(norton.r(t, T)), 1e-12, "closed form");
  }
  assert.equal(norton.r(1, 2), 0); assert.ok(norton.r(4, 1) > 0); // same r(0)=0, v(0)=0, different futures
  near(norton.r(norton.EDGE, 0), 1, 1e-12, "rim at r = 1");
  const [, drop] = norton.dome(0.25), e = 1e-6, slope = (norton.dome(0.25 + e)[1] - drop) / e;
  near(slope, Math.sqrt(0.25), 1e-5, "sin θ = √s, so the pull along the surface is √r");
  assert.ok(Math.sqrt(1e-12) / 1e-12 > 1e5, "√r is not Lipschitz at 0");
});

test("3.3 Bloch: unitary, reversible, σz keeps |α|², σx flips ↑ → ↓ at ωt = π; z-measurement → |α|²", () => {
  const p0 = blox.fromAngles(Math.PI / 3);
  let p = p0;
  for (let i = 0; i < 5000; i++) p = blox.evolve(p, blox.AXES.x, 0.01);
  near(blox.norm2(p), 1, 1e-12, "norm");
  for (let i = 0; i < 5000; i++) p = blox.evolve(p, blox.AXES.x, -0.01);
  assert.ok(blox.dist(p, p0) < 1e-12, "back to ψ(0): " + blox.dist(p, p0));
  near(blox.pUp(blox.evolve(p0, blox.AXES.z, 2.7)), blox.pUp(p0), 1e-12, "σz precession keeps P(↑)");
  near(blox.pUp(blox.evolve([1, 0, 0, 0], blox.AXES.x, Math.PI)), 0, 1e-12, "σx: ↑ → ↓");
  near(blox.pUp(p0), 0.75, 1e-12, "θ = 60°: |α|² = cos² 30°");
  near(blox.bloch(p0)[2], 0.5, 1e-12, "Bloch z = |α|² − |β|²");
  const rnd = mulberry32(2); let up = 0; for (let i = 0; i < 100000; i++) if (rnd() < blox.pUp(p0)) up++;
  near(up / 100000, 0.75, 0.01, "Born frequency");
});

test("3.7 uncertainty: Gaussian Δx·Δp = ħ/2 for every width, other shapes more; samples agree", () => {
  for (const s of [0.5, 1, 2]) {
    const psi = hup.packet("qauss", s), dx = hup.spread(hup.X, hup.density(psi)), dp = hup.spread(hup.PG, hup.momentum(psi));
    near(dx, s, 0.01 * s, "Δx = σ"); near(dp, 1 / (2 * s), 0.01 / s, "Δp = 1/(2σ)"); near(dx * dp, 0.5, 0.005, "minimum");
  }
  for (const sh of ["cirp", "iki"]) {
    const psi = hup.packet(sh, 1); assert.ok(hup.spread(hup.X, hup.density(psi)) * hup.spread(hup.PG, hup.momentum(psi)) > 0.6, sh);
  }
  const psi = hup.packet("qauss", 1), rnd = mulberry32(6);
  const xs = hup.draws(rnd, hup.X, hup.density(psi), 20000), ps = hup.draws(rnd, hup.PG, hup.momentum(psi), 20000);
  near(hup.sd(xs) * hup.sd(ps), 0.5, 0.02, "sampled product");
});

test("5.3 correlation: E = −cos θ vs the local model; local S(β) ≤ 2, quantum S(45°) = 2√2", () => {
  for (const d of [0, 90, 180]) near(korr.Eloc(0, d), chsh.Eqm(0, d), 1e-12, `agree at ${d}°`);
  near(korr.Eloc(0, 45), -0.5, 1e-12, "local E(45°)");
  for (let b = 0; b <= 180; b += 1) assert.ok(korr.S(korr.Eloc, b) <= 2 + 1e-12, `local S(${b}°)`);
  near(korr.S(chsh.Eqm, 45), 2 * Math.SQRT2, 1e-12, "quantum S at β = 45°");
  near(korr.sampleE(mulberry32(3), korr.localPair, 0, 60, 100000), korr.Eloc(0, 60), 0.01, "sampled local model");
});

test("4.4 decoherence: off-diagonal decays as cosᵏ φ, diagonal fixed, purity → |α|⁴ + |β|⁴", () => {
  const r0 = dek.rho(0.5, 0, 0.3), r = dek.rho(0.5, 30, 0.3);
  near(dek.visibility(r0), 1, 1e-12, "full fringes at k = 0");
  near(r[0][1], 0.5 * Math.cos(0.3) ** 30, 1e-12, "cos^k");
  assert.deepEqual([r[0][0], r[1][1]], [0.5, 0.5]);
  near(dek.purity(r0), 1, 1e-12, "pure at k = 0");
  near(dek.purity(dek.rho(0.7, 2000, 0.3)), 0.7 ** 2 + 0.3 ** 2, 1e-9, "mixture");
  near(dek.hitX(0.5, 1, 3), 1.5, 1e-4, "inverse CDF midpoint (a dark fringe: F is flat there)");
  const rnd = mulberry32(1); let dark = 0, bright = 0;
  for (let i = 0; i < 20000; i++) { const x = dek.hitX(rnd(), 1) % 1; if (Math.abs(x - 0.5) < 0.05) dark++; if (x < 0.05 || x > 0.95) bright++; }
  assert.ok(dark < bright / 20, `dark ${dark} vs bright ${bright}`);
});

test("1.1 Laplace: reversible to round-off, speed conserved, 10⁻⁹ of ignorance grows past 0,1", () => {
  const rnd = mulberry32(1), ps = laplas.start(rnd), gh = laplas.perturb(ps, 1e-9, rnd);
  for (const p of ps) {
    const q = laplas.advance(p, 6), back = laplas.reverse(laplas.advance(laplas.reverse(q), 6));
    assert.ok(Math.hypot(back[0] - p[0], back[1] - p[1]) < 1e-9, "returns to start");
    near(Math.hypot(q[2], q[3]), laplas.SPEED, 1e-12, "speed");
  }
  const err = Math.max(...ps.map((p, k) => { const a = laplas.advance(p, 12), b = laplas.advance(gh[k], 12); return Math.hypot(a[0] - b[0], a[1] - b[1]); }));
  assert.ok(err > 0.1, "demon's error " + err);
});

test("1.2 worlds: same state at t₀ → same everywhere (deterministic), branching (stochastic)", () => {
  const rnd = mulberry32(2), j0 = 20;
  const d = [0, 1, 2].map(() => dun.world("det", j0, 0.6, 0.9, rnd)), s = [0, 1].map(() => dun.world("sto", j0, 0.6, 0.9, rnd));
  assert.equal(dun.maxGap(d[0], d[1]), 0); assert.equal(dun.maxGap(d[0], d[2]), 0);
  assert.equal(s[0][j0], s[1][j0]); assert.ok(dun.maxGap(s[0], s[1]) > 0);
});

test("1.6 frequency: running frequency → ½ within a few σ = 1/(2√n)", () => {
  const f = tez.series(mulberry32(7), 100000);
  near(f[99999], 0.5, 0.01, "after 10⁵");
  for (const n of [100, 1000, 10000, 100000]) assert.ok(Math.abs(f[n - 1] - 0.5) < 4 * tez.sigma(n), `n = ${n}: ${f[n - 1]}`);
  assert.equal(tez.TABLE.length, 5);
});

test("2 timeline: dated items in order within each era, ends in 1935", () => {
  for (let e = 0; e < tarix.ERAS.length; e++) {
    const ys = tarix.ITEMS.filter((it) => it[0] === e && it[2] != null).map((it) => it[2]);
    assert.deepEqual(ys, [...ys].sort((a, b) => a - b), tarix.ERAS[e]);
  }
  assert.equal(tarix.ITEMS.at(-1)[2], 1935);
});

test("2.3 Lorenz: deterministic, largest Lyapunov exponent ≈ 0,9", () => {
  assert.deepEqual(lor.run([1, 1, 1], 3), lor.run([1, 1, 1], 3));
  const l = lor.lyapunov([1, 1, 1], 200);
  assert.ok(l > 0.75 && l < 1.05, "λ = " + l);
});

test("3 Stern–Gerlach: cos²(θ/2); z → z repeats; z → x → z gives ½", () => {
  near(sg.probs("z", 60)[0], 0.75, 1e-12, "θ = 60°");
  assert.deepEqual(sg.probs("zz", 60).slice(1), [1]);
  assert.deepEqual(sg.probs("zxz", 60).slice(1), [0.5, 0.5]);
  const run = (mode, n = 100000) => { const rnd = mulberry32(3), c = { up: 0, down: 0, blocked: 0 }; for (let i = 0; i < n; i++) { const [k, s] = sg.particle(rnd, sg.probs(mode, 60)); if (k < sg.MODES[mode].length) c.blocked++; else s > 0 ? c.up++ : c.down++; } return c; };
  const a = run("z"); near(a.up / (a.up + a.down), 0.75, 0.01, "one magnet");
  const b = run("zz"); assert.equal(b.down, 0);
  const c = run("zxz"); near(c.up / (c.up + c.down), 0.5, 0.01, "z → x → z"); near((c.up + c.down) / 100000, 0.75 * 0.5, 0.01, "survivors");
});

test("3.6 dual theory: U gives cos²(φ/2), R jumps and repeats, frequency → cos²(φ/2)", () => {
  near(ikili.pUp(Math.PI / 3), 0.75, 1e-12, "φ = 60°");
  const rnd = mulberry32(8); let up = 0;
  for (let i = 0; i < 100000; i++) { const m = ikili.measureAt(rnd, Math.PI / 3); if (m.up) up++; const again = ikili.measureAt(rnd, m.phi); assert.equal(again.up, m.up); }
  near(up / 100000, 0.75, 0.01, "Born");
  assert.equal(ikili.TABLE.length, 5);
});

test("4.1 measurement: linear U entangles; pointer weights |α|², |β|², none definite", () => {
  const a = Math.sqrt(0.3), b = Math.sqrt(0.7), lin = olcme.U(olcme.prepare(a, b));
  const sum = olcme.U(olcme.prepare(a, 0)).map((v, i) => v + olcme.U(olcme.prepare(0, b))[i]);
  assert.deepEqual(lin, sum);
  const P = olcme.pointer(lin);
  near(P[0], 0, 1e-12, "G₀ empty"); near(P[1], 0.3, 1e-12, "G↑"); near(P[2], 0.7, 1e-12, "G↓");
  near(lin.reduce((s, v) => s + v * v, 0), 1, 1e-12, "norm");
});

test("4.2 cat: p(t) = 1 − 2^(−t/T); Bohm's hidden times give the same frequency; GRW 10²³ → 10⁻⁷ s", () => {
  near(pisik.pDead(1), 0.5, 1e-12, "one half-life");
  const rnd = mulberry32(5); let dead = 0; for (let i = 0; i < 100000; i++) if (pisik.hiddenDecay(rnd) < 1.5) dead++;
  near(dead / 100000, pisik.pDead(1.5), 0.01, "hidden decay times");
  near(pisik.grwTime(1e23), 1e-7, 1e-12, "10¹⁶ s / 10²³");
});

test("5.1 EPR: x_B = x_A and p_B = −p_A exactly, Alice's own outcome spread", () => {
  const rnd = mulberry32(2), ps = Array.from({ length: 20000 }, () => epr.pair(rnd));
  assert.ok(ps.every((c) => c.xA === c.xB && c.pA === -c.pB));
  const m = ps.reduce((s, c) => s + c.xA, 0) / ps.length, v = ps.reduce((s, c) => s + (c.xA - m) ** 2, 0) / ps.length;
  near(v, 1, 0.05, "x_A spread");
});

test("5.4 experiments: in time order; loopholes partly closed 1982, both closed 2015", () => {
  const ys = eks.ROWS.map((r) => r[0]); assert.deepEqual(ys, [...ys].sort((a, b) => a - b));
  assert.deepEqual(eks.status(0), { lok: 0, ask: 0 });
  assert.deepEqual(eks.status(1), { lok: 1, ask: 0 });
  assert.deepEqual(eks.status(3), { lok: 2, ask: 2 });
  assert.match(eks.ROWS.at(-1)[3], /Nobel/);
});

test("6.3 Everett: weights sum to 1; Born-weighted frequency p, branch counting ½", () => {
  for (const n of [1, 5, 9]) {
    const W = eve.weights(n, 0.3);
    near(W.reduce((a, b) => a + b, 0), 1, 1e-12, "Σ weights");
    near(eve.meanFreq(W, n), 0.3, 1e-12, "weighted mean");
    near(eve.meanFreq(eve.counts(n), n), 0.5, 1e-12, "counting branches");
  }
  assert.equal(eve.binom(9).reduce((a, b) => a + b, 0), 512);
});

test("6.4 GRW: 10¹⁶ s for one particle (~3·10⁸ years), 10⁻⁷ s for 10²³", () => {
  near(grw.tau(1) / grw.YEAR / 1e8, 3.17, 0.01, "hundreds of millions of years");
  near(grw.tau(1e23), 1e-7, 1e-15, "macroscopic device");
  const rnd = mulberry32(4); let s = 0; for (let i = 0; i < 100000; i++) s += grw.wait(rnd, 1e23);
  near(s / 100000 / 1e-7, 1, 0.02, "sampled mean");
});

test("6.7 retrocausality: A–B spacelike; the zigzag stays within light cones", () => {
  for (const d of [0.5, 1, 1.6]) {
    const E = retro.events(d);
    assert.equal(retro.kind(E.A, E.B), "spacelike");
    assert.ok(retro.links("retro", E).every(([a, b]) => retro.kind(a, b) === "timelike"));
    assert.ok(retro.links("nonlok", E).every(([a, b]) => retro.kind(a, b) === "spacelike"));
  }
});

test("6.8 table filter: deterministic 3, local 5, both = Everett and superdeterminism", () => {
  const names = (f) => cedvel.filter({ det: "all", loc: "all", col: "all", ...f }).map((r) => r[0]);
  assert.deepEqual(names({ det: "beli" }), ["De Broyl–Bom", "Everett", "Superdeterminizm"]);
  assert.equal(names({ loc: "lokal" }).length, 5);
  assert.deepEqual(names({ det: "beli", loc: "lokal" }), ["Everett", "Superdeterminizm"]);
  assert.equal(names({}).length, 8);
});

test("6.9 equivalence: Copenhagen sampler and Bohm endpoints reproduce the same |ψ(y,T)|²", () => {
  const rho = ekv.RHO, tot = rho.reduce((a, b) => a + b, 0), pred = rho.reduce((s, r, i) => s + (r * Math.abs(ekv.GRID[i])) / tot, 0);
  const rnd = mulberry32(12), kop = Array.from({ length: 20000 }, () => ekv.bornHit(rnd));
  near(kop.reduce((s, y) => s + Math.abs(y), 0) / kop.length, pred, 0.02 * pred, "Copenhagen ⟨|y|⟩");
  const bohm = Array.from({ length: 300 }, () => ekv.bohmHit(rnd, 300).at(-1));
  near(bohm.reduce((s, y) => s + Math.abs(y), 0) / bohm.length, pred, 0.08 * pred, "Bohm ⟨|y|⟩");
});

test("7.2 free will: rows sit where their own answers put them; Tegmark gap ≥ 10 orders", () => {
  for (const r of irade.ROWS) {
    const [row, col] = irade.cellOf(r);
    assert.equal(row, r[1] === "Bəli" ? 0 : 1);
    if (row === 1) assert.equal(irade.COLS[col], r[2]);
  }
  assert.equal(irade.gapOrders, 10);
});

test("7.3 time: growing block adds one event at a time; branching gives 2ᵏ futures", () => {
  let p = [0]; const rnd = mulberry32(1); for (let k = 0; k < 5; k++) p = zaman.grow(p, rnd);
  assert.equal(p.length, 6); assert.equal(zaman.futures(5), 32);
  assert.deepEqual(zaman.blockWorld(), zaman.blockWorld());
});

test("7.6 demon: six world pictures; GRW alone leaves only probabilities", () => {
  assert.equal(demon.ROWS.length, 6);
  assert.deepEqual(demon.ROWS.filter((r) => r[3] === "dots").map((r) => r[0]), ["GRW / CSL"]);
  assert.deepEqual(demon.ROWS.filter((r) => r[3] === "outside").map((r) => r[0]), ["De Broyl–Bom"]);
});

test("8 three levels and argument map: prices match 5.5; every cited section exists", () => {
  assert.deepEqual(uc.LEVELS.map((l) => l.status), ["möhkəm nəticə", "açıq sual", "determinizmin qiyməti"]);
  assert.deepEqual(uc.PRICES.length, dord.PATHS.length);
  assert.equal(arq.CLAIMS.length, 7); assert.equal(arq.PARTS.length, 3);
  for (const c of arq.CLAIMS) assert.ok(c[1].length > 20 && c[2].length > 20);
  const dir = new URL("../../book/", import.meta.url), heads = new Set();
  for (const f of readdirSync(dir).filter((n) => n.endsWith(".md"))) for (const m of readFileSync(new URL(f, dir), "utf8").matchAll(/^## (?:Addım )?(?:Əlavə )?([0-9A-C]\.[0-9]+)\./gm)) heads.add(m[1]);
  const cited = [arq.THESIS, ...arq.PARTS.flat(), ...arq.CLAIMS.flat(), ...uc.LEVELS.flatMap((l) => l.refs)].flatMap(arq.refsOf);
  for (const r of cited) assert.ok(heads.has(r), "missing section " + r);
});

test("every tool explains itself: question, steps or questions answered by the text, result", async () => {
  const dir = new URL("../../sims/", import.meta.url), book = new URL("../../book/", import.meta.url);
  const { fold } = await import("../../sims/lib/ui.js");
  const tools = readdirSync(dir).filter((n) => n.endsWith(".js")).map((n) => [n, readFileSync(new URL(n, dir), "utf8")]).filter(([, s]) => s.includes("frame(el"));
  assert.equal(tools.length, 38);
  for (const [n, s] of tools) {
    const a = s.indexOf("question:"), b = s.indexOf("\n", s.indexOf("result:", a));
    assert.ok(a > 0 && b > a, n + ": no guide");
    const guide = s.slice(a, b), rest = s.slice(0, a) + s.slice(b);
    const block = (k) => { const i = guide.indexOf(k + ": ["); return i < 0 ? "" : guide.slice(i, guide.indexOf("\n    ],", i)); };
    const steps = block("steps").split("\n").filter((l) => /^\s+"/.test(l));
    const asks = [...block("ask").matchAll(/^\s+\["([^"]+)", "([^"]+)", "([^"]+)"/gm)];
    assert.ok(steps.length >= 2 || asks.length >= 2, n + ": fewer than two steps or questions");
    // a question's answer is the dissertation's own sentence, in the book file of the section it names
    for (const [, q, quote, where] of asks) {
      const [st] = where.split(".");
      const file = readdirSync(book).find((f) => (/^\d$/.test(st) ? f.includes(`-addim${st}-`) : f.includes(st === "C" ? "elave-c" : "elaveler")));
      assert.ok(file, `${n}: «${q}» names no section`);
      const md = readFileSync(new URL(file, book), "utf8").replace(/\*+/g, "");
      assert.ok(fold(md).includes(fold(quote)), `${n}: the answer to «${q}» is not a sentence of ${file}`);
    }
    assert.ok(!/»[a-zəıöüğşç]/i.test(guide), n + ": a suffix glued to a control name");
    const views = [...guide.matchAll(/^\s+\[[^,\n]+, "([^"]+)", "/gm)].map((m) => m[1]); // the switch's own buttons
    for (const [, label] of guide.matchAll(/«([^»]+)»/g)) assert.ok(rest.includes(label) || views.includes(label), `${n}: «${label}» is not a control of this tool`);
  }
});

test("every display formula has its «Düsturu izah et» box with the four parts", () => {
  const book = new URL("../../book/", import.meta.url);
  let n = 0;
  for (const f of readdirSync(book).filter((x) => x.endsWith(".md"))) {
    const md = readFileSync(new URL(f, book), "utf8");
    for (const m of md.matchAll(/\$\$[\s\S]*?\$\$\n/g)) {
      const after = md.slice(m.index + m[0].length).replace(/^\n/, "");
      assert.ok(after.startsWith("::: {.izah"), `${f}: no explanation after ${m[0].slice(0, 40)}`);
      const box = after.slice(0, after.indexOf("\n:::\n"));
      for (const part of ["Sözlə", "Simvollar", "Nümunə", "Determinizm üçün"]) assert.ok(box.includes("\n" + part + "\n:   "), `${f}: ${part} missing`);
      n++;
    }
  }
  assert.equal(n, 14);
});
