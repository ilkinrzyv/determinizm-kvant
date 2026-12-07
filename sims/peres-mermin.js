// 5.6 — Peres–Mermin square: the Kochen–Specker idea in two qubits. Nine observables, each with value ±1;
// in each row the three commute and their product is +1; columns too, except the last, whose product is −1.
// Check: no assignment of ±1 to the nine cells satisfies all six constraints (at most 5 of 6; brute force 2⁹).
import { h, lifecycle } from "./lib/core.js";
import { frame, button } from "./lib/ui.js";

export const OPS = [["X⊗1", "1⊗X", "X⊗X"], ["1⊗Y", "Y⊗1", "Y⊗Y"], ["X⊗Y", "Y⊗X", "Z⊗Z"]];
export const TARGET = { rows: [1, 1, 1], cols: [1, 1, -1] };
export function check(v) { // v: 3×3 of ±1 → which constraints hold
  const rows = v.map((r, i) => r[0] * r[1] * r[2] === TARGET.rows[i]);
  const cols = [0, 1, 2].map((j) => v[0][j] * v[1][j] * v[2][j] === TARGET.cols[j]);
  return { rows, cols, ok: [...rows, ...cols].filter(Boolean).length };
}
export function bruteForce() {
  let best = 0, perfect = 0;
  for (let m = 0; m < 512; m++) {
    const v = [0, 1, 2].map((i) => [0, 1, 2].map((j) => ((m >> (i * 3 + j)) & 1 ? -1 : 1)));
    const { ok } = check(v); best = Math.max(best, ok); if (ok === 6) perfect++;
  }
  return { best, perfect };
}

export default function mount(el) {
  const v = [[1, 1, 1], [1, 1, 1], [1, 1, 1]];
  let showOps = false;
  const ui = frame(el, {
    title: "Doqquz ədəd, altı şərt: kontekstsiz qiymətlər mümkündürmü?",
    tag: "Alət 5.6",
    question: "Koxen–Spekker teoremi (5.6) iki kubitdə: doqquz kəmiyyətin hər birinin qiyməti +1 və ya −1-dir. Kvant mexanikasına görə hər sətirdə üç kəmiyyətin hasili +1, sütunlarda da +1, yalnız sonuncu sütunda −1-dir. Sual: hər kəmiyyətə ölçmədən əvvəl, kontekstdən asılı olmayan bir qiymət yazmaq mümkündürmü?",
    ask: [
      ["Koxen–Spekker nə göstərdi?", "Saymon Koxen (Simon Kochen) və Ernst Spekker (Ernst Specker, 1967) göstərdilər ki, üç və daha çox ölçülü Hilbert fəzasında bütün kəmiyyətlərə ölçmə kontekstindən asılı olmayan dəqiq qiymətlər təyin etmək mümkün deyil.", "5.6"],
      ["Deterministik nəzəriyyə üçün nə deməkdir?", "Deməli, istənilən deterministik gizli parametr nəzəriyyəsi kontekstual olmalıdır: ölçmənin nəticəsi təkcə sistemdən deyil, hansı digər kəmiyyətlərin birlikdə ölçüldüyündən də asılıdır.", "5.6"],
      ["Determinizm təkzib olunurmu?", "Teorem determinizmi təkzib etmir, lakin “kəmiyyətlər ölçmədən əvvəl müəyyən qiymətlərə malikdir və ölçmə onları sadəcə aşkar edir” şəklindəki klassik mənzərəni istisna edir.", "5.6"],
    ],
    result: "512 variantın heç biri altı şərtin hamısını ödəmir — ən yaxşısı 5/6. Doqquz qiymətin hasilini sətirlər üzrə hesablasaq +1, sütunlar üzrə −1 alınır. Deməli, istənilən deterministik gizli parametr nəzəriyyəsi kontekstual olmalıdır: nəticə hansı kəmiyyətlərin birlikdə ölçüldüyündən də asılıdır. Teorem determinizmi təkzib etmir (Bom nəzəriyyəsi məhz belədir).",
  });
  const grid = h("div", { style: "display:grid;grid-template-columns:repeat(3,minmax(3.2rem,4.6rem)) auto;gap:.45rem;align-items:center;justify-content:center" });
  const score = h("p", { style: "font:500 1.05rem var(--font-label);margin:.2rem 0 .8rem" });
  const why = h("div", { class: "card note", hidden: true },
    h("b", {}, "Niyə mümkün deyil? "),
    "Doqquz ədədin hamısının hasilini iki yolla hesablayaq. Sətirlər üzrə: (+1)·(+1)·(+1) = +1. Sütunlar üzrə: (+1)·(+1)·(−1) = −1. Amma hər xana hər hesabda düz bir dəfə iştirak edir, deməli, iki hasil eyni olmalıdır. Ziddiyyət: ölçmədən əvvəl müəyyən olan, kontekstdən asılı olmayan qiymətlər yoxdur.");
  const result = h("p", { class: "mono", style: "min-height:1.2em" });
  ui.body.append(h("div", {}, grid), h("div", { class: "note" }, score, why, result));
  ui.controls.append(
    button("512 variantın hamısını yoxla", () => { const b = bruteForce(); result.textContent = `512 variant: 6/6 ödəyən — ${b.perfect}; ən yaxşısı — ${b.best}/6`; }),
    button("Niyə?", () => { why.hidden = !why.hidden; }));
  ui.more.append(h("div", { class: "controls" },
    button("Operatorları göstər", function () { showOps = !showOps; this.setAttribute("aria-pressed", String(showOps)); paint(); }, false),
    button("Sıfırla", () => { v.forEach((r) => r.fill(1)); result.textContent = ""; paint(); })));

  function paint() {
    const c = check(v), kids = [];
    const mark = (ok, want) => h("span", { class: "mono " + (ok ? "ok" : "bad"), style: "font-size:.7rem;text-align:center" }, `∏ ${want > 0 ? "+1" : "−1"} ${ok ? "✓" : "✗"}`);
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const val = v[i][j];
        kids.push(h("button", { type: "button", class: "pm " + (val > 0 ? "plus" : "minus"), style: "height:3.6rem;flex-direction:column;gap:.1rem",
          "aria-label": `${OPS[i][j]}: ${val > 0 ? "+1" : "−1"}`, onclick: () => { v[i][j] *= -1; paint(); } },
          val > 0 ? "+1" : "−1", showOps ? h("small", { style: "font-size:.62rem;opacity:.75" }, OPS[i][j]) : null));
      }
      kids.push(mark(c.rows[i], TARGET.rows[i]));
    }
    for (let j = 0; j < 3; j++) kids.push(mark(c.cols[j], TARGET.cols[j]));
    grid.replaceChildren(...kids);
    score.textContent = `Ödənən şərt: ${c.ok} / 6`;
    score.className = c.ok === 6 ? "ok" : "";
  }
  paint();
  const life = lifecycle(el, () => {});
  return { destroy: () => life.stop() };
}
