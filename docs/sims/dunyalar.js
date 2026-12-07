// 1.2 — The formal definition (Montague 1974, Earman 1986): laws L are deterministic iff any two worlds of M_L that
// agree at one moment agree at all moments. Text: book/02-addim1-anlayislar.md §1.2.
// Deterministic law here: x″ = −x (state x, v at t₀ fixes everything); stochastic law: steps of ±0,35 with
// probability ½ each, forward and backward from t₀. Checks: worlds that share the state at t₀ coincide everywhere
// under the deterministic law (difference exactly 0) and branch under the stochastic one.
import { mulberry32, fmt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const TMIN = -6, TMAX = 6, DT = 0.25, STEPS = Math.round((TMAX - TMIN) / DT);
export const tAt = (j) => TMIN + j * DT;
// one world: x at every grid time, agreeing with (x0, v0) at grid index j0
export function world(law, j0, x0, v0, rnd) {
  const x = new Float64Array(STEPS + 1);
  if (law === "det") { for (let j = 0; j <= STEPS; j++) { const s = tAt(j) - tAt(j0); x[j] = x0 * Math.cos(s) + v0 * Math.sin(s); } return x; }
  x[j0] = x0;
  for (let j = j0 + 1; j <= STEPS; j++) x[j] = x[j - 1] + (rnd() < 0.5 ? 0.35 : -0.35);
  for (let j = j0 - 1; j >= 0; j--) x[j] = x[j + 1] + (rnd() < 0.5 ? 0.35 : -0.35);
  return x;
}
export const maxGap = (a, b) => a.reduce((m, v, j) => Math.max(m, Math.abs(v - b[j])), 0);

export default function mount(el, opts = {}) {
  let law = "det", j0 = STEPS / 2, n = 6, seed = +opts.seed || 9, ws = [];
  const ui = frame(el, {
    title: "W və W′: üst-üstə düşür, yoxsa budaqlanır?",
    tag: "Alət 1.2",
    question: "1.2-dəki formal tərif: qanunlar o zaman deterministikdir ki, bir anda (t₀) tam eyni olan istənilən iki dünya (W və W′) bütün digər anlarda da eyni olsun. Alət bir neçə dünyanı t₀ anında eyni vəziyyətdə başladır və iki növ qanunu müqayisə edir.",
    ask: [
      ["Determinizm nəyin xassəsidir?", "determinizm konkret bir dünyanın deyil, qanunlar sisteminin xassəsi kimi tərif olunur.", "1.2"],
      ["Tərif nəyi yoxlamağa imkan verir?", "Konkret fiziki nəzəriyyənin deterministik olub-olmadığını riyazi yoxlamağa imkan verir: sual tənliklərin həllinin yeganəliyi sualına çevrilir.", "1.2"],
      ["Burada bilik rol oynayırmı?", "Bilik, hesablama və müşahidəçi kimi epistemik anlayışlardan azaddır.", "1.2"],
    ],
    view: {
      options: [
        ["det", "Deterministik qanun", "Bütün dünyalar t₀ anında eynidir və qanun deterministikdir: xətləri üst-üstə düşür, yəni keçmişləri də, gələcəkləri də eynidir."],
        ["sto", "Stoxastik qanun", "Dünyalar t₀ anında yenə eynidir, amma qanun stoxastikdir: ondan həm irəli, həm geri fərqli yollarla gedirlər."],
      ],
      value: "det",
      onchange: (v) => { law = v; build(); },
    },
    legend: [
      ["l", "deterministik qanunda dünyanın tarixi x(t)"],
      ["b", "stoxastik qanunda təsadüfi addımlar"],
      ["k", "t₀ anında bütün dünyaların ortaq vəziyyəti"],
    ],
    result: "Deterministik qanunda ən böyük fərq tam 0-dır: bir anın vəziyyəti bütün keçmişi və gələcəyi müəyyən edir. Stoxastik qanunda t₀-da eyni olan dünyalar ondan sonra da, əvvəl də ayrılır: qanun hansı yolun gediləcəyini demir, yalnız ehtimalları verir. Hansı t₀-ı seçsəniz də, nəticə dəyişmir.",
  });
  const cv = h("canvas", { style: "height:280px", role: "img", "aria-label": "Dünyaların zaman oxu" });
  ui.body.append(cv);
  const sT = slider("t₀", { min: TMIN + 1, max: TMAX - 1, step: DT, value: 0, format: (v) => fmt(v, 2) }, (v) => { j0 = Math.round((v - TMIN) / DT); build(); });
  const sN = slider("Dünya sayı", { min: 2, max: 12, value: n }, (v) => { n = v; build(); });
  ui.more.append(h("div", { class: "controls" }, sT.el, sN.el, button("Yenidən", () => { seed = (Math.random() * 1e9) | 0; build(); })));
  const R = { a: stat("W(t₀) − W′(t₀)", "", "t₀-da iki dünyanın fərqi: həmişə 0"), m: stat("max |W(t) − W′(t)|", "l", "digər anlarda ən böyük fərq"), v: stat("Dünyalar") };
  ui.readout.append(R.m.el, R.v.el);
  ui.more.append(h("div", { class: "readout" }, R.a.el));

  function build() { const rnd = mulberry32(seed); ws = Array.from({ length: n }, () => world(law, j0, 0.6, 0.9, rnd)); draw(); }

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), L = 26, R0 = w - 8, T = 14, B = H - 26;
    let lo = -1.5, hi = 1.5; for (const x of ws) for (const v of x) { lo = Math.min(lo, v); hi = Math.max(hi, v); }
    const X = (s) => L + ((s - TMIN) / (TMAX - TMIN)) * (R0 - L), Y = (v) => B - ((v - lo) / (hi - lo)) * (B - T);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B); g.lineTo(R0, B); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("t →", R0 - 22, B + 16); g.fillText("x", 8, T + 4);
    g.strokeStyle = t.ink3; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(X(tAt(j0)), T - 4); g.lineTo(X(tAt(j0)), B); g.stroke(); g.setLineDash([]);
    g.fillStyle = t.ink2; g.textAlign = "center"; g.fillText("t₀", X(tAt(j0)), B + 16); g.textAlign = "start";
    ws.forEach((x, k) => {
      if (law === "det") {
        g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath();
        for (let s = TMIN; s <= TMAX + 1e-9; s += 0.05) { const u = s - tAt(j0), v = 0.6 * Math.cos(u) + 0.9 * Math.sin(u); s === TMIN ? g.moveTo(X(s), Y(v)) : g.lineTo(X(s), Y(v)); }
        g.stroke();
      } else {
        g.strokeStyle = t.ink3; g.globalAlpha = 0.45; g.lineWidth = 1; g.beginPath();
        x.forEach((v, j) => (j ? g.lineTo(X(tAt(j)), Y(v)) : g.moveTo(X(tAt(j)), Y(v)))); g.stroke(); g.globalAlpha = 1;
        g.fillStyle = t.born; x.forEach((v, j) => { if (j !== j0) { g.beginPath(); g.arc(X(tAt(j)), Y(v), 1.9, 0, 7); g.fill(); } });
      }
      if (k === 1) { g.fillStyle = t.ink2; g.fillText(law === "det" ? "W = W′ = …" : "W, W′, …", L + 4, T + 4); }
    });
    g.fillStyle = t.ink; g.beginPath(); g.arc(X(tAt(j0)), Y(0.6), 4.5, 0, 7); g.fill();
    const m = ws.length > 1 ? Math.max(...ws.slice(1).map((x) => maxGap(ws[0], x))) : 0;
    R.a.set("0"); R.m.set(fmt(m, 2)); R.v.set(m === 0 ? "üst-üstə düşür" : "budaqlanır");
  }
  const life = lifecycle(el, draw);
  build();
  return { destroy: () => life.stop() };
}
