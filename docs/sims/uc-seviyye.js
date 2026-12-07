// 8 — The three-level conclusion. Text: book/09-addim8-muzakire.md (step 8 opening list, owner's wording).
// Strata: empirical (a firm result), ontological (an open question), metaphysical (the price of determinism).
// Check: three levels in this order; the metaphysical level lists exactly the four prices of 5.5 (dord-yol.js).
import { h, theme, lifecycle } from "./lib/core.js";
import { frame } from "./lib/ui.js";

export const LEVELS = [
  { name: "Empirik (epistemoloji) səviyyə", status: "möhkəm nəticə", tone: "l", refs: ["5.3", "5.7"],
    text: "Kvant hadisələri prinsipcə proqnozlaşdırıla bilməz. Bu, Bell bərabərsizliklərinin pozulmasından və siqnalsızlıq prinsipindən çıxır və heç bir interpretasiyadan asılı deyil. Laplasın epistemoloji idealı — dünyanın daxilindən gələcəyin tam hesablanması — kvant fizikasında təkzib olunub." },
  { name: "Ontoloji səviyyə", status: "açıq sual", tone: "b", refs: ["6.9"],
    text: "Dünyanın fundamental qanunlarının deterministik olub-olmaması interpretasiyadan asılıdır. Empirik cəhətdən ekvivalent deterministik (Bom, Everett) və indeterministik (Kopenhagen, GRW) nəzəriyyələr mövcuddur. Bornun 1926-cı il qeydi bu gün də qüvvədədir: bu sual yalnız fiziki arqumentlərlə həll olunmur." },
  { name: "Metafizik səviyyə", status: "determinizmin qiyməti", tone: "", refs: ["5.5", "6.8"],
    text: "“Sadə” determinizm — lokal, tək dünyalı və ölçmə müstəqilliyini qəbul edən — eksperimental olaraq istisna olunub. Determinizmi saxlamaq istəyən hər kəs qeyri-lokallığı, çoxlu dünyaları, superdeterminizmi və ya retrokauzallığı qəbul etməlidir. Kvant fizikasının fəlsəfəyə ən dəqiq töhfəsi məhz budur: o, determinizmi təkzib etmir, amma onun mümkün formalarının sərhədlərini riyazi dəqiqliklə müəyyənləşdirir." },
];
export const PRICES = ["qeyri-lokallıq", "çoxlu dünyalar", "superdeterminizm", "retrokauzallıq"];

export default function mount(el) {
  let open = 0;
  const ui = frame(el, {
    title: "Üç səviyyəli nəticə",
    tag: "Alət 8",
    question: "8-ci addımın əsas nəticəsi: “kvant fizikası determinizmi təkzib edirmi?” sualının tək cavabı yoxdur, üç səviyyədə üç fərqli cavabı var. Alət onları qat-qat göstərir: üst qat möhkəmdir, orta qat açıqdır, alt qat isə determinizmin qiymət siyahısıdır.",
    ask: [
      ["Nəticə niyə üç səviyyəlidir?", "Kvant fizikasının determinizm problemi üçün nəticələri bir cavabla deyil, üç fərqli səviyyədə ifadə olunmalıdır: empirik, ontoloji və metafizik.", "8"],
      ["Nə möhkəm nəticədir?", "Kvant hadisələri prinsipcə proqnozlaşdırıla bilməz.", "8", "0"],
      ["Nə açıq sual qalır?", "Dünyanın fundamental qanunlarının deterministik olub-olmaması interpretasiyadan asılıdır.", "8", "1"],
      ["Determinizmin qiyməti nədir?", "Determinizmi saxlamaq istəyən hər kəs qeyri-lokallığı, çoxlu dünyaları, superdeterminizmi və ya retrokauzallığı qəbul etməlidir.", "8", "2"],
    ],
    onmark: (m) => { open = m == null ? -1 : +m; draw(); },
    legend: [
      ["l", "möhkəm nəticə"],
      ["b", "açıq sual"],
    ],
    result: "Empirik səviyyədə cavab möhkəmdir: kvant hadisələri prinsipcə proqnozlaşdırıla bilməz. Ontoloji səviyyədə sual açıqdır: deterministik və indeterministik nəzəriyyələr empirik cəhətdən ekvivalentdir. Metafizik səviyyədə isə determinizm mümkündür, amma qiyməti var: qeyri-lokallıq, çoxlu dünyalar, superdeterminizm və ya retrokauzallıq.",
  });
  ui.body.style.display = "block";
  const stack = h("div", { style: "display:flex;flex-direction:column;gap:.45rem" });
  ui.body.append(stack);

  function draw() {
    const t = theme(el);
    stack.replaceChildren(...LEVELS.map((L, i) => {
      const col = L.tone === "l" ? t.laplas : L.tone === "b" ? t.born : t.ink;
      const head = h("button", { type: "button", "aria-expanded": String(open === i), style: "all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:1rem;align-items:baseline;width:100%;flex-wrap:wrap" },
        h("span", { style: "font:500 1.1rem var(--font-display)" }, `${i + 1}. ${L.name}`),
        h("span", { class: "mono", style: `color:${col}` }, L.status));
      head.addEventListener("click", () => { open = open === i ? -1 : i; draw(); });
      const border = L.tone === "l" ? `2px solid ${t.laplas}` : L.tone === "b" ? `2px dotted ${t.born}` : `1px solid ${t.rule}`;
      const box = h("div", { class: "card", style: `border:${border};margin-left:${i * 0.8}rem` }, head);
      if (open === i) {
        box.append(h("p", { class: "note", style: "margin:.5rem 0 0" }, L.text));
        if (i === 2) box.append(h("div", { style: "display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.6rem" }, PRICES.map((p) => h("span", { class: "mono", style: `border:1px solid ${t.laplas};color:${t.laplas};border-radius:999px;padding:.25rem .6rem;text-transform:none;letter-spacing:.02em` }, p))));
        box.append(h("div", { class: "mono", style: "margin-top:.5rem" }, "bax: " + L.refs.join(", ")));
      }
      return box;
    }));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
