// 5.4 — Bell experiments 1972–2022 and the loopholes. Table and text: book/06-addim5-bell.md §5.4.
// Check: loophole status follows the table's own wording — locality "partly closed" in 1982, strict Einstein locality
// 1998, locality and detection closed together in 2015; the list is in time order and ends with the 2022 Nobel prize.
import { theme, h, lifecycle } from "./lib/core.js";
import { frame, button, stat } from "./lib/ui.js";

export const ROWS = [
  [1972, "1972", "S. Freedman, J. Clauser (Berkli)", "Bell bərabərsizliyinin ilk eksperimental pozulması"],
  [1982, "1982", "A. Aspect, J. Dalibard, G. Roger (Orsay)", "Ölçmə parametrləri fotonların uçuşu zamanı dəyişdirildi; lokallıq boşluğu qismən bağlandı"],
  [1998, "1998", "G. Weihs və b. (İnsbruk)", "Parametrlər sürətli təsadüfi generatorla seçildi; ciddi Eynşteyn lokallığı şərtləri təmin olundu"],
  [2015, "2015", "B. Hensen və b. (Delft); M. Giustina və b. (Vyana); L. K. Shalm və b. (NIST)", "İlk “boşluqsuz” testlər: lokallıq və aşkarlama boşluqları eyni vaxtda bağlandı"],
  [2017, "2017–2018", "J. Handsteiner və b.; D. Rauch və b. (“kosmik” Bell testləri)", "Parametrlər uzaq ulduzların və milyardlarla il əvvəl şüalanmış kvazar işığının köməyi ilə seçildi"],
  [2018, "2018", "Big Bell Test əməkdaşlığı", "Parametrlər təxminən 100 000 könüllünün seçimləri ilə müəyyən edildi"],
  [2022, "2022", "A. Aspect, J. Clauser, A. Zeilinger", "Fizika üzrə Nobel mükafatı: dolaşıq fotonlarla təcrübələr və Bell bərabərsizliklərinin pozulmasının müəyyən edilməsi"],
];
export const LOOPHOLES = {
  lok: ["Lokallıq boşluğu", "bir tərəfin parametr seçimi nəticə qeydə alınana qədər digər tərəfə işıq sürətilə çatmaq imkanı tapa bilər"],
  ask: ["Aşkarlama boşluğu", "detektorlar fotonların bir hissəsini qeydə almaya bilər"],
};
// status after row i: 0 = açıq, 1 = qismən, 2 = bağlı
export function status(i) {
  const y = i < 0 ? 0 : ROWS[i][0];
  return { lok: y >= 2015 ? 2 : y >= 1982 ? 1 : 0, ask: y >= 2015 ? 2 : 0 };
}
const WORD = ["açıq", "qismən bağlı", "bağlı"];

export default function mount(el) {
  let i = 0;
  const ui = frame(el, {
    title: "Bell eksperimentləri və boşluqlar",
    tag: "Alət 5.4",
    question: "Bell bərabərsizliyinin eksperimental yoxlanışları (1972–2022) və “boşluqlar”. Boşluq nəticəni yenə də lokal modellə izah etməyə imkan verən texniki çatışmazlıqdır (məsələn, detektorların hissəciklərin bir hissəsini qeydə almaması). Alət 5.4-dəki cədvəli zaman oxunda göstərir.",
    ask: [
      ["Pozulma necə təsdiqləndi?", "Bell bərabərsizliyinin pozulması yarım əsrlik eksperimental proqram ərzində getdikcə daha ciddi şəraitdə təsdiqləndi", "5.4"],
      ["Boşluqlar nədir?", "“Boşluqlar” (ing. loopholes) eksperimentin nəticəsini yenə də lokal modellə izah etməyə imkan verən texniki çatışmazlıqlardır.", "5.4"],
      ["Determinizm təkzib olundumu?", "Bu, məqalənin ən vacib məqamlarından biridir: Bell bərabərsizliyinin pozulması “determinizm təkzib olundu” demək deyil.", "5.5"],
    ],
    legend: [
      ["b", "təcrübə mərhələsi (doldurulmuş — artıq keçilmiş)"],
    ],
    result: "Boşluqlar addım-addım bağlanır: lokallıq boşluğu 1982-də qismən, 1998-də sərt Eynşteyn lokallığı ilə bağlanır, 2015-də isə lokallıq və aşkarlama boşluqları eyni təcrübədə birlikdə bağlanır. Xətt 2022-ci il Nobel mükafatı ilə bitir: Bell bərabərsizliklərinin pozulması eksperimental olaraq müəyyən edilib.",
  });
  ui.body.style.display = "block";
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a = {}, txt) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (txt != null) e.textContent = txt; return e; };
  const svg = s("svg", { viewBox: "0 0 400 100", role: "img", "aria-label": "1972–2022 zaman oxu" });
  const card = h("div", { class: "card note", "aria-live": "polite", style: "margin-top:.6rem" });
  const holes = h("div", { class: "kv", style: "margin-top:.8rem" });
  ui.body.append(svg, card, holes);
  ui.controls.append(button("← Əvvəlki", () => set(i - 1)), button("Növbəti →", () => set(i + 1)));
  const R = { y: stat("İl"), n: stat("Mərhələ") };
  ui.readout.append(R.y.el, R.n.el);
  function set(k) { i = Math.max(0, Math.min(ROWS.length - 1, k)); draw(); }

  function draw() {
    const t = theme(el), X = (y) => 24 + ((y - 1970) / 55) * 352, SLOT = [30, 74, 30, 13, 74, 30, 91];
    svg.replaceChildren();
    svg.append(s("line", { x1: X(1970), y1: 50, x2: X(2025), y2: 50, stroke: t.rule }));
    for (const y of [1970, 1980, 1990, 2000, 2010, 2020]) svg.append(s("line", { x1: X(y), y1: 47, x2: X(y), y2: 53, stroke: t.ink3 }));
    svg.append(s("line", { x1: X(1970), y1: 50, x2: X(ROWS[i][0]), y2: 50, stroke: t.laplas, "stroke-width": 2 }));
    ROWS.forEach(([y, lab], k) => {
      const g = s("g", { style: "cursor:pointer", tabindex: 0, role: "button", "aria-label": lab });
      g.addEventListener("click", () => set(k));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(k); } });
      const ly = SLOT[k], x = X(y + (k === 4 ? 0.5 : 0));
      g.append(s("line", { x1: x, y1: 50, x2: x, y2: ly < 50 ? ly + 4 : ly - 11, stroke: t.rule }));
      g.append(s("circle", { cx: x, cy: 50, r: k === i ? 8 : 5.5, fill: k <= i ? t.born : t.paper, stroke: t.born, "stroke-width": 1.5 }));
      g.append(s("text", { x, y: ly, "text-anchor": "middle", fill: k === i ? t.ink : t.ink2, "font-family": t.mono, "font-size": 13, "font-weight": k === i ? 700 : 400 }, lab));
      svg.append(g);
    });
    const [, lab, who, what] = ROWS[i];
    card.replaceChildren(h("div", { class: "mono" }, lab), h("p", { style: "margin:.25rem 0;color:var(--ink)" }, who), h("p", { style: "margin:0" }, what));
    const st = status(i);
    holes.replaceChildren(...Object.entries(LOOPHOLES).map(([k, [name, def]]) => h("div", {},
      h("span", {}, name), h("b", { style: `color:${st[k] === 2 ? t.laplas : st[k] === 1 ? t.ink2 : t.born}` }, WORD[st[k]]), h("div", { style: "font-size:.85rem;color:var(--ink-3)" }, def))));
    R.y.set(lab); R.n.set(`${i + 1} / ${ROWS.length}`);
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
