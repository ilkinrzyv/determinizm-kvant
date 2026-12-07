// 7.2 — Free-will map. Table and arguments: book/08-addim7-felsefe.md §7.2. Positions sit on a 2 × 3 grid of the
// table's own columns ("Determinizm və azadlıq uyğundurmu?" × "Determinizm doğrudurmu?"); compatibilism spans its row.
// Checks: every table row lands in the cell named by its own answers; Tegmark's numbers put brain decoherence
// (10⁻²⁰–10⁻¹³ s) at least 10 orders of magnitude below neural time scales (10⁻³–10⁻¹ s).
import { h, theme, lifecycle } from "./lib/core.js";
import { frame } from "./lib/ui.js";

export const ROWS = [
  ["Sərt determinizm", "Xeyr", "Bəli", "Kvant indeterminizmini rədd edir və ya əhəmiyyətsiz sayır", "P.-H. d'Holbach", [1]],
  ["Libertarianizm", "Xeyr", "Xeyr", "Kvant indeterminizmində azadlıq üçün “boşluq” axtarır", "R. Kane", [2, 3, 5]],
  ["Kompatibilizm", "Bəli", "Fərq etmir", "Kvant sualı azadlıq üçün əhəmiyyətsizdir", "D. Dennett", []],
  ["Sərt inkompatibilizm", "Xeyr", "Fərq etmir", "Nə determinizm, nə də təsadüf azadlıq verir", "D. Pereboom", [1, 2]],
];
export const ARGS = {
  1: ["Nəticə arqumenti (van Inwagen 1983)", "Determinizm doğrudursa, hərəkətlərimiz uzaq keçmişin və təbiət qanunlarının nəticəsidir. Nə keçmiş, nə də qanunlar bizdən asılıdır; deməli, hərəkətlərimiz də bizdən asılı deyil."],
  2: ["Təsadüf etirazı", "Qərarım kvant təsadüfü ilə müəyyən olunursa, o, mənim nəzarətimdə deyil: zər atmaq azadlıq deyil."],
  3: ["Neyrofizioloji etiraz", "Maks Teqmark (2000) hesablamışdır ki, beyində kvant superpozisiyaları 10⁻²⁰–10⁻¹³ saniyədə dekogerensiyaya uğrayır, neyron prosesləri isə 10⁻³–10⁻¹ saniyə miqyasında baş verir."],
  5: ["Keynin modeli (Kane 1996)", "Mənəvi seçimin çətin anlarında beyindəki indeterministik proseslər agentin hər iki seçimi öz səbəbləri ilə edə biləcəyi şərait yaradır."],
};
export const COLS = ["Bəli", "Xeyr", "Fərq etmir"];
export const cellOf = (r) => (r[1] === "Bəli" ? [0, -1] : [1, COLS.indexOf(r[2])]); // [row, col]; −1 = spans the row
export const TEG = { deco: [-20, -13], neuron: [-3, -1] };
export const gapOrders = TEG.neuron[0] - TEG.deco[1];

export default function mount(el) {
  let pick = 1;
  const ui = frame(el, {
    title: "İradə azadlığı xəritəsi",
    tag: "Alət 7.2",
    question: "İradə azadlığı problemi (7.2): kvant indeterminizmi azadlığa yer açırmı? Hər mövqe cədvəldəki iki suala verdiyi cavabla yerləşir: determinizm doğrudurmu (sütunlar) və determinizm azadlıqla uyğundurmu (sətirlər). Aşağıdakı şkala Teqmarkın beyin üçün hesabladığı zaman miqyaslarıdır.",
    ask: [
      ["Kvant təsadüfü azadlıq verirmi?", "Kvant indeterminizmi iradə azadlığını avtomatik təmin etmir: o, determinizmin yaratdığı problemi aradan qaldıra bilər, amma təsadüfün yaratdığı yeni problemi gətirir.", "7.2"],
      ["Təsadüf etirazı nədir?", "Qərarım kvant təsadüfü ilə müəyyən olunursa, o, mənim nəzarətimdə deyil: zər atmaq azadlıq deyil.", "7.2"],
      ["Nəticə nədir?", "Nəticə: kvant fizikası iradə azadlığı problemini həll etmir.", "7.2"],
    ],
    legend: [
      ["B", "beyində dekogerensiya: 10⁻²⁰–10⁻¹³ s"],
      ["L", "neyron prosesləri: 10⁻³–10⁻¹ s"],
    ],
    result: "Kompatibilizm üçün kvant sualı əhəmiyyətsizdir, sərt determinizm kvant indeterminizmini rədd edir və ya əhəmiyyətsiz sayır, libertarianizm isə onda azadlıq üçün “boşluq” axtarır. Amma zər atmaq azadlıq deyil, Teqmarkın rəqəmlərinə görə isə beyində superpozisiyalar neyron proseslərindən on milyard dəfədən çox tez dağılır. Kvant fizikası iradə azadlığı problemini həll etmir.",
  });
  ui.body.style.display = "block";
  const grid = h("div", { style: "display:grid;grid-template-columns:3rem repeat(3,minmax(0,1fr));gap:.35rem;align-items:stretch" });
  const card = h("div", { class: "card note", "aria-live": "polite", style: "margin-top:.8rem" });
  const scale = h("div", { style: "margin-top:1rem" });
  ui.body.append(grid, card, scale);
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a = {}, txt) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (txt != null) e.textContent = txt; return e; };

  function draw() {
    const t = theme(el);
    grid.replaceChildren(h("span", { class: "mono", style: "align-self:end;font-size:.55rem;line-height:1.3" }, "uyğun? ↓", h("br"), "doğru? →"),
      ...COLS.map((c) => h("span", { class: "mono", style: "text-align:center;align-self:end" }, c)));
    for (const ans of ["Bəli", "Xeyr"]) {
      grid.append(h("span", { class: "mono", style: "align-self:center" }, ans));
      const inRow = ROWS.map((r, i) => [r, i]).filter(([r]) => r[1] === ans);
      if (ans === "Bəli") { grid.append(btn(inRow[0], t, "grid-column:span 3")); continue; }
      for (const c of COLS) { const hit = inRow.find(([r]) => r[2] === c); grid.append(hit ? btn(hit, t, "") : h("span")); }
    }
    const r = ROWS[pick];
    card.replaceChildren(h("b", { style: "font:500 1.1rem var(--font-display)" }, r[0]),
      h("div", { class: "kv" }, [["Kvant fizikasına münasibət", r[3]], ["Nümayəndələr", r[4]]].map(([k, v]) => h("div", {}, h("span", {}, k), v))),
      ...r[5].map((k) => h("p", { style: "margin:.55rem 0 0" }, h("b", {}, ARGS[k][0] + ". "), ARGS[k][1])));
    // Tegmark's time scales on a log axis
    const X = (lg) => 20 + ((lg + 21) / 21) * 360;
    const svg = s("svg", { viewBox: "0 0 400 70", role: "img", "aria-label": "Zaman miqyasları: dekogerensiya və neyron prosesləri" });
    svg.append(s("line", { x1: X(-21), y1: 40, x2: X(0), y2: 40, stroke: t.rule }));
    for (const lg of [-20, -15, -10, -5, 0]) svg.append(s("text", { x: X(lg), y: 62, "text-anchor": "middle", fill: t.ink3, "font-family": t.mono, "font-size": 11 }, lg ? `10${String(lg).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c])} s` : "1 s"));
    svg.append(s("rect", { x: X(-20), y: 32, width: X(-13) - X(-20), height: 16, fill: t.bornSoft, stroke: t.born }));
    svg.append(s("rect", { x: X(-3), y: 32, width: X(-1) - X(-3), height: 16, fill: t.laplasSoft, stroke: t.laplas }));
    svg.append(s("text", { x: X(-16.5), y: 24, "text-anchor": "middle", fill: t.born, "font-family": t.mono, "font-size": 11 }, "dekogerensiya"));
    svg.append(s("text", { x: X(-2), y: 24, "text-anchor": "middle", fill: t.laplas, "font-family": t.mono, "font-size": 11 }, "neyron"));
    svg.append(s("text", { x: X(-8), y: 24, "text-anchor": "middle", fill: t.ink2, "font-family": t.mono, "font-size": 11 }, `← ${gapOrders} tərtib →`));
    scale.replaceChildren(svg);
  }
  function btn([r, i], t, style) {
    const b = h("button", { type: "button", "aria-pressed": String(i === pick), style: `${style};border-radius:10px;text-transform:none;letter-spacing:0;font:500 clamp(.7rem,2.6vw,.95rem)/1.2 var(--font-display);padding:.6rem .35rem;white-space:normal;overflow-wrap:anywhere;min-width:0` }, r[0]);
    b.addEventListener("click", () => { pick = i; draw(); });
    return b;
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
