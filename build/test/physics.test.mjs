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

test("3.8 double slit: fringe spacing 1/d, contrast 1 → 0 with a which-path detector", () => {
  const p = { d: 4, a: 0.8, detector: false };
  near(slit.intensity(0, p), 1, 1e-12, "centre");
  near(slit.intensity(1 / (2 * p.d), p), 0, 1e-12, "first dark fringe at 1/(2d)");
  assert.ok(slit.intensity(1 / p.d, p) > 0.5, "next bright fringe at 1/d");
  assert.ok(slit.intensity(1 / (2 * p.d), { ...p, detector: true }) > 0.9, "no dark fringe with detector");
  assert.equal(slit.contrast(p), 1); assert.equal(slit.contrast({ ...p, detector: true }), 0);
  const rnd = mulberry32(5); let dark = 0, bright = 0;
  for (let i = 0; i < 40000; i++) { const u = slit.sample(rnd, p); if (Math.abs(u - 0.125) < 0.01) dark++; if (Math.abs(u) < 0.01) bright++; }
  assert.ok(dark < bright / 20, `sampled dark ${dark} vs bright ${bright}`);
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
