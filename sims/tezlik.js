// 1.6 — Interpretations of probability: the running frequency of an outcome with probability ½ approaches ½.
// Text and table: book/02-addim1-anlayislar.md §1.6. Checks: after n trials the frequency stays within a few
// σ = 1/(2√n) of ½ and is within 0,01 of ½ after 10⁵ trials; each single trial remains unpredictable.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, segmented, stat } from "./lib/ui.js";

export const TABLE = [
  ["Epistemik (klassik)", "Məlumatsızlığımızın ölçüsü", "Deterministik dünya ilə tam uyğundur", "P.-S. Laplace"],
  ["Tezlik", "Uzun seriyalarda nisbi tezliyin limiti", "Neytraldır", "R. von Mises, H. Reichenbach"],
  ["Meyl (propensivlik)", "Fiziki şəraitin obyektiv dispozisiyası", "Ontik indeterminizmi dəstəkləyir", "K. Popper (1959)"],
  ["Subyektiv (Bayes)", "Rasional agentin inam dərəcəsi", "Neytraldır; QBism-in əsasıdır", "F. Ramsey, B. de Finetti"],
  ["Obyektiv şans", "İnamı məhdudlaşdıran fiziki kəmiyyət (\"Əsas prinsip\")", "İndeterministik qanunlarla uyğundur", "D. Lewis (1980)"],
];
export const sigma = (n) => 1 / (2 * Math.sqrt(n));
export function series(rnd, n, p = 0.5) { const f = new Float64Array(n); let k = 0; for (let i = 0; i < n; i++) { if (rnd() < p) k++; f[i] = k / (i + 1); } return f; }

const NMAX = 100000, RUNS = 5;

export default function mount(el, opts = {}) {
  let seed = +opts.seed || 7, runs, n = reducedMotion() ? NMAX : 1, play = !reducedMotion(), pick = 1;
  const ui = frame(el, {
    title: "Tezlik ½-ə yaxınlaşır",
    tag: "Alət 1.6",
    question: "1.6: ehtimal nədir? Burada hər sınağın nəticəsi ½ ehtimalla baş verir (sikkə atmaq kimi). Tək nəticəni heç nə demir, amma sınaqlar çoxaldıqca nəticənin nisbi tezliyi ½-ə yaxınlaşır. Ehtimalın müxtəlif şərhləri bu ½-in nə olduğuna fərqli cavab verir.",
    steps: [
      "«Başlat» düyməsini basın: beş ayrı seriya eyni vaxtda sınaq edir; hər xətt bir seriyada nəticənin indiyədək tezliyidir.",
      "Xətlərin n artdıqca ½ xəttinə necə sıxıldığına baxın. Üfüqi ox loqarifmikdir: 1, 10, 100 … 100 000 sınaq.",
      "Aşağıdakı düymələrdən bir şərh seçin (Epistemik, Tezlik, Meyl, Subyektiv, Obyektiv): kart 1.6-dakı cədvəldən onun ehtimala verdiyi tərifi və determinizmə münasibətini göstərir.",
    ],
    legend: [
      ["b", "bir seriyanın nisbi tezliyi (qalın — 1-ci seriya)"],
      ["l", "ehtimal ½"],
      ["L", "½ ± 2σ: tezliyin adətən qaldığı zolaq"],
    ],
    result: "100 sınaqda tezlik ½-dən hələ 0,05 qədər yayına bilər, 100 000 sınaqda isə yayınma adətən 0,003-dən azdır. Amma bu yaxınlaşma ehtimalın nə olduğunu demir: məlumatsızlığımızın ölçüsü, uzun seriyanın limiti, fiziki meyl, yoxsa inam dərəcəsi? Şərhlər məhz bu sualda ayrılır və determinizmlə əlaqələri də fərqlidir.",
  });
  const cv = h("canvas", { style: "height:260px", role: "img", "aria-label": "Nisbi tezlik n-dən asılı olaraq" });
  const card = h("div", { class: "card note", "aria-live": "polite" });
  ui.body.append(cv, card);
  const playB = button(play ? "Dayan" : "Başlat", () => { play = !play; playB.textContent = play ? "Dayan" : "Başlat"; if (play && n >= NMAX) n = 1; life.kick(); });
  const seg = segmented(TABLE.map((r, i) => [i, r[0].split(" ")[0]]), pick, (v) => { pick = v; drawCard(); });
  ui.controls.append(playB, button("Yenidən", () => { seed = (Math.random() * 1e9) | 0; build(); }), seg.el);
  const R = { n: stat("Sınaq sayı n"), f: stat("Tezlik (1-ci seriya)", "b", "nəticənin indiyədək payı"), s: stat("σ = 1/(2√n)", "l", "tezliyin ½ ətrafında tipik yayınması") };
  ui.readout.append(R.n.el, R.f.el, R.s.el);

  function build() { const rnd = mulberry32(seed); runs = Array.from({ length: RUNS }, () => series(rnd, NMAX)); if (!play) n = NMAX; draw(); }
  function drawCard() {
    const r = TABLE[pick];
    card.replaceChildren(h("b", { style: "font:500 1.05rem var(--font-display)" }, r[0]),
      h("div", { class: "kv" }, [["Ehtimal nədir?", r[1]], ["Determinizmlə münasibəti", r[2]], ["Əsas müəlliflər", r[3]]].map(([k, v]) => h("div", {}, h("span", {}, k), v))));
  }
  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), L = 34, Rr = w - 8, T = 10, B = H - 24, lmax = Math.log10(NMAX);
    const X = (i) => L + (Math.log10(i) / lmax) * (Rr - L), Y = (f) => B - f * (B - T);
    g.clearRect(0, 0, w, H);
    g.fillStyle = t.laplasSoft; g.beginPath();
    for (let e = 0; e <= lmax * 40; e++) { const i = 10 ** (e / 40); g.lineTo(X(i), Y(Math.min(1, 0.5 + 2 * sigma(i)))); }
    for (let e = lmax * 40; e >= 0; e--) { const i = 10 ** (e / 40); g.lineTo(X(i), Y(Math.max(0, 0.5 - 2 * sigma(i)))); }
    g.fill();
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.strokeStyle = t.laplas; g.lineWidth = 1.5; g.beginPath(); g.moveTo(L, Y(0.5)); g.lineTo(Rr, Y(0.5)); g.stroke();
    g.font = `500 10px ${t.mono}`; g.fillStyle = t.ink3;
    for (const f of [0, 0.5, 1]) g.fillText(fmt(f, 1), 4, Y(f) + 4);
    for (let e = 0; e <= lmax; e++) { const s = e ? "10" + "⁰¹²³⁴⁵"[e] : "1", tw = g.measureText(s).width; g.fillText(s, Math.min(X(10 ** e) - tw / 2, w - tw - 1), B + 15); }
    g.fillText("n →", Rr - 24, B - 6);
    runs.forEach((f, k) => {
      g.strokeStyle = t.born; g.globalAlpha = k ? 0.35 : 0.9; g.lineWidth = 1; g.beginPath();
      for (let e = 0; e <= Math.log10(n) * 60; e++) { const i = Math.min(n, Math.round(10 ** (e / 60))); e ? g.lineTo(X(i), Y(f[i - 1])) : g.moveTo(X(i), Y(f[i - 1])); }
      g.stroke(); g.globalAlpha = 1;
      g.fillStyle = t.born; g.beginPath(); g.arc(X(n), Y(f[n - 1]), k ? 2 : 3.5, 0, 7); g.fill();
    });
    R.n.set(fmtInt(n)); R.f.set(fmt(runs[0][n - 1], n > 999 ? 4 : 2)); R.s.set(fmt(sigma(n), 4));
  }
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    n = Math.min(NMAX, Math.ceil(n * (1 + dt * 1.4)) + 1);
    if (n >= NMAX) { play = false; playB.textContent = "Başlat"; draw(); return "stop"; }
  });
  build(); drawCard();
  return { destroy: () => life.stop() };
}
