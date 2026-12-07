// 1.4 / 2.3 — Deterministic chaos: two identical double pendulums whose starts differ by 10⁻⁶ rad.
// Equal masses and lengths (m = l = 1, g = 9,81), RK4. Checks: identical starts stay identical, energy is
// conserved to < 10⁻⁴ over 20 s, and a 10⁻⁶ difference grows past 0,1 rad within 20 s from 150°.
import { fmt, theme, fit, h, lifecycle, rk4, reducedMotion } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

const G = 9.81;
const sup = (k) => String(k).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
export function deriv(_t, [t1, t2, w1, w2]) {
  const d = t1 - t2, den = 3 - Math.cos(2 * d);
  const a1 = (-3 * G * Math.sin(t1) - G * Math.sin(t1 - 2 * t2) - 2 * Math.sin(d) * (w2 * w2 + w1 * w1 * Math.cos(d))) / den;
  const a2 = (2 * Math.sin(d) * (2 * w1 * w1 + 2 * G * Math.cos(t1) + w2 * w2 * Math.cos(d))) / den;
  return [w1, w2, a1, a2];
}
export const energy = ([t1, t2, w1, w2]) => w1 * w1 + 0.5 * w2 * w2 + w1 * w2 * Math.cos(t1 - t2) - 2 * G * Math.cos(t1) - G * Math.cos(t2);
export const gap = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
export const DT = 0.002;
export function start(deg, delta = 0) { const r = (deg * Math.PI) / 180; return [r + delta, r, 0, 0]; }
export function advance(s, seconds) { let y = s; for (let i = 0, n = Math.round(seconds / DT); i < n; i++) y = rk4(deriv, 0, y, DT); return y; }

export default function mount(el, opts = {}) {
  const P = { deg: +opts.angle || 150, exp: -6, t: 0, play: !reducedMotion(), horizon: null };
  let A, B, trailA = [], trailB = [], logs = [];
  const ui = frame(el, {
    title: "Deterministik, amma proqnozlaşdırılmaz",
    tag: "Alət 1.4",
    question: "Deterministik xaos: qanun tam deterministikdir, amma başlanğıcdakı ən kiçik fərq sürətlə böyüdüyü üçün uzunmüddətli proqnoz mümkün olmur. İki eyni ikiqat rəqqasın başlanğıc bucaqları cəmi 10⁻⁶ radian (milyonda bir) fərqlənir.",
    ask: [
      ["Qanun deterministikdirmi?", "Başlanğıc məlumatdakı ən kiçik xəta zamanla eksponensial artdığı üçün tənliklər tam deterministik olsa da, uzunmüddətli proqnoz praktik olaraq mümkün deyil; bu, deterministik xaos adlanır.", "1.4"],
      ["Determinizm proqnoz deməkdirmi?", "Determinizm dünyanın necə olduğu (ontologiya), proqnozlaşdırıla bilənlik isə bizim nə bilə biləcəyimiz (epistemologiya) haqqındadır; bu iki xassə bir-birindən müstəqildir.", "1.4"],
      ["Belə sistemlər varmı?", "Birinci istiqamət: deterministik, lakin proqnozlaşdırıla bilməyən sistemlər mövcuddur.", "1.4"],
    ],
    view: {
      options: [
        [-6, "Fərq 10⁻⁶", "İki rəqqas eyni qanunla hərəkət edir, başlanğıc bucaqları cəmi 10⁻⁶ rad fərqlidir. Fərq eksponensial böyüyür və bir müddətdən sonra rəqqaslar tamamilə ayrılır."],
        [-12, "Milyon dəfə dəqiq: 10⁻¹²", "Başlanğıc fərq milyon dəfə kiçikdir, amma proqnoz üfüqü milyon dəfə yox, cəmi iki-üç dəfə uzanır. Qanun deterministikdir, uzunmüddətli proqnoz isə yenə mümkün deyil."],
      ],
      value: -6, story: 14,
      onchange: (v) => { P.exp = v; sExp.set(v); reset(); life.kick(); },
      onplay: (on) => { P.play = on; if (on) life.kick(); },
    },
    legend: [
      ["l", "rəqqas 1; qrafikdə — iki rəqqasın bucaq fərqi"],
      ["d", "rəqqas 2: başlanğıc bucağı 10⁻⁶ rad fərqlidir"],
      ["i", "proqnoz üfüqü: fərqin 0,1 rad-ı keçdiyi an"],
    ],
    result: "Fərq eksponensial böyüyür, ona görə qrafikdə təxminən düz xətt kimi qalxır. Başlanğıc dəqiqliyi milyon dəfə artırmaq (10⁻⁶ → 10⁻¹²) proqnoz üfüqünü milyon dəfə yox, cəmi iki-üç dəfə uzadır. Burada heç bir təsadüf yoxdur: qanun deterministikdir, proqnozlaşdırılmazlıq isə bizim bilgimizin həddidir, yəni epistemikdir (1.4).",
  });
  const cvP = h("canvas", { style: "height:300px", role: "img", "aria-label": "İki ikiqat rəqqas" });
  const cvL = h("canvas", { style: "height:300px", role: "img", "aria-label": "Fərqin loqarifmik qrafiki" });
  ui.body.append(cvP, cvL);
  const sAng = slider("Başlanğıc bucaq", { min: 60, max: 170, value: P.deg, unit: "°" }, (v) => { P.deg = v; reset(); });
  const sExp = slider("Fərq 10^k, k =", { min: -12, max: -2, value: P.exp, format: (v) => String(v).replace("-", "−") }, (v) => { P.exp = v; reset(); });
  ui.more.append(h("div", { class: "controls" }, sAng.el, sExp.el, button("Yenidən", reset)));
  const r = { t: stat("Zaman, s"), d: stat("Fərq |Δθ|, rad", "l", "iki rəqqasın bucaq fərqi"), hz: stat("Proqnoz üfüqü (Δ > 0,1)", "", "bundan sonra bir rəqqasa baxıb o birini demək olmur") };
  ui.readout.append(r.d.el, r.hz.el);
  ui.more.append(h("div", { class: "readout" }, r.t.el));

  function reset() {
    A = start(P.deg); B = start(P.deg, 10 ** P.exp); P.t = 0; P.horizon = null; trailA = []; trailB = []; logs = [];
    if (reducedMotion()) step(12);
    draw(); life && life.kick();
  }
  function step(sec) {
    const n = Math.round(sec / DT);
    for (let i = 0; i < n; i++) {
      A = rk4(deriv, 0, A, DT); B = rk4(deriv, 0, B, DT); P.t += DT;
      if (i % 10 === 0) {
        const d = gap(A, B); logs.push([P.t, Math.log10(Math.max(d, 1e-14))]);
        if (P.horizon == null && d > 0.1) P.horizon = P.t;
        const tip = (s) => [Math.sin(s[0]) + Math.sin(s[1]), Math.cos(s[0]) + Math.cos(s[1])];
        trailA.push(tip(A)); trailB.push(tip(B));
        if (trailA.length > 220) { trailA.shift(); trailB.shift(); }
      }
    }
  }

  function drawPend() {
    const { g, w, h: H } = fit(cvP), t = theme(el), s = Math.min(w, H) * 0.23, ox = w / 2, oy = H * 0.46;
    g.clearRect(0, 0, w, H);
    const P2 = (x, y) => [ox + x * s, oy + y * s];
    const trail = (tr, col) => { g.strokeStyle = col; g.lineWidth = 1; g.globalAlpha = 0.5; g.beginPath(); tr.forEach(([x, y], i) => { const [X, Y] = P2(x, y); i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.stroke(); g.globalAlpha = 1; };
    trail(trailB, t.ink3); trail(trailA, t.laplas);
    const arm = (st, col, dash) => {
      const x1 = Math.sin(st[0]), y1 = Math.cos(st[0]), x2 = x1 + Math.sin(st[1]), y2 = y1 + Math.cos(st[1]);
      g.strokeStyle = col; g.lineWidth = 1.8; g.setLineDash(dash); g.beginPath(); g.moveTo(...P2(0, 0)); g.lineTo(...P2(x1, y1)); g.lineTo(...P2(x2, y2)); g.stroke(); g.setLineDash([]);
      g.fillStyle = col; for (const [x, y] of [[x1, y1], [x2, y2]]) { g.beginPath(); g.arc(...P2(x, y), 5, 0, 7); g.fill(); }
    };
    arm(B, t.ink3, [4, 3]); arm(A, t.laplas, []);
    g.fillStyle = t.ink; g.beginPath(); g.arc(ox, oy, 3, 0, 7); g.fill();
    g.font = `500 13px ${t.mono}`; g.fillStyle = t.laplas; g.fillText("— rəqqas 1", 6, 14); g.fillStyle = t.ink3; g.fillText("- - rəqqas 2 (+10" + sup(P.exp) + " rad)", 6, 30);
  }

  function drawLog() {
    const { g, w, h: H } = fit(cvL), t = theme(el), L = 40, R = w - 10, T = 12, Bt = H - 26, Tmax = 20;
    const X = (x) => L + (Math.min(x, Tmax) / Tmax) * (R - L), Y = (v) => T + ((1 - v) / 14) * (Bt - T); // v ∈ [−13, 1]
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, Bt); g.lineTo(R, Bt); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3;
    for (const v of [0, -4, -8, -12]) g.fillText(v ? "10" + sup(v) : "1", 4, Y(v) + 4);
    for (const s of [0, 5, 10, 15, 20]) g.fillText(String(s), X(s) - 4, Bt + 14);
    g.fillText("t, s →", R - 44, Bt + 14);
    g.strokeStyle = t.ink2; g.setLineDash([3, 4]); g.beginPath(); g.moveTo(L, Y(-1)); g.lineTo(R, Y(-1)); g.stroke(); g.setLineDash([]);
    g.fillText("0,1 rad", R - 52, Y(-1) - 4);
    g.strokeStyle = t.laplas; g.lineWidth = 1.5; g.beginPath();
    logs.forEach(([x, v], i) => (i ? g.lineTo(X(x), Y(v)) : g.moveTo(X(x), Y(v)))); g.stroke();
    if (P.horizon != null) { g.strokeStyle = t.ink; g.beginPath(); g.moveTo(X(P.horizon), T); g.lineTo(X(P.horizon), Bt); g.stroke(); }
  }

  function draw() {
    drawPend(); drawLog();
    r.t.set(fmt(P.t, 1)); r.d.set(P.t ? (([m, e]) => m.replace(".", ",") + "·10" + sup(+e))(gap(A, B).toExponential(1).split("e")) : "—");
    r.hz.set(P.horizon != null ? fmt(P.horizon, 1) + " s" : "—");
  }

  const life = lifecycle(el, draw, (dt) => {
    if (!P.play) return "stop";
    if (P.t > 40) reset();
    step(Math.min(dt, 1 / 30));
  });
  reset();
  return { destroy: () => life.stop() };
}
