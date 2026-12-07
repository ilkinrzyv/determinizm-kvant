// 3.3 — Bloch sphere: deterministic, reversible Schrödinger evolution, then a measurement (3.4–3.5).
// Text: book/04-addim3-formalizm.md §3.3. ψ = α|↑⟩ + β|↓⟩ as [Re α, Im α, Re β, Im β]; H = (ħω/2) n·σ, so
// U(t) = cos(ωt/2) − i sin(ωt/2) n·σ. Checks: |α|² + |β|² stays 1; running time forward then back returns ψ(0) to
// ~10⁻¹⁵ (reversible); under n = z the probability |α|² does not change, under n = x |↑⟩ → |↓⟩ at ωt = π;
// a z-measurement gives ↑ with frequency → |α|² (Born) and cannot be run backward.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, segmented, slider, stat } from "./lib/ui.js";
import { camera, project, stroke3d, circle3d, dragView } from "./lib/proj3d.js";

export const AXES = { z: [0, 0, 1], x: [1, 0, 0] };
export const fromAngles = (th, ph = 0) => [Math.cos(th / 2), 0, Math.sin(th / 2) * Math.cos(ph), Math.sin(th / 2) * Math.sin(ph)];
export function evolve([ar, ai, br, bi], [nx, ny, nz], wt) {
  const c = Math.cos(wt / 2), s = Math.sin(wt / 2);
  // (n·σ)ψ = [nz α + (nx − i ny) β, (nx + i ny) α − nz β]
  const sr = nz * ar + nx * br + ny * bi, si = nz * ai + nx * bi - ny * br;
  const tr = nx * ar - ny * ai - nz * br, ti = nx * ai + ny * ar - nz * bi;
  return [c * ar + s * si, c * ai - s * sr, c * br + s * ti, c * bi - s * tr]; // c·ψ − i s·(n·σ)ψ
}
export const norm2 = (p) => p.reduce((a, v) => a + v * v, 0);
export const pUp = (p) => p[0] * p[0] + p[1] * p[1];
export const bloch = ([ar, ai, br, bi]) => [2 * (ar * br + ai * bi), 2 * (ar * bi - ai * br), ar * ar + ai * ai - br * br - bi * bi];
export const dist = (p, q) => Math.sqrt(p.reduce((a, v, i) => a + (v - q[i]) ** 2, 0));
const sup = (n) => String(n).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
const sci = (x) => { if (x < 1e-300) return "0"; const e = Math.floor(Math.log10(x)); return fmt(x / 10 ** e, 0) + "·10" + sup(e); };

export default function mount(el, opts = {}) {
  const cam = camera();
  let th0 = 60, axis = "x", psi, psi0, t, t0, dir = 1, play = !reducedMotion(), hist, marks, up = 0, down = 0, rnd = mulberry32(+opts.seed || 8);
  const ui = frame(el, {
    title: "Blox sferası: deterministik fırlanma və ölçmə",
    tag: "Alət 3.3",
    question: "Blox sferası spinin halını (α|↑⟩ + β|↓⟩) sferanın bir nöqtəsi kimi göstərir: şimal qütbü ↑, cənub qütbü ↓. 3.3-dəki fikir: ölçmə olmadıqca hal Şrödinger tənliyi ilə tam deterministik və geri dönən şəkildə dəyişir; ölçmə isə təsadüfi nəticə verir və geri çevrilmir.",
    ask: [
      ["Təkamül deterministikdirmi?", "ilkin hal ψ(0) və Hamilton operatoru H məlumdursa, istənilən t anında hal birmənalı müəyyən olunur.", "3.3"],
      ["Zamanı geri çevirmək olarmı?", "zamanı geri çevirmək mümkündür; keçmiş hal da birmənalı bərpa olunur.", "3.3"],
      ["Ölçmədən sonra nə olur?", "Ölçmədən dərhal sonra hal alınmış nəticəyə uyğun hala keçir", "3.5"],
      ["Laplas üçün nə deməkdir?", "Dalğa funksiyası səviyyəsində kvant mexanikası Laplas üçün ideal mənzərədir.", "3.3"],
    ],
    legend: [
      ["l", "hal vektoru ψ, onun yolu və P(↑) = |α|² qrafiki"],
      ["b", "ölçmə nəticələri"],
      ["d", "fırlanma oxu"],
    ],
    result: "Ölçmələr arasında hal tam müəyyəndir: |α|² + |β|² həmişə 1 qalır, zaman geri çevriləndə ψ başlanğıca qayıdır, «H ∝ σz»-də isə P(↑) heç dəyişmir. Ölçmə bu mənzərəni pozur: nəticə yalnız |α|² ehtimalı ilə verilir və bu addımı geri çevirmək olmur. Determinizm halın təkamülünə aiddir, ölçmə nəticəsinə yox.",
  });
  const cvS = h("canvas", { style: "height:300px;cursor:grab", role: "img", "aria-label": "Blox sferası; çevirmək üçün sürüşdürün" });
  const cvP = h("canvas", { style: "height:300px", role: "img", "aria-label": "P(↑) zamanla və ölçmə nəticələri" });
  ui.body.append(cvS, cvP);
  const sTh = slider("θ₀", { min: 0, max: 180, value: th0, unit: "°" }, (v) => { th0 = v; reset(); });
  const axS = segmented([["x", "H ∝ σx"], ["z", "H ∝ σz"]], axis, (v) => { axis = v; reset(); });
  const playB = button(play ? "Dayan" : "Başlat", () => { play = !play; playB.textContent = play ? "Dayan" : "Başlat"; life.kick(); });
  const revB = button("Zamanı geri çevir", () => { dir = -dir; revB.setAttribute("aria-pressed", String(dir < 0)); if (!play) playB.click(); }, false);
  ui.controls.append(playB, revB, button("Ölç (z)", measure));
  ui.more.append(h("div", { class: "controls" }, sTh.el, axS.el, button("Yenidən", () => { rnd = mulberry32((Math.random() * 1e9) | 0); reset(); })));
  const R = { t: stat("ωt", "", "fırlanma bucağı"), p: stat("|α|² = P(↑)", "l", "↑ nəticəsinin ehtimalı"), n: stat("|α|² + |β|²", "l", "həmişə 1"), back: stat("ψ(t₀)-dan fərq", "l", "geri qayıdanda başlanğıcdan fərq"), m: stat("Ölçmə: ↑ / ↓", "b") };
  ui.readout.append(R.p.el, R.back.el, R.m.el);
  ui.more.append(h("div", { class: "readout" }, R.t.el, R.n.el));

  function reset() {
    psi0 = fromAngles((th0 * Math.PI) / 180); psi = psi0.slice(); t = t0 = 0; dir = 1; revB.setAttribute("aria-pressed", "false");
    hist = [[0, pUp(psi)]]; marks = []; up = down = 0;
    if (!play) for (let k = 0; k < 120; k++) advance(Math.PI / 60);
    draw(); life && life.kick();
  }
  function advance(dw) {
    let step = dir * dw;
    if (t + step < t0) step = t0 - t; // before the last measurement there is no way back
    psi = evolve(psi, AXES[axis], step); t += step;
    if (dir > 0) hist.push([t, pUp(psi)]); else while (hist.length > 1 && hist.at(-1)[0] > t) hist.pop();
    if (hist.length > 2000) hist.shift();
  }
  function measure() {
    const isUp = rnd() < pUp(psi);
    isUp ? up++ : down++;
    psi = isUp ? [1, 0, 0, 0] : [0, 0, 1, 0]; psi0 = psi.slice(); t0 = t; dir = 1; revB.setAttribute("aria-pressed", "false");
    marks.push([t, isUp ? 1 : 0]); hist.push([t, pUp(psi)]);
    draw();
  }

  function drawSphere(th) {
    const { g, w, h: H } = fit(cvS), sc = Math.min(w, H) * 0.36, cx = w / 2, cy = H / 2 + 4;
    const P = (v) => project(cam, v, sc, cx, cy);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.arc(cx, cy, sc, 0, 7); g.stroke();
    stroke3d(g, circle3d((a) => P([Math.cos(a), Math.sin(a), 0])), { color: th.ink3 });
    stroke3d(g, circle3d((a) => P([Math.cos(a), 0, Math.sin(a)])), { color: th.rule });
    const n = AXES[axis];
    stroke3d(g, [P(n.map((v) => -1.25 * v)), P(n.map((v) => 1.25 * v))], { color: th.ink2, dash: [2, 3], back: 0.6 });
    g.font = `500 13px ${th.mono}`; g.fillStyle = th.ink2; g.textAlign = "center";
    const lab = (v, s) => { const [x, y] = P(v); g.fillText(s, x, y); };
    lab([0, 0, 1.22], "|↑⟩"); lab([0, 0, -1.3], "|↓⟩"); lab(n.map((v) => 1.36 * v), "H");
    // trajectory of the Bloch vector since the last measurement (Laplas layer)
    const pts = []; let q = psi.slice();
    for (let k = 0, steps = Math.min(240, Math.ceil(((t - t0) / (2 * Math.PI)) * 120)); k <= steps; k++) { pts.push(P(bloch(q))); q = evolve(q, AXES[axis], -(t - t0) / Math.max(1, steps)); }
    if (t - t0 > 1e-9) stroke3d(g, pts, { color: th.laplas, width: 1.2, back: 0.35 });
    const tip = P(bloch(psi)), o = P([0, 0, 0]);
    g.strokeStyle = th.laplas; g.lineWidth = 2.2; g.beginPath(); g.moveTo(o[0], o[1]); g.lineTo(tip[0], tip[1]); g.stroke();
    g.fillStyle = th.laplas; g.beginPath(); g.arc(tip[0], tip[1], 5.5, 0, 7); g.fill();
    // measurement outcomes pile up at the poles (Born layer)
    g.fillStyle = th.born;
    for (const [pole, k] of [[1, up], [-1, down]]) {
      const [x, y] = P([0, 0, pole]);
      for (let i = 0; i < Math.min(k, 40); i++) { g.beginPath(); g.arc(x + 14 + (i % 10) * 5, y - pole * (Math.floor(i / 10) * 5) - 2, 1.8, 0, 7); g.fill(); }
    }
    g.textAlign = "start";
  }

  function drawP(th) {
    const { g, w, h: H } = fit(cvP), L = 30, Rr = w - 8, Tp = 14, B = H - 24, span = 4 * Math.PI;
    const t1 = Math.max(span, t), X = (s) => L + ((s - (t1 - span)) / span) * (Rr - L), Y = (p) => B - p * (B - Tp);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Tp); g.lineTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3;
    g.fillText("1", 14, Y(1) + 4); g.fillText("½", 14, Y(0.5) + 4); g.fillText("0", 14, Y(0) + 4); g.fillText("ωt →", Rr - 30, B + 16);
    g.fillStyle = th.laplas; g.fillText("— P(↑) = |α(t)|²", L + 6, Tp - 2);
    g.strokeStyle = th.laplas; g.lineWidth = 1.5; g.beginPath(); let on = false;
    for (const [s, p] of hist) { if (s < t1 - span) continue; on ? g.lineTo(X(s), Y(p)) : g.moveTo(X(s), Y(p)); on = true; }
    g.stroke();
    g.fillStyle = th.born;
    for (const [s, v] of marks) if (s >= t1 - span) { g.beginPath(); g.arc(X(s), Y(v), 4.5, 0, 7); g.fill(); }
    g.strokeStyle = th.ink3; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(t), Tp); g.lineTo(X(t), B); g.stroke(); g.setLineDash([]);
  }

  function draw() {
    const th = theme(el); drawSphere(th); drawP(th);
    R.t.set(fmt(t, 2)); R.p.set(fmt(pUp(psi), 3)); R.n.set(fmt(norm2(psi), 6));
    R.back.set(t - t0 < 1e-9 ? sci(dist(psi, psi0)) : "—");
    R.m.set(`${fmtInt(up)} / ${fmtInt(down)}`);
  }

  dragView(cvS, cam, () => draw());
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    advance(dt * 1.6);
    if (dir < 0 && t <= t0) { play = false; playB.textContent = "Başlat"; draw(); return "stop"; }
  });
  reset();
  return { destroy: () => life.stop() };
}
