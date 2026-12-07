// 1.1 — Laplace's demon: a deterministic billiard (box with a round obstacle, exact collision times). Knowing the
// state at t = 0, the demon computes the past and the future alike; reversing all velocities runs the film backward.
// Text: book/02-addim1-anlayislar.md §1.1 (ontological vs epistemological claim, bax: 1.4).
// Checks: forward then reversed motion returns to the start (to round-off: < 10⁻⁹ after 6 time units); speed is
// conserved; a demon whose knowledge is off by 10⁻⁹ is off by > 0,1 within the shown 12 units (the epistemic claim
// fails while the ontic one holds).
import { mulberry32, fmt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const DISK = 0.32, SPEED = 2;
// advance one particle [x, y, vx, vy] by time dt (dt ≥ 0) with specular reflections
export function advance([x, y, vx, vy], dt) {
  let left = dt;
  for (let guard = 0; guard < 10000; guard++) {
    let tw = Infinity, wall = 0;
    if (vx > 0) { tw = (1 - x) / vx; wall = 1; } else if (vx < 0) { tw = (-1 - x) / vx; wall = 1; }
    if (vy > 0 && (1 - y) / vy < tw) { tw = (1 - y) / vy; wall = 2; } else if (vy < 0 && (-1 - y) / vy < tw) { tw = (-1 - y) / vy; wall = 2; }
    const v2 = vx * vx + vy * vy, b = (x * vx + y * vy) / v2, c = (x * x + y * y - DISK * DISK) / v2, disc = b * b - c;
    const td = b < 0 && disc > 0 ? -b - Math.sqrt(disc) : Infinity;
    const tau = Math.min(tw, td);
    if (tau >= left) return [x + vx * left, y + vy * left, vx, vy];
    x += vx * tau; y += vy * tau; left -= tau;
    if (td < tw) { const nx = x / DISK, ny = y / DISK, d = 2 * (vx * nx + vy * ny); vx -= d * nx; vy -= d * ny; }
    else if (wall === 1) vx = -vx; else vy = -vy;
  }
  return [x, y, vx, vy];
}
export const reverse = ([x, y, vx, vy]) => [x, y, -vx, -vy];
export function start(rnd, n = 7) {
  return Array.from({ length: n }, (_, i) => { const a = -0.55 - (0.6 * i) / (n - 1) + 0.02 * rnd(); return [-0.72 + 0.04 * rnd(), 0.7 + 0.04 * rnd(), SPEED * Math.cos(a), SPEED * Math.sin(a)]; });
}
export function perturb(ps, eps, rnd) { return ps.map(([x, y, vx, vy]) => { const a = rnd() * 2 * Math.PI; return [x + eps * Math.cos(a), y + eps * Math.sin(a), vx, vy]; }); }
// positions sampled every dt from −T to T (index T/dt is t = 0)
export function film(ps, T, dt) {
  const n = Math.round(T / dt), out = ps.map(() => new Float64Array((2 * n + 1) * 2));
  ps.forEach((p0, k) => {
    let f = p0, b = reverse(p0);
    out[k][2 * n] = p0[0]; out[k][2 * n + 1] = p0[1];
    for (let i = 1; i <= n; i++) {
      f = advance(f, dt); b = advance(b, dt);
      out[k][2 * (n + i)] = f[0]; out[k][2 * (n + i) + 1] = f[1]; out[k][2 * (n - i)] = b[0]; out[k][2 * (n - i) + 1] = b[1];
    }
  });
  return out;
}

const T = 12, DT = 0.02, N = Math.round(T / DT);

export default function mount(el, opts = {}) {
  let seed = +opts.seed || 1, eps = 0, truth, ghost, i = N, dir = 1, play = !reducedMotion();
  const ui = frame(el, {
    title: "Laplas demonu: keçmiş də, gələcək də hesablanır",
    tag: "Alət 1.1",
    question: "Laplas demonu — təbiət qanunlarını və bir anın (t = 0) dəqiq vəziyyətini bilən ağıl — həm gələcəyi, həm keçmişi hesablaya bilər. Qutudakı hissəciklər Nyuton qanunu ilə hərəkət edir. Alət dünyanın özünün müəyyən olmasını bizim onu proqnozlaşdıra bilməyimizdən ayırır.",
    ask: [
      ["Demon nəyi görür?", "gələcək də, keçmiş kimi, onun gözləri önündə olardı.", "1.1"],
      ["Ontoloji iddia nədir?", "dünyanın indiki vəziyyəti və təbiət qanunları gələcəyi birmənalı müəyyən edir.", "1.1"],
      ["Epistemoloji iddia nədir?", "kifayət qədər güclü zəka gələcəyi hesablaya bilər.", "1.1"],
      ["Niyə ikisi ayrılır?", "Müasir fəlsəfədə bu iki iddia ayrılır, çünki biri doğru, digəri yanlış ola bilər", "1.1"],
    ],
    view: {
      options: [
        [0, "Tam bilik", "Demon qanunları və t = 0 anındakı vəziyyəti tam bilir: proqnozu həqiqi hərəkətlə həmişə üst-üstə düşür, zaman geri çevriləndə keçmişi də tapır."],
        [1e-9, "Xəta 10⁻⁹", "Demonun bilgisində cəmi 10⁻⁹ xəta var. Qanun eyni qalır, amma toqquşmalar xətanı böyüdür və bir müddətdən sonra proqnoz həqiqətdən ayrılır."],
        [1e-4, "Xəta 10⁻⁴", "Xəta 10⁻⁴ olanda proqnoz daha tez ayrılır: dünya deterministik qalır, proqnoz isə mümkün olmur."],
      ],
      value: 0, story: 8,
      onchange: (v) => { eps = v; i = play ? N : 2 * N; dir = 1; revB.setAttribute("aria-pressed", "false"); build(); life.kick(); },
      onplay: (on) => { play = on; if (on && dir > 0 && i >= 2 * N) i = N; if (on) life.kick(); },
    },
    legend: [
      ["dl", "hissəciyin həqiqi yeri"],
      ["r", "biliyi bir az xətalı olan demonun proqnozu"],
    ],
    result: "Tam bilikdə proqnoz həqiqi hərəkətlə həmişə üst-üstə düşür, zaman geri çevriləndə isə hissəciklər başlanğıca qayıdır: keçmiş də, gələcək də müəyyəndir (ontoloji iddia). Cəmi 10⁻⁹ xəta ilə başlayan demonun halqaları isə hər toqquşmada bir az da uzaqlaşır və t = 12-yə çatmamış hissəciklərdən ayrılır: dünya deterministik qalsa da, proqnoz itir (epistemoloji iddia, bax: 1.4).",
  });
  const cv = h("canvas", { style: "height:320px;max-width:420px;margin:0 auto", role: "img", "aria-label": "Qutuda hissəciklər" });
  ui.body.append(cv);
  const sT = slider("t", { min: -T, max: T, step: DT, value: 0, format: (v) => fmt(v, 1) }, (v) => { i = Math.round(v / DT) + N; ui.view.pause(); draw(); });
  const revB = button("Zamanı geri çevir", () => { dir = -dir; revB.setAttribute("aria-pressed", String(dir < 0)); if (!play) ui.view.play(); }, false);
  ui.controls.append(revB);
  ui.more.append(h("div", { class: "controls" }, sT.el, button("Yenidən", () => { seed = (Math.random() * 1e9) | 0; build(); })));
  const R = { t: stat("Zaman t", "", "mənfi — keçmiş, müsbət — gələcək"), e: stat("Demonun xətası", "l", "proqnozla həqiqi yer arasındakı fərq"), s: stat("Başlanğıc xəta", "", "t = 0-da demonun bilgisindəki xəta") };
  ui.readout.append(R.t.el, R.e.el);
  ui.more.append(h("div", { class: "readout" }, R.s.el));

  function build() {
    const rnd = mulberry32(seed), ps = start(rnd);
    truth = film(ps, T, DT); ghost = film(perturb(ps, eps, rnd), T, DT);
    draw();
  }
  const pos = (arr, k, j) => [arr[k][2 * j], arr[k][2 * j + 1]];

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), s = Math.min(w, H) / 2 - 8, cx = w / 2, cy = H / 2;
    const P = ([x, y]) => [cx + x * s, cy - y * s];
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.ink2; g.lineWidth = 1.2; g.strokeRect(cx - s, cy - s, 2 * s, 2 * s);
    g.fillStyle = t.paper; g.beginPath(); g.arc(cx, cy, DISK * s, 0, 7); g.fill(); g.stroke();
    const tail = 60, j0 = Math.max(0, dir > 0 ? i - tail : i), j1 = Math.min(2 * N, dir > 0 ? i : i + tail);
    let err = 0;
    for (let k = 0; k < truth.length; k++) {
      const trail = (arr, col, dash) => { g.strokeStyle = col; g.lineWidth = 1; g.setLineDash(dash); g.beginPath(); for (let j = j0; j <= j1; j++) { const [X, Y] = P(pos(arr, k, j)); j === j0 ? g.moveTo(X, Y) : g.lineTo(X, Y); } g.stroke(); g.setLineDash([]); };
      if (eps) trail(ghost, t.ink3, [2, 3]);
      trail(truth, t.laplas, []);
      const a = pos(truth, k, i), b = pos(ghost, k, i);
      err = Math.max(err, Math.hypot(a[0] - b[0], a[1] - b[1]));
      const [X, Y] = P(a); g.fillStyle = t.laplas; g.beginPath(); g.arc(X, Y, 4.5, 0, 7); g.fill();
      if (eps) { const [U, V] = P(b); g.strokeStyle = t.ink2; g.lineWidth = 1.2; g.beginPath(); g.arc(U, V, 7, 0, 7); g.stroke(); }
    }
    g.font = `500 13px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("t = " + fmt((i - N) * DT, 1), cx - s + 6, cy - s + 16);
    R.t.set(fmt((i - N) * DT, 1)); R.e.set(eps ? (err < 1e-3 ? err.toExponential(0).replace("e-", "·10⁻").replace(/\d+$/, (d) => d.replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c])) : fmt(err, 3)) : "0");
    R.s.set(eps ? (eps === 1e-9 ? "10⁻⁹" : "10⁻⁴") : "0");
    sT.set((i - N) * DT);
  }
  let acc = 0;
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    acc += (dt * 0.6) / DT; const n = Math.floor(acc); acc -= n; if (!n) return false;
    i += dir * n;
    if (i >= 2 * N || i <= 0) { i = Math.max(0, Math.min(2 * N, i)); draw(); return "stop"; }
  });
  build();
  return { destroy: () => life.stop() };
}
