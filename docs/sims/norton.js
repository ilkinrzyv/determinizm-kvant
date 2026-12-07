// 2.3 — Norton's dome (Norton 2008). Text: book/03-addim2-tarix.md §2.3.
// Units of the text: d²r/dt² = √r, r = arc distance from the apex. Dome profile by arc length s: height drop
// (2/3)s^(3/2), so sin θ = √s and the pull along the surface is √s. Checks: r(t) = (t−T)⁴/144 for t ≥ T (0 before)
// satisfies r″ = √r for every T; r ≡ 0 does too, so one initial state (r = 0, v = 0) has infinitely many futures;
// √r is not Lipschitz at 0 (√r / r → ∞), which is why uniqueness fails.
import { mulberry32, fmt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, segmented, slider, stat } from "./lib/ui.js";

export const r = (t, T) => (t <= T ? 0 : (t - T) ** 4 / 144);
export const rdd = (t, T) => (t <= T ? 0 : (t - T) ** 2 / 12);
export const EDGE = 144 ** 0.25; // time after T at which r = 1, the rim (sin θ = 1)
// dome point at arc length s ∈ [0, 1]: [horizontal, drop]
export const dome = (s) => [(2 / 3) * (1 - (1 - s) ** 1.5), (2 / 3) * s ** 1.5];

const TMAX = 8;

export default function mount(el, opts = {}) {
  let T = +opts.T || 2, dir = 1, t = 0, play = false, rnd = mulberry32(+opts.seed || 5);
  const ui = frame(el, {
    title: "Nortonun günbəzi: bir başlanğıc, sonsuz gələcək",
    tag: "Alət 2.3",
    question: "Nortonun günbəzi: determinizm klassik Nyuton mexanikasında da həmişə təmin olunmur. Zirvədə sükunətdə duran kürə üçün hərəkət tənliyi (r″ = √r) həm “yerində qalır” həllinə, həm də istənilən T anında heç bir səbəb olmadan sürüşməyə başlayan həllərə icazə verir.",
    ask: [
      ["Klassik fizika deterministikdirmi?", "Klassik fizika populyar təsəvvürdə olduğu qədər deterministik deyil.", "2.3"],
      ["Kürə niyə sürüşür?", "Xüsusi formalı günbəzin zirvəsində sükunətdə duran kürə Nyuton qanunlarına görə istənilən T anında, heç bir səbəb olmadan, istənilən istiqamətdə sürüşməyə başlaya bilər.", "2.3"],
      ["Bunun səbəbi nədir?", "Səbəb budur ki, tənliyin sağ tərəfi r = 0 nöqtəsində Lipşits şərtini ödəmir və həllin yeganəlik teoremi işləmir.", "2.3"],
      ["Kvant müzakirəsi üçün nə deməkdir?", "Bu nəticə kvant müzakirəsi üçün vacibdir: determinizm “klassik norma”, indeterminizm isə “kvant istisnası” deyil.", "2.3"],
    ],
    view: {
      options: [
        [0.5, "T = 0,5", "Kürə zirvədə sükunətdədir və T = 0,5 anında heç bir səbəb olmadan sürüşməyə başlayır."],
        [2, "T = 2", "Eyni başlanğıc, başqa həll: kürə T = 2-də o biri tərəfə sürüşür. Bu xətt də Nyuton qanununun dəqiq həllidir."],
        [3.5, "T = 3,5", "Yenə eyni başlanğıc: qanun nə anı, nə istiqaməti seçir. Heç tərpənməmək, yəni r(t) = 0 da həlldir."],
      ],
      value: 2, story: 7,
      onchange: (v) => { T = v; dir = v === 2 ? -1 : 1; sT.set(T); dirS.set(dir); if (ui.view.running) go(); else { play = false; t = end(); draw(); } },
      onplay: (on) => { play = on; if (on) { if (t >= end()) t = 0; life.kick(); } },
    },
    legend: [
      ["l", "r(t): kürənin zirvədən uzaqlaşması (günbəzdə — keçdiyi yol)"],
      ["b", "T: kürənin sükunətdən çıxdığı an"],
      ["d", "indiki an t"],
    ],
    result: "Rəqəmlərdə r″ həmişə √r-ə bərabərdir: bütün xətlər Nyuton qanununun həllidir və hamısı eyni başlanğıc şərtdən (r = 0, sürət 0) çıxır. Bir başlanğıcdan sonsuz sayda gələcək: səbəb tənliyin sağ tərəfinin r = 0-da Lipşits şərtini ödəməməsidir, ona görə həllin yeganəliyi təmin olunmur.",
  });
  const cvD = h("canvas", { style: "height:260px", role: "img", "aria-label": "Günbəz və kürə" });
  const cvR = h("canvas", { style: "height:260px", role: "img", "aria-label": "r(t) həlləri" });
  ui.body.append(cvD, cvR);
  const sT = slider("T", { min: 0, max: 4, step: 0.1, value: T, format: (v) => fmt(v, 1) }, (v) => { T = v; t = play ? 0 : end(); draw(); });
  const dirS = segmented([[-1, "← sola"], [1, "sağa →"]], dir, (v) => { dir = v; draw(); });
  const go = () => { t = 0; if (ui.view.running) { play = true; life.kick(); } else ui.view.play(); };
  ui.controls.append(button("Təsadüfi T", () => { T = Math.round(rnd() * 40) / 10; dir = rnd() < 0.5 ? -1 : 1; sT.set(T); dirS.set(dir); go(); }));
  ui.more.append(h("div", { class: "controls" }, sT.el, dirS.el, button("Burax", go)));
  const R = { t: stat("t"), r: stat("r(t)", "l", "zirvədən məsafə"), a: stat("r″", "l", "təcil"), s: stat("√r", "l", "qüvvə: hər an r″-ə bərabərdir") };
  ui.readout.append(R.a.el, R.s.el);
  ui.more.append(h("div", { class: "readout" }, R.t.el, R.r.el));
  const end = () => Math.min(TMAX, T + EDGE);

  function drawDome(th) {
    const { g, w, h: H } = fit(cvD), sc = Math.min(w * 0.6, H * 1.05), cx = w / 2, top = H * 0.2;
    const P = (s, side) => { const [x, y] = dome(s); return [cx + side * x * sc, top + y * sc]; };
    g.clearRect(0, 0, w, H);
    g.fillStyle = th.paper; g.strokeStyle = th.ink2; g.lineWidth = 1.2; g.beginPath();
    for (let k = -100; k <= 100; k++) { const [x, y] = P(Math.abs(k) / 100, Math.sign(k) || 1); k === -100 ? g.moveTo(x, y) : g.lineTo(x, y); }
    g.stroke();
    const s = Math.min(1, r(t, T)), [bx, by] = P(s, dir);
    if (s > 0) { // path travelled so far
      g.strokeStyle = th.laplas; g.lineWidth = 2.5; g.beginPath();
      for (let k = 0; k <= 60; k++) { const [x, y] = P((k / 60) * s, dir); k ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
    }
    const nx = dir * Math.sqrt(s), ny = -Math.sqrt(1 - s); // outward normal: (side·sin θ, −cos θ)
    g.fillStyle = th.ink; g.beginPath(); g.arc(bx + nx * 9, by + ny * 9, 8, 0, 7); g.fill();
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3; g.textAlign = "center";
    g.fillText(t <= T ? "sükunət — r = 0" : s >= 0.999 ? "kənara çatdı" : "sürüşür", cx, H - 8); g.textAlign = "start";
  }

  function drawR(th) {
    const { g, w, h: H } = fit(cvR), L = 30, Rr = w - 8, Tp = 12, B = H - 24;
    const X = (x) => L + (x / TMAX) * (Rr - L), Y = (v) => B - Math.min(v, 1.05) * (B - Tp) / 1.05;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Tp); g.lineTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3;
    g.fillText("r", 8, Tp + 6); g.fillText("1", 14, Y(1) + 4);
    for (let k = 0; k <= TMAX; k += 2) g.fillText(String(k), X(k) - 3, B + 15);
    g.fillText("t →", Rr - 22, B - 6);
    const curve = (TT, lw, a) => {
      g.strokeStyle = th.laplas; g.lineWidth = lw; g.globalAlpha = a; g.beginPath();
      for (let x = 0; x <= TMAX + 1e-9; x += 0.04) { const v = r(x, TT); if (v > 1.05) break; x ? g.lineTo(X(x), Y(v)) : g.moveTo(X(x), Y(v)); }
      g.stroke(); g.globalAlpha = 1;
    };
    for (let TT = 0; TT <= 6; TT += 0.5) curve(TT, 1, 0.3);
    curve(T, 2.2, 1);
    g.fillStyle = th.born; g.beginPath(); g.arc(X(T), B, 4.5, 0, 7); g.fill();
    g.fillText("T", X(T) - 3, B - 9);
    g.strokeStyle = th.ink3; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(t), Tp); g.lineTo(X(t), B); g.stroke(); g.setLineDash([]);
  }

  function draw() {
    const th = theme(el); drawDome(th); drawR(th);
    R.t.set(fmt(t, 2)); R.r.set(fmt(r(t, T), 3)); R.a.set(fmt(rdd(t, T), 3)); R.s.set(fmt(Math.sqrt(r(t, T)), 3));
  }
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    t += dt * 1.2;
    if (t >= end()) { t = end(); play = false; draw(); return "stop"; }
  });
  t = reducedMotion() ? end() : 0;
  draw();
  if (!reducedMotion()) go();
  return { destroy: () => life.stop() };
}
