// 8 — Position chooser (A: cautious agnosticism, B: evaluative indeterminism). Questions and the comparison
// table are the owner's text from book/09-addim8-muzakire.md ("Mövqeni seçmək üçün meyarlar", "Müqayisə").
// Check: four answers decide the result; a 2:2 tie leaves both positions open; the central thesis never changes.
import { h, theme, lifecycle } from "./lib/core.js";
import { frame, button } from "./lib/ui.js";

export const QUESTIONS = [
  ["Sizi daha çox nə inandırır?", "Empirik məlumatların sərhədi", "Nəzəriyyələrin müqayisəli qiymətləndirilməsi"],
  ["Elmi rəhbərinizin mövqeyi və kafedranın ənənəsi hansı yanaşmaya daha yaxındır?", "Mövqe A-ya", "Mövqe B-yə"],
  ["Müdafiədə nəyə üstünlük verirsiniz?", "Təhlükəsiz və dəqiq işə", "Daha orijinal və mübahisəli işə"],
  ["Hansı ədəbiyyatla daha çox işləməyə hazırsınız?", "Elm fəlsəfəsi və nəzəriyyələrin məlumatlarla tam müəyyən olunmaması problemi", "Bell teoremi və interpretasiyaların texniki detalları"],
];
export const TABLE = [
  ["Əsas iddia", "Qiymətlər hazırda rasional müqayisə oluna bilməz", "Qiymətlər indeterminizmin lehinədir"],
  ["Mərkəzi dəlil", "Empirik ekvivalentlik, Verndlin nəticəsi", "Carrett–Şimoni ayrılışı, superdeterminizmin metodoloji qiyməti"],
  ["Əsas etiraz", "Mövqe boş görünə bilər", "Everettin sadəlik arqumenti"],
  ["Orijinallıq", "Orta", "Yüksək"],
  ["Müdafiədə risk", "Aşağı", "Orta"],
  ["İşin sonluğu", "İnterpretasiyaların bərabərhüquqlu müqayisəsi", "Deterministik variantların qiymətinin sistemli tənqidi"],
];
export const NAMES = { A: "Mövqe A: ehtiyatlı agnostisizm", B: "Mövqe B: qiymətləndirici indeterminizm" };
export function verdict(answers) {
  const a = answers.filter((x) => x === "A").length, b = answers.filter((x) => x === "B").length;
  if (a + b < QUESTIONS.length) return null;
  return a > b ? "A" : b > a ? "B" : "=";
}

export default function mount(el) {
  const ans = QUESTIONS.map(() => null);
  const ui = frame(el, {
    title: "Mövqe seçici: dissertasiyanın sonluğu",
    tag: "Alət 8",
    question: "Mövqe seçici (8-ci addım): dissertasiyada iki mövqe müdafiə oluna bilər — A (ehtiyatlı agnostisizm) və B (qiymətləndirici indeterminizm). 8-ci addımdakı dörd meyar sualı hansının sizə uyğun olduğunu müəyyən etməyə kömək edir.",
    ask: [
      ["Hansı iki mövqe var?", "Bu təhlil əsasında dissertasiyada iki ardıcıl mövqedən biri seçilə və müdafiə oluna bilər", "8"],
      ["Seçim nədən asılıdır?", "Seçim fəlsəfi intuisiyanızdan və işin praktik şəraitindən asılıdır; aşağıdakı dörd sual qərarı asanlaşdırır.", "8"],
      ["Tezis hansı mövqeyə uyğundur?", "Bu tezis aşağıdakı A və B mövqelərindən hər ikisi ilə uyğundur, buna görə mövqe seçimini işin son mərhələsinə saxlamağa imkan verir.", "8"],
    ],
    result: "Seçim hansı olsa da, mərkəzi tezis — determinizmin qiyməti — dəyişmir; yalnız 8-ci addım və Nəticə həmin mövqeyə uyğun qurulur.",
  });
  const qs = h("div", { class: "note" }), side = h("div", {});
  const gauge = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  gauge.setAttribute("viewBox", "0 0 300 60");
  const res = h("div", { class: "card note", "aria-live": "polite" });
  side.append(gauge, res);
  ui.body.append(qs, side);
  ui.controls.append(button("Sıfırla", () => { ans.fill(null); draw(); }));

  function draw() {
    const t = theme(el);
    qs.replaceChildren(...QUESTIONS.map(([q, a, b], i) => h("div", { style: "margin:0 0 .9rem" },
      h("div", { class: "mono" }, `Sual ${i + 1}`), h("p", { style: "margin:.2rem 0 .4rem" }, q),
      h("div", { class: "seg" }, ["A", "B"].map((k, j) => {
        const btn = button(`${k} · ${j ? b : a}`, () => { ans[i] = ans[i] === k ? null : k; draw(); }, ans[i] === k);
        btn.style.textTransform = "none"; btn.style.letterSpacing = "0"; btn.style.textAlign = "left";
        return btn;
      })))));
    const a = ans.filter((x) => x === "A").length, b = ans.filter((x) => x === "B").length;
    const x = 150 + ((b - a) / QUESTIONS.length) * 120;
    gauge.innerHTML = `<line x1="30" y1="30" x2="270" y2="30" stroke="${t.rule}" stroke-width="1.5"/>
      <text x="22" y="35" text-anchor="end" font-family="${t.mono}" font-size="13" fill="${t.laplas}">A</text>
      <text x="278" y="35" font-family="${t.mono}" font-size="13" fill="${t.born}">B</text>
      <line x1="150" y1="22" x2="150" y2="38" stroke="${t.ink3}"/>
      <circle cx="${x}" cy="30" r="7" fill="${b > a ? t.born : a > b ? t.laplas : t.ink2}"/>`;
    const v = verdict(ans);
    res.replaceChildren();
    if (!v) { res.append(h("b", {}, `${a + b} / ${QUESTIONS.length} cavab`), h("p", { style: "margin:.4rem 0 0" }, "Bütün suallara cavab verin.")); return; }
    if (v === "=") { res.append(h("b", {}, "Bərabər: hər iki mövqe açıqdır"), h("p", { style: "margin:.4rem 0 0" }, "Hər iki mövqe qiymət tezisini qəbul edir; fərq yalnız normativ komponentdədir.")); return; }
    res.append(h("p", { class: v === "A" ? "l" : "b", style: "font:500 1.2rem var(--font-display);margin:0 0 .5rem" }, NAMES[v]),
      ...TABLE.map(([k, A, B]) => h("p", { style: "margin:.25rem 0;font-size:.92rem" }, h("b", {}, k + ": "), v === "A" ? A : B)));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
