// 5.5 — Four ways to keep determinism after the Bell violation (replaces figure 3). Text: book/06-addim5-bell.md §5.5.
// Check: with locality, single outcomes, measurement independence and the direction of time all kept, every model —
// deterministic or stochastic (Bell 1976) — has S ≤ 2 (§5.3); giving up any one of them lets a model reach the quantum
// value 2√2 ≈ 2,83. Giving up determinism alone changes nothing.
import { fmt, theme, h, lifecycle } from "./lib/core.js";
import { frame, button, stat } from "./lib/ui.js";

export const PATHS = [
  { key: "lok", name: "Lokallıq", drop: "ani uzaq təsir", theory: "De Broyl–Bom", det: "Deterministik", price: "qeyri-lokallıq",
    text: "Qeyri-lokallığı qəbul etmək — de Broyl–Bom nəzəriyyəsi." },
  { key: "tek", name: "Tək nəticə", drop: "budaqlanma", theory: "Everett", det: "Qlobal deterministik", price: "çoxlu dünyalar",
    text: "“Tək nəticə” fərziyyəsindən imtina etmək — Everett interpretasiyası." },
  { key: "mus", name: "Ölçmə müstəqilliyi", drop: "seçim bağlıdır", theory: "Superdeterminizm", det: "Ən güclü determinizm", price: "konspirasiya",
    text: "Ölçmə müstəqilliyindən imtina etmək — superdeterminizm." },
  { key: "zam", name: "Zaman istiqaməti", drop: "geriyə təsir", theory: "Retrokauzallıq", det: "Müxtəlif versiyalar", price: "hələ natamam",
    text: "Retrokauzallığı qəbul etmək — gələcək ölçmə parametrlərinin keçmişə təsiri." },
];
export const S_LOCAL = 2, S_QM = 2 * Math.SQRT2;
// Largest CHSH value a model can reach; `deterministic` is deliberately unused: stochastic local models obey the bound too
export const maxS = (dropped, deterministic = true) => (dropped.size ? S_QM : S_LOCAL);
export const exitOf = (dropped) => (dropped.size === 1 ? PATHS.find((p) => dropped.has(p.key)) : null);

const PROVES = "Lokallıq, ölçmə müstəqilliyi və ölçmələrin tək nəticəsi fərziyyələrini birlikdə qəbul edən heç bir nəzəriyyə — deterministik və ya stoxastik — kvant statistikasını təkrarlaya bilməz.";
const NOT_DET = "Determinizmdən imtina etmək Bell teoreminin nəticəsindən xilas etmir, çünki stoxastik lokal modellər də bərabərsizliyə tabedir.";

export default function mount(el) {
  const dropped = new Set();
  let det = true;
  const ui = frame(el, {
    title: "Bell pozulmasından sonra determinizmi saxlamağın dörd yolu var",
    tag: "Alət 5.5 · Şəkil 3",
    question: "Bell pozulması “determinizm təkzib olundu” demək deyil (5.5). Teorem dörd fərziyyəni — lokallıq, tək nəticə, ölçmə müstəqilliyi və zamanın istiqaməti — birlikdə qəbul edən modelin S ≤ 2 həddində qaldığını sübut edir. Determinizmi saxlamaq üçün bunlardan birindən imtina etmək lazımdır, hər yolun öz qiyməti var.",
    ask: [
      ["Bell nəyi sübut edir?", "lokallıq, ölçmə müstəqilliyi və ölçmələrin tək nəticəsi fərziyyələrini birlikdə qəbul edən heç bir nəzəriyyə — deterministik və ya stoxastik — kvant statistikasını təkrarlaya bilməz.", "5.5"],
      ["Determinizm yanlışdırmı?", "Sübut etmir: determinizmin yanlış olduğunu.", "5.5"],
      ["Determinizmi necə saxlamaq olar?", "Əksinə, determinizmi saxlamanın dörd yolu var və hər birinin öz qiyməti mövcuddur", "5.5"],
    ],
    view: {
      options: [
        [true, "Deterministik model", "Deterministik lokal model dörd fərziyyəni birlikdə saxlayanda S ≤ 2 olur. Determinizmi saxlamaq üçün dörd yoldan birini seçmək lazımdır."],
        [false, "Stoxastik model", "Stoxastik lokal model də S ≤ 2 həddinə tabedir: determinizmdən imtina etmək Bell teoreminin nəticəsindən xilas etmir."],
      ],
      value: true, story: 8,
      onchange: (v) => { det = v; draw(); },
    },
    result: "Lokallıqdan imtina de Broyl–Bom nəzəriyyəsinə, tək nəticədən imtina Everettə, ölçmə müstəqilliyindən imtina superdeterminizmə, zamanın istiqamətindən imtina retrokauzal modellərə aparır, və dördü də determinizmi saxlaya bilir. Stoxastik lokal modellər isə bərabərsizliyə yenə tabedir. Bell teoremi determinizmi yox, fərziyyələrin bu birləşməsini təkzib edir.",
  });
  ui.body.style.display = "block";
  const top = h("div", { class: "card", style: "text-align:center;max-width:26rem;margin:0 auto" },
    h("b", { style: "font:500 1.05rem var(--font-display)" }, "Bell bərabərsizliyi pozulur"),
    h("div", { class: "mono", style: "margin-top:.25rem;text-transform:none;letter-spacing:.02em" }, "1972–2015 eksperimentləri (bax: 5.4)"));
  const gauge = h("div", { style: "max-width:26rem;margin:.9rem auto 0" });
  const grid = h("div", { class: "paths" });
  const cols = PATHS.map((p) => {
    const btn = h("button", { type: "button", "aria-pressed": "false", style: "display:block;width:100%;text-align:left;border-radius:10px;padding:.6rem .75rem;text-transform:none;letter-spacing:0" },
      h("span", { style: "display:block;font:500 .98rem var(--font-display)" }, p.name),
      h("span", { style: "display:block;font:500 .66rem var(--font-label);opacity:.75;margin-top:.15rem" }, "imtina: " + p.drop));
    btn.addEventListener("click", () => { dropped.has(p.key) ? dropped.delete(p.key) : dropped.add(p.key); draw(); });
    const stem = h("div", { style: "width:0;height:1.1rem;margin:0 auto;border-left:1.5px solid var(--rule)" });
    const box = h("div", { class: "card", style: "transition:opacity .2s,border-color .2s" },
      h("b", { style: "display:block;font:500 1rem var(--font-display)" }, p.theory),
      h("span", { style: "display:block;font:600 .8rem var(--font-text);margin:.15rem 0" }, p.det),
      h("span", { class: "mono", style: "text-transform:none;letter-spacing:.02em" }, "qiymət: " + p.price));
    grid.append(h("div", {}, btn, stem, box));
    return { p, btn, stem, box };
  });
  const note = h("div", { class: "card note", "aria-live": "polite", style: "margin-top:1rem" });
  ui.body.append(top, gauge, h("div", { style: "container-type:inline-size;margin-top:1rem" }, grid), note);
  ui.controls.append(button("Sıfırla", () => { dropped.clear(); draw(); }));
  const r = { k: stat("Saxlanılan fərziyyələr"), s: stat("Modelin S həddi", "l", "dörd fərziyyə saxlanılanda: 2"), q: stat("Kvant proqnozu", "b", "eksperimentlərin ölçdüyü") };
  ui.readout.append(r.k.el, r.s.el, r.q.el);

  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a = {}, txt) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); if (txt != null) e.textContent = txt; return e; };

  function drawGauge(t, S) {
    const W = 300, X = (v) => 12 + (v / 3) * (W - 24);
    const svg = s("svg", { viewBox: `0 0 ${W} 62`, role: "img", "aria-label": `S şkalası: model ${fmt(S)}, kvant 2,83` });
    svg.append(s("line", { x1: X(0), y1: 30, x2: X(3), y2: 30, stroke: t.rule, "stroke-width": 1 }));
    for (const v of [0, 1, 2, 3]) svg.append(s("text", { x: X(v), y: 60, "text-anchor": "middle", fill: t.ink3, "font-family": t.mono, "font-size": 12 }, String(v)));
    svg.append(s("rect", { x: X(0), y: 26, width: X(2) - X(0), height: 8, fill: t.laplasSoft }));
    svg.append(s("line", { x1: X(2), y1: 18, x2: X(2), y2: 40, stroke: t.ink2, "stroke-dasharray": "3 3" }));
    svg.append(s("text", { x: X(2) - 4, y: 14, "text-anchor": "end", fill: t.ink2, "font-family": t.mono, "font-size": 12 }, "Bell həddi"));
    svg.append(s("line", { x1: X(0), y1: 30, x2: X(S), y2: 30, stroke: t.laplas, "stroke-width": 2 }));
    svg.append(s("circle", { cx: X(S_QM), cy: 30, r: 5.5, fill: t.born }));
    svg.append(s("text", { x: X(S_QM) + 2, y: 14, "text-anchor": "middle", fill: t.born, "font-family": t.mono, "font-size": 12 }, "2√2"));
    svg.append(s("path", { d: `M${X(S)} 38 l-5 8 h10 z`, fill: t.laplas }));
    gauge.replaceChildren(svg);
  }

  function draw() {
    const t = theme(el), S = maxS(dropped, det), ex = exitOf(dropped);
    for (const c of cols) {
      const on = dropped.has(c.p.key);
      c.btn.setAttribute("aria-pressed", String(on));
      c.stem.style.borderLeftColor = on ? t.laplas : t.rule;
      c.box.style.opacity = on ? "1" : "0.45";
      c.box.style.borderColor = on ? t.laplas : t.rule;
      c.box.style.boxShadow = on ? `inset 0 0 0 1px ${t.laplas}` : "none";
      c.box.style.background = on ? t.laplasSoft : "";
    }
    drawGauge(t, S);
    note.replaceChildren();
    if (!dropped.size) note.append(h("b", {}, "Sübut edir: "), PROVES, h("p", { style: "margin:.5rem 0 0" }, h("b", {}, det ? "Deterministik model: " : "Stoxastik model: "), det ? "S ≤ 2." : NOT_DET));
    else if (ex) note.append(h("b", {}, ex.theory + ". "), ex.text);
    else note.append(...PATHS.filter((p) => dropped.has(p.key)).map((p) => h("p", { style: "margin:0 0 .35rem" }, h("b", {}, p.theory + ". "), p.text)));
    r.k.set(`${4 - dropped.size} / 4`); r.s.set("≤ " + fmt(S)); r.q.set(fmt(S_QM));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
