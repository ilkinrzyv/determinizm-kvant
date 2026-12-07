// 2 — Timeline from the ancient atomists to 1935. Text: book/03-addim2-tarix.md §2.1–2.4 (only the dates the
// text gives; items without a year keep the text's order). Tone: "l" = determinism, "b" = chance / indeterminism.
// Check: within each era the dated items run in time order, and the timeline ends in 1935.
import { theme, h, lifecycle } from "./lib/core.js";
import { frame } from "./lib/ui.js";

export const ERAS = ["Antik dövr", "Yeni dövr", "Klassik fizikanın çatları", "Kvant inqilabı (1900–1935)"];
export const ITEMS = [
  [0, "e.ə. V əsr", null, "Levkipp və Demokrit", "Hər şey atomların zəruri hərəkəti ilə baş verir.", "l"],
  [0, "e.ə. 341–270; e.ə. I əsr", null, "Epikür və Lukretsi", "Atomlar vaxtaşırı, heç bir səbəb olmadan cüzi yayınma — clinamen — edir: fiziki indeterminizmin tarixdə ilk sistemli versiyası.", "b"],
  [0, "e.ə. III əsr", null, "Stoiklər (Xrisipp)", "Universal determinizm (tale) qəbul edilir, lakin insan razılığının daxili səbəb kimi rolu saxlanılır — kompatibilizmin ilk formalarından biri.", "l"],
  [0, "", null, "Aristotel, “Şərh haqqında”, 9-cu fəsil", "Gələcək təsadüfi hadisələr problemi (“sabah dəniz döyüşü olacaq”); məntiqi determinizmə qarşı.", ""],
  [1, "1677", 1677, "Spinoza, “Etika”", "Təbiətdə təsadüfi heç nə yoxdur; hər şey ilahi təbiətin zərurətindən irəli gəlir.", "l"],
  [1, "1687", 1687, "Nyuton, “Prinsiplər”", "Mövqe və sürət verildikdə trayektoriya adətən birmənalı müəyyən olunur.", "l"],
  [1, "1714", 1714, "Leybnis, “Monadologiya”", "Kafi əsas prinsipi — heç bir fakt kafi əsas olmadan mövcud deyil.", "l"],
  [1, "1781", 1781, "Kant, “Xalis ağlın tənqidi”", "Fenomenlər dünyası deterministikdir, azadlıq isə noumenal səviyyədə mümkündür.", "l"],
  [1, "1814", 1814, "Laplas", "Mexaniki mənzərənin ən radikal ifadəsi — “demon”.", "l"],
  [2, "XIX əsr", null, "Bolsman və Maksvell", "Qaz nəzəriyyəsində ehtimal milyardlarla molekulun vəziyyətini bilməməyimizi ifadə edirdi.", "l"],
  [2, "1890", 1890, "Puankare", "Üç cisim problemində determinizm saxlanılsa da, proqnoz itə bilər.", "l"],
  [3, "1900", 1900, "M. Plank: enerjinin kvantlanması", "Təbiətdə diskretlik ideyası.", ""],
  [3, "1902", 1902, "E. Rezerford və F. Soddi: radioaktiv çevrilmə qanunu", "Fərdi atomun parçalanma anı heç bir məlum səbəblə müəyyən olunmur.", "b"],
  [3, "1905", 1905, "A. Eynşteyn: işıq kvantları", "Dalğa–hissəcik ikiliyinin başlanğıcı.", ""],
  [3, "1913", 1913, "N. Bor: atom modeli və kvant sıçrayışları", "Elektronun nə vaxt və hansı orbitə sıçrayacağı izah olunmur.", "b"],
  [3, "1917", 1917, "A. Eynşteyn: spontan şüalanma", "Eynşteyn elementar proseslərin vaxtının və istiqamətinin “təsadüfə” buraxılmasını nəzəriyyənin zəif cəhəti sayırdı.", "b"],
  [3, "1925", 1925, "V. Heyzenberq: matris mexanikası", "Yalnız müşahidə olunan kəmiyyətlərə əsaslanan nəzəriyyə.", ""],
  [3, "1926", 1926, "E. Şrödinger: dalğa tənliyi", "Halın deterministik təkamül tənliyi.", "l"],
  [3, "1926", 1926, "M. Born: statistik interpretasiya", "Ehtimal fundamental qanuna çevrilir.", "b"],
  [3, "1927", 1927, "V. Heyzenberq: qeyri-müəyyənlik münasibətləri", "Laplasın “dəqiq bilinən indiki an” fərziyyəsi sual altına düşür.", "b"],
  [3, "1927", 1927, "Beşinci Solvey konqresi", "Bor–Eynşteyn debatının başlanğıcı.", ""],
  [3, "1932", 1932, "C. fon Neyman: “Kvant mexanikasının riyazi əsasları”", "Gizli parametrlərin “mümkünsüzlüyü” iddiası (sonradan əsassız çıxdı).", "l"],
  [3, "1935", 1935, "Eynşteyn–Podolski–Rozen məqaləsi; Şrödingerin pişiyi", "Natamamlıq arqumenti və ölçmə problemi.", ""],
];

export default function mount(el) {
  let filt = "all", open = new Set();
  const ui = frame(el, {
    title: "Antik zərurətdən kvant inqilabına",
    tag: "Alət 2",
    question: "2-ci addımın xülasəsi: zərurət (determinizm) və təsadüf (indeterminizm) ideyalarının antik atomçulardan 1935-ə qədər tarixi. Yalnız mətndə verilən tarixlər göstərilir.",
    ask: [
      ["Mübahisə haradan başlayır?", "Determinizm və indeterminizm mübahisəsi antik atomistlərdən başlayır; kvant fizikası onu metafizikadan laboratoriyaya keçirdi.", "2"],
      ["İlk indeterminizm nə idi?", "Bu, fiziki indeterminizmin tarixdə ilk sistemli versiyasıdır və o, məhz azadlığı xilas etmək üçün irəli sürülmüşdü.", "2.1"],
      ["Kvant fizikasının yeniliyi nədir?", "Bu addım göstərir ki, klassik fizika da tam deterministik deyildi və kvant fizikasının yeniliyi ehtimalın fundamental səviyyəyə daxil olmasıdır.", "2"],
    ],
    view: {
      options: [
        ["all", "Hamısı", "Antik atomçulardan 1935-ə qədər bütün mövqelər. Bir sətrə toxunanda 2-ci addımın mətnindən qısa izah açılır."],
        ["l", "Determinizm", "Yalnız zərurət və determinizm tərəfindəki mövqelər."],
        ["b", "Təsadüf", "Yalnız təsadüf və indeterminizm tərəfindəki mövqelər."],
      ],
      value: "all",
      onchange: (v) => { filt = v; draw(); },
    },
    legend: [
      ["ol", "zərurət və determinizm tərəfi"],
      ["b", "təsadüf və indeterminizm tərəfi"],
      ["r", "digər mövqelər"],
    ],
    result: "Mübahisə antik dövrdə başlayır, Nyuton mexanikası ilə determinizm zirvəyə çatır, amma klassik fizikanın özündə də çatlar tapılır (2.3). 1900–1935-in kvant inqilabı isə sonrakı bütün mübahisənin çərçivəsini müəyyən edir: Born, Eynşteyn və Heyzenberqin üç mövqeyi.",
  });
  ui.body.style.display = "block";
  const list = h("ol", { style: "list-style:none;margin:0;padding:0 0 0 1.4rem;position:relative" });
  ui.body.append(list);

  function draw() {
    const t = theme(el);
    list.style.borderLeft = `1.5px solid ${t.laplas}`;
    list.replaceChildren();
    let era = -1;
    ITEMS.forEach((it, i) => {
      const [e, when, , who, text, tone] = it;
      if (filt !== "all" && tone !== filt) return;
      if (e !== era) { era = e; list.append(h("li", { class: "mono", style: "margin:1rem 0 .4rem;position:relative;left:-.2rem" }, ERAS[e])); }
      const col = tone === "l" ? t.laplas : tone === "b" ? t.born : t.ink3, isOpen = open.has(i);
      const btn = h("button", { type: "button", "aria-expanded": String(isOpen), style: "all:unset;cursor:pointer;display:block;width:100%" },
        h("span", { style: `font:500 .7rem var(--font-label);color:${t.ink3};margin-right:.5rem` }, when),
        h("span", { style: "font:500 1rem var(--font-display)" }, who));
      btn.addEventListener("click", () => { isOpen ? open.delete(i) : open.add(i); draw(); });
      const dot = h("span", { style: `position:absolute;left:-1.82rem;top:.35rem;width:.62rem;height:.62rem;border-radius:50%;background:${tone === "b" ? col : t.paper2};border:2px solid ${col}` });
      list.append(h("li", { style: "position:relative;margin:.15rem 0 .5rem" }, dot, btn,
        isOpen ? h("p", { class: "note", style: "margin:.25rem 0 .2rem" }, text) : null));
    });
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
