// 3.5–3.6 — The dual theory on a time axis: U (von Neumann's "process 2": continuous, deterministic, reversible)
// and R (the collapse, "process 1": a jump with Born probabilities). Text: book/04-addim3-formalizm.md §3.5–3.6.
// Model: spin turning at rate ω under U, P(↑)(t) = cos²(φ(t)/2); a measurement gives ↑ with probability P(↑) and
// resets φ to 0 (↑) or π (↓). Checks: between measurements P(↑) follows cos²; a repeated measurement right after
// the first gives the same result; R-outcome frequency → cos²(φ/2).
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, segmented, stat } from "./lib/ui.js";

export const W = 1; // ω
export const pUp = (phi) => Math.cos(phi / 2) ** 2;
export function measureAt(rnd, phi) { const up = rnd() < pUp(phi); return { up, phi: up ? 0 : Math.PI }; }
export const TABLE = [
  ["Xarakter", "Deterministik", "İndeterministik (ehtimali)"],
  ["Davamlılıq", "Davamlı", "Sıçrayışlı"],
  ["Zamana münasibət", "Dönən", "Dönməz"],
  ["Riyazi forma", "Xətti, unitar", "Qeyri-xətti, proyeksiya"],
  ["Nə vaxt baş verir?", "Ölçmə olmadıqda", "Ölçmə zamanı"],
];

const SPAN = 16;

export default function mount(el, opts = {}) {
  let rnd = mulberry32(+opts.seed || 4), t, phi0, t0, segs, marks, play = !reducedMotion(), auto = false, nextAuto = 0, which = 0;
  const ui = frame(el, {
    title: "İkili nəzəriyyə: U və R zaman oxunda",
    tag: "Alət 3.6",
    question: "Fon Neymanın ikili nəzəriyyəsi (3.5–3.6): kvant halı iki cür dəyişir. U (“2-ci proses”) — ölçmələr arasında Şrödinger təkamülü: davamlı, deterministik, geri dönən. R (“1-ci proses”) — ölçmə zamanı kollaps: nəticə ehtimalla seçilir, hal sıçrayışla dəyişir.",
    steps: [
      "«Başlat» düyməsini basın: xətt halın U ilə təkamülüdür — P(↑) hamar dalğa kimi dəyişir.",
      "«Ölç (R)» düyməsini basın: nəticə təsadüfən ↑ və ya ↓ çıxır, xətt həmin nöqtəyə sıçrayır və təkamül oradan yenidən başlayır. Dərhal yenə ölçsəniz, eyni nəticə alınır.",
      "«Avtomatik ölçmə» ölçmələri müntəzəm aparır. «U: 2-ci proses» və «R: 1-ci proses» düymələri 3.5-dəki cədvəldən hər prosesin xassələrini göstərir.",
    ],
    legend: [
      ["l", "U: halın deterministik təkamülü, P(↑) = cos²(φ/2)"],
      ["b", "R: ölçmə nəticəsi (yuxarı ↑, aşağı ↓)"],
    ],
    result: "Ölçmələr arasında hal tam müəyyəndir və qabaqcadan hesablanır; təsadüf yalnız R anında görünür. Ona görə “kvant mexanikası deterministikdirmi?” sualı natamamdır: determinizm halın təkamülünə aid edilsə, cavab “bəli”dir, ölçmə nəticələrinə aid edilsə, standart formalizmdə “xeyr”dir (3.6).",
  });
  const cv = h("canvas", { style: "height:230px", role: "img", "aria-label": "P(↑) zamanla, ölçmə sıçrayışları ilə" });
  const card = h("div", { class: "card note" });
  ui.body.append(cv, card);
  const playB = button(play ? "Dayan" : "Başlat", () => { play = !play; playB.textContent = play ? "Dayan" : "Başlat"; life.kick(); });
  const autoB = button("Avtomatik ölçmə", () => { auto = !auto; autoB.setAttribute("aria-pressed", String(auto)); nextAuto = t + 2; }, false);
  ui.controls.append(playB, button("Ölç (R)", measure), autoB, button("Yenidən", () => { rnd = mulberry32((Math.random() * 1e9) | 0); reset(); }),
    segmented([[0, "U: 2-ci proses"], [1, "R: 1-ci proses"]], which, (v) => { which = v; drawCard(); }).el);
  const R = { p: stat("P(↑) indi", "l", "indi ölçsək, ↑ ehtimalı"), n: stat("Ölçmələr: ↑ / ↓", "b") };
  ui.readout.append(R.p.el, R.n.el);
  let ups = 0, downs = 0;

  const phiAt = (s) => phi0 + W * (s - t0);
  function reset() {
    t = 0; phi0 = Math.PI / 3; t0 = 0; segs = [[0, phi0]]; marks = []; ups = downs = 0;
    if (!play) { t = SPAN * 0.8; [4, 8.5, 11].forEach((s) => { const keep = t; t = s; measure(); t = keep; }); }
    draw(); life && life.kick();
  }
  function measure() {
    const before = pUp(phiAt(t)), m = measureAt(rnd, phiAt(t));
    m.up ? ups++ : downs++;
    marks.push([t, before, m.up]); phi0 = m.phi; t0 = t; segs.push([t, phi0]);
    while (segs.length > 2 && segs[1][0] < t - SPAN) segs.shift();
    while (marks.length && marks[0][0] < t - SPAN) marks.shift();
    draw();
  }
  function drawCard() {
    card.replaceChildren(h("b", {}, which ? "Kollaps (fon Neymanın “1-ci prosesi”)" : "Şrödinger təkamülü (fon Neymanın “2-ci prosesi”)"),
      h("div", { class: "kv" }, TABLE.map((r) => h("div", {}, h("span", {}, r[0]), r[1 + which]))));
  }
  function draw() {
    const { g, w, h: H } = fit(cv), th = theme(el), L = 30, Rr = w - 8, T = 14, B = H - 24, a = Math.max(0, t - SPAN);
    const X = (s) => L + ((s - a) / SPAN) * (Rr - L), Y = (p) => B - p * (B - T);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = th.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.font = `500 10px ${th.mono}`; g.fillStyle = th.ink3; g.fillText("1", 14, Y(1) + 4); g.fillText("0", 14, Y(0) + 4); g.fillText("t →", Rr - 22, B + 16);
    g.fillStyle = th.laplas; g.fillText("— U: P(↑) = cos²(φ/2)", L + 6, T - 2);
    segs.forEach(([s0, p0], k) => {
      const s1 = k + 1 < segs.length ? segs[k + 1][0] : t;
      if (s1 < a) return;
      g.strokeStyle = th.laplas; g.lineWidth = 1.6; g.beginPath();
      for (let s = Math.max(s0, a); s <= s1 + 1e-9; s += 0.05) { const y = Y(pUp(p0 + W * (s - s0))); s === Math.max(s0, a) ? g.moveTo(X(s), y) : g.lineTo(X(s), y); }
      g.stroke();
    });
    for (const [s, before, up] of marks) {
      if (s < a) continue;
      g.strokeStyle = th.born; g.setLineDash([2, 3]); g.beginPath(); g.moveTo(X(s), Y(before)); g.lineTo(X(s), Y(up ? 1 : 0)); g.stroke(); g.setLineDash([]);
      g.fillStyle = th.born; g.beginPath(); g.arc(X(s), Y(up ? 1 : 0), 4.5, 0, 7); g.fill();
      g.fillText("R", X(s) - 3, B + 16);
    }
    R.p.set(fmt(pUp(phiAt(t)), 2)); R.n.set(`${fmtInt(ups)} / ${fmtInt(downs)}`);
  }
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    t += dt * 1.2;
    if (auto && t >= nextAuto) { measure(); nextAuto = t + 1.5 + 2 * rnd(); }
  });
  reset(); drawCard();
  return { destroy: () => life.stop() };
}
