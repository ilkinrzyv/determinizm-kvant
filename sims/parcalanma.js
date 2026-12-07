// 1.4 — Radioactive sample: a single atom's moment is chance, the sample's half-life is precise.
// Text: book/02-addim1-anlayislar.md §1.4 ("Tək radioaktiv atomun nə vaxt parçalanacağını heç bir nəzəriyyə demir, amma
// milyardlarla atomdan ibarət nümunənin yarımparçalanma dövrü yüksək dəqiqliklə proqnozlaşdırılır").
// Checks: survival 2^(−t/T); one atom's lifetime is exponential (mean T/ln 2 ≈ 1,44 T, spread as large as the mean);
// the sample's measured half-life (median) → T with σ = T/(ln 2·√N): ±1,44 T for one atom, ±0,005 T for 10⁵.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const survive = (t, T = 1) => 2 ** (-t / T);
export const lifetime = (rnd, T = 1) => (-T / Math.LN2) * Math.log(1 - rnd());
export function sample(rnd, n, T = 1) { return Float64Array.from({ length: n }, () => lifetime(rnd, T)); }
export function halfLife(times) { const s = Float64Array.from(times).sort(); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
export const scatter = (n) => 1 / Math.sqrt(n); // relative σ of N(T) around N₀/2: √(N/4) / (N/2)
export const halfLifeSigma = (n, T = 1) => T / (Math.LN2 * Math.sqrt(n)); // σ of the sample median: 1 / (2 f(T) √N)

const SHOW = 1600, TMAX = 5, SPEED = 0.6; // half-lives per second

export default function mount(el, opts = {}) {
  let seed = +opts.seed || 3, exp = 0, times, sorted, t = 0, play = !reducedMotion(), pick = 0;
  const ui = frame(el, {
    title: "Tək atom təsadüfi, nümunə dəqiq",
    tag: "Alət 1.4",
    question: "1.4-dəki fərq: tək radioaktiv atomun nə vaxt parçalanacağını heç bir nəzəriyyə demir, amma çoxlu atomdan ibarət nümunənin yarımparçalanma dövrü (T) yüksək dəqiqliklə proqnozlaşdırılır. Təsadüf tək hadisədədir, qanunauyğunluq isə çoxluğun statistikasındadır.",
    ask: [
      ["Tək atom haqqında nə demək olar?", "Tək radioaktiv atomun nə vaxt parçalanacağını heç bir nəzəriyyə demir, amma milyardlarla atomdan ibarət nümunənin yarımparçalanma dövrü yüksək dəqiqliklə proqnozlaşdırılır.", "1.4"],
      ["Bu necə mümkündür?", "İkinci istiqamət: indeterministik, lakin statistik baxımdan dəqiq proqnozlaşdırılan sistemlər də mövcuddur.", "1.4"],
      ["Bu təsadüf dünyanın özündədirmi?", "Ontik ehtimal, yəni dünyanın özünə məxsus təsadüf ideyası ilk dəfə kvant fizikası ilə ciddi elmi əsas qazandı.", "1.6"],
    ],
    view: {
      options: [
        [0, "Tək atom", "Bir atomun nə vaxt parçalanacağını heç nə demir: «Yenidən» basdıqca gah tez, gah çox gec parçalanır."],
        [3, "1 000 atom", "Min atomda tək-tək anlar yenə təsadüfidir, amma qalan atomların payı proqnoz əyrisinə yaxınlaşır."],
        [5, "100 000 atom", "Yüz min atomda ölçülən əyri proqnozla demək olar üst-üstə düşür: yarımparçalanma dövrü təxminən yarım faiz dəqiqliklə alınır."],
      ],
      value: 0, story: 9,
      onchange: (v) => { exp = v; sN.set(v); reset(); life.kick(); },
      onplay: (on) => { play = on; if (on && t >= TMAX) t = 0; life.kick(); },
    },
    legend: [
      ["b", "hələ parçalanmamış atom; qrafikdə — qalan atomların ölçülən payı"],
      ["r", "parçalanmış atom"],
      ["l", "qanunun proqnozu: 2^(−t/T)"],
    ],
    result: "Tək atom üçün ölçülən “yarımparçalanma dövrü” T-dən dəfələrlə fərqlənə bilər (± 1,44 T), 100 000 atom üçün isə fərq təxminən yarım faizdir (± 0,005 T). Tək hadisənin təsadüfiliyi ilə nümunənin dəqiq qanunauyğunluğu bir-birinə zidd deyil.",
  });
  const cvA = h("canvas", { style: "height:280px;cursor:pointer", role: "img", "aria-label": "Atomlar: toxunaraq birini seçin" });
  const cvN = h("canvas", { style: "height:280px", role: "img", "aria-label": "N(t): proqnoz və ölçmə" });
  ui.body.append(cvA, cvN);
  const sN = slider("Atom sayı", { min: 0, max: 5, value: exp, format: (v) => fmtInt(10 ** v) }, (v) => { exp = v; reset(); });
  ui.controls.append(button("Yenidən", () => { seed = (Math.random() * 1e9) | 0; reset(); }));
  ui.more.append(h("div", { class: "controls" }, sN.el));
  const r = { t: stat("Zaman, t / T", "", "yarımparçalanma dövrü ilə"), p: stat("Proqnoz N/N₀", "l", "qalmalı olan atomların payı"), m: stat("Ölçülən N/N₀", "b", "həqiqətən qalan atomların payı"), hl: stat("Ölçülən T / proqnoz", "b", "1-ə yaxın = T dəqiq ölçülüb; ± gözlənilən xəta"), one: stat("Seçilmiş atom") };
  ui.readout.append(r.p.el, r.m.el, r.one.el);
  ui.more.append(h("div", { class: "readout" }, r.t.el, r.hl.el));

  function reset() {
    times = sample(mulberry32(seed), 10 ** exp); sorted = Float64Array.from(times).sort();
    pick = 0; t = play ? 0 : TMAX; draw(); life && life.kick();
  }
  const alive = (s) => { let lo = 0, hi = sorted.length; while (lo < hi) { const m = (lo + hi) >> 1; sorted[m] <= s ? (lo = m + 1) : (hi = m); } return sorted.length - lo; };
  const grid = (w, H, n) => { const c = Math.ceil(Math.sqrt((n * w) / H)), rows = Math.ceil(n / c), d = Math.min(w / c, H / rows); return { c, d, ox: (w - c * d) / 2, oy: (H - rows * d) / 2 }; };

  function drawAtoms(th) {
    const { g, w, h: H } = fit(cvA), n = Math.min(SHOW, times.length), G = grid(w, H - 18, n);
    g.clearRect(0, 0, w, H);
    for (let i = 0; i < n; i++) {
      const x = G.ox + ((i % G.c) + 0.5) * G.d, y = G.oy + (Math.floor(i / G.c) + 0.5) * G.d, rad = Math.max(1.2, G.d * 0.32);
      if (times[i] > t) { g.fillStyle = th.born; g.beginPath(); g.arc(x, y, rad, 0, 7); g.fill(); }
      else { g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.arc(x, y, rad * 0.7, 0, 7); g.stroke(); }
      if (i === pick) { g.strokeStyle = th.ink; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, rad + 3, 0, 7); g.stroke(); }
    }
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3;
    g.fillText(times.length > SHOW ? `ilk ${fmtInt(SHOW)} atom göstərilir` : `${fmtInt(times.length)} atom`, 4, H - 4);
  }

  function drawChart(th) {
    const { g, w, h: H } = fit(cvN), L = 36, R = w - 8, Tp = 12, B = H - 24;
    const X = (s) => L + (s / TMAX) * (R - L), Y = (f) => B - f * (B - Tp);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Tp); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3;
    for (const f of [0, 0.5, 1]) g.fillText(fmt(f, 1), 4, Y(f) + 4);
    for (let k = 0; k <= TMAX; k++) g.fillText(k + "T", X(k) - 6, B + 15);
    g.setLineDash([3, 4]); g.strokeStyle = th.ink3; g.beginPath(); g.moveTo(L, Y(0.5)); g.lineTo(X(1), Y(0.5)); g.lineTo(X(1), B); g.stroke(); g.setLineDash([]);
    g.strokeStyle = th.laplas; g.lineWidth = 1.5; g.beginPath();
    for (let s = 0; s <= TMAX + 1e-9; s += 0.05) { const y = Y(survive(s)); s ? g.lineTo(X(s), y) : g.moveTo(X(s), y); }
    g.stroke();
    g.fillStyle = th.born;
    const N = times.length;
    for (let s = 0; s <= Math.min(t, TMAX) + 1e-9; s += 0.1) { g.beginPath(); g.arc(X(s), Y(alive(s) / N), 2.2, 0, 7); g.fill(); }
    if (times[pick] <= t) { g.fillStyle = th.ink; g.beginPath(); g.arc(X(Math.min(times[pick], TMAX)), B, 3.5, 0, 7); g.fill(); }
    g.fillStyle = th.laplas; g.fillText("— 2^(−t/T)", R - 78, Tp + 2);
  }

  function draw() {
    const th = theme(el), N = times.length;
    drawAtoms(th); drawChart(th);
    r.t.set(fmt(Math.min(t, TMAX), 1)); r.p.set(fmt(survive(Math.min(t, TMAX)))); r.m.set(fmt(alive(Math.min(t, TMAX)) / N));
    r.hl.set(t >= halfLife(sorted) || t >= TMAX ? fmt(halfLife(sorted)) + " ± " + fmt(halfLifeSigma(N), N > 1000 ? 3 : 2) : "—");
    r.one.set(times[pick] <= t ? `${fmt(times[pick])} T-də` : "hələ yaşayır");
  }

  cvA.addEventListener("click", (e) => {
    const b = cvA.getBoundingClientRect(), n = Math.min(SHOW, times.length), G = grid(b.width, b.height - 18, n);
    const i = Math.floor((e.clientY - b.top - G.oy) / G.d) * G.c + Math.floor((e.clientX - b.left - G.ox) / G.d);
    if (i >= 0 && i < n) { pick = i; draw(); }
  });
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    t += dt * SPEED;
    if (t > TMAX + 1.5) t = 0;
  });
  reset();
  return { destroy: () => life.stop() };
}
