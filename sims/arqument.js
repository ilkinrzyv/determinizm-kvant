// 8 — Argument map: the central thesis, its three components and the seven claims with the strongest objection and
// the reply. Text: book/09-addim8-muzakire.md ("Mərkəzi tezis", "Əsas iddialara etirazlar və cavablar"); the data
// below is copied from the book by build/gen_arqument.py, so the wording is the owner's.
// Check (test): seven claims, each with an objection and a reply, and every section they cite exists in the book.
import { h, theme, lifecycle } from "./lib/core.js";
import { frame } from "./lib/ui.js";

// ---- generated: do not edit by hand ----
export const THESIS = "Kvant fizikası determinizmi nə təsdiq, nə də təkzib edir; o, determinizmin hər mümkün formasına dəqiq müəyyən olunmuş nəzəri qiymət təyin edir. Deterministik nəzəriyyə bu qiymətlərdən ən azı birini ödəməlidir: parametr səviyyəsində qeyri-lokallıq, çoxlu budaqlar, statistik müstəqilliyin pozulması və ya retrokauzallıq. İndeterministik nəzəriyyə isə ya dinamikanı dəyişməli, ya da ölçməni təhlil olunmayan ilkin anlayış kimi saxlamalıdır.";
export const PARTS = [["Mənfi komponent", "lokal, tək dünyalı və statistik müstəqilliyi qəbul edən determinizm eksperimental olaraq istisna olunub (5.3–5.5)."], ["Struktur komponent", "qalan hər deterministik və indeterministik variantın qiyməti riyazi teoremlər əsasında dəqiq müəyyən edilə bilər (5.5, 5.6, 6.8; C.2-dəki Carrett–Şimoni ayrılışı)."], ["Normativ komponent", "qiymətlərin müqayisəsi empirik deyil, fəlsəfi meyarlarla aparılır (6.9; C.1). A və B mövqeləri məhz burada ayrılır."]];
export const CLAIMS = [
[
"kvant nəticələrinin proqnozlaşdırılmazlığı interpretasiyadan asılı deyil (5.7).",
"superdeterministik dünyada gizli parametrlər prinsipcə məlum ola bilər; deməli, proqnozlaşdırılmazlıq mütləq deyil, siqnalsızlıq və ölçmə müstəqilliyi fərziyyələrindən asılıdır.",
"bu düzgündür və tezis şərti formada qoyulmalıdır. Lakin hər iki fərziyyə bütün eksperimental elmin əsasında durur (C.6); onlardan imtina edən nəzəriyyə öz yoxlanıla bilən alternativini təqdim etməlidir. Buna görə nəticəni \"şərti, lakin möhkəm\" adlandırmaq olar."
],
[
"Bell teoremi determinizmi deyil, lokallığı hədəf alır (5.5).",
"\"operasionalist\" oxunuşa görə teoremin fərziyyələrindən biri \"realizm\"dir; realizmdən imtina etməklə lokallığı saxlamaq olar, məsələn, QBism və relyasion kvant mexanikası özlərini lokal sayır (Wiseman 2014).",
"Bellin 1976-cı il versiyası determinizm fərziyyəsindən istifadə etmir, deməli, determinizmdən imtina tək başına kifayət deyil. Lokallığı saxlayan indeterministik yanaşmalar bunu vahid obyektiv təsvirdən imtina etməklə edir (6.5); bu da öz qiymətidir və tezisin struktur komponentinə daxildir."
],
[
"qeyri-müəyyənlik prinsipi determinizmi təkzib etmir (3.7).",
"Bom nəzəriyyəsindəki trayektoriyalar müşahidə olunmur; empirik məzmunu olmayan gizli mövqelər Okkam ülgücünə ziddir, deməli, Bom nümunəsi fəlsəfi cəhətdən çəkisizdir.",
"məntiqi iddia üçün nəzəriyyənin doğru olması lazım deyil, ardıcıl olması kifayətdir: ardıcıl deterministik model mövcuddursa, qeyri-müəyyənlik prinsipindən indeterminizm məntiqi olaraq çıxmır. Okkam etirazı isə nəzəriyyələr arasında seçim meyarıdır və tezisin normativ komponentinə aiddir."
],
[
"ontoloji determinizm açıq sualdır (8-ci addım).",
"ən sadə nəzəriyyə Everett interpretasiyasıdır: o, yalnız Şrödinger tənliyindən ibarətdir və deterministikdir. Deməli, sadəlik meyarı sualı determinizmin lehinə həll edir.",
"Everettin sadəliyi qanunlar səviyyəsindədir; ontologiya səviyyəsində o, saysız budaq qəbul edir və ehtimal problemi hələ həll olunmayıb (6.3). Sadəliyin hansı səviyyəyə tətbiq olunması mübahisəlidir və bu, sualın açıq qalması üçün əlavə arqumentdir."
],
[
"Everett dünyasında subyektiv təsadüf determinizmlə uyğundur (C.3).",
"bölünmə ssenarisində \"hansı mən olacağam?\" sualı mənasızdır (Greaves 2004); deməli, Everett dünyasında həqiqi qeyri-müəyyənlik yoxdur və \"subyektiv təsadüf\" sadəcə metaforadır.",
"Vaydmanın \"yuxu dərmanı\" ssenarisi göstərir ki, ən azı budaqlanmadan sonra həqiqi öz-yerləşmə qeyri-müəyyənliyi mövcuddur. Bu, uyğunluq iddiasını zəif, lakin müdafiə oluna bilən formada qoruyur."
],
[
"kvant fizikası iradə azadlığı problemini həll etmir (7.2; C.4).",
"Keynin modeli indeterminizmin məsuliyyətlə uyğunlaşdırıla biləcəyini göstərir; deməli, kvant indeterminizmi libertarian azadlıq üçün ən azı zəruri şərti təmin edir.",
"zəruri şərt kafi şərt deyil. Keynin modeli indeterminizmin beyində müvafiq miqyasda mövcud olduğunu fərz edir, Teqmarkın hesablamaları isə bunu şübhə altına alır (7.2). Kvant fizikası ən çoxu libertarianizm üçün imkan yaradır, təsadüf etirazını isə aradan qaldırmır."
],
[
"Mərkəzi tezisə etiraz: \"qiymət\" metaforası qeyri-müəyyəndir.",
"qiymətlərin ortaq ölçüsü yoxdur: qeyri-lokallığı çoxlu dünyalarla necə müqayisə etmək olar? Ortaq ölçü yoxdursa, \"qiymət\" sadəcə ritorikadır.",
"tezisin struktur komponenti qiymətlərin ortaq ölçüsünü deyil, onların dəqiq siyahısını iddia edir və bu siyahı riyazi teoremlərə əsaslanır (Bell, Carrett, Koxen–Spekker). Bəzi qiymətlər hətta kəmiyyətcə ölçülür: Holl (2010) superdeterministik model üçün ölçmə müstəqilliyindən cəmi 14% imtinanın kifayət etdiyini göstərmişdir (C.6). Qiymətlərin müqayisəsi isə normativ məsələdir və A ilə B mövqeləri məhz burada ayrılır."
]
];
// ---- end generated ----
export const refsOf = (s) => [...s.matchAll(/\b([1-8]\.[1-9]|C\.[1-7])\b/g)].map((m) => m[1]);

export default function mount(el) {
  let open = 0, show = "all";
  const ui = frame(el, {
    title: "Arqument xəritəsi: determinizmin qiyməti",
    tag: "Alət 8",
    question: "Arqument xəritəsi: dissertasiyanın mərkəzi tezisi — “determinizmin qiyməti” — onun üç komponenti və yeddi əsas iddia. Hər iddia üçün ona qarşı ən güclü etiraz və cavab göstərilir; bütün mətn 8-ci addımdandır.",
    ask: [
      ["Mərkəzi tezis nədir?", "kvant fizikası determinizm sualını “bəli və ya xeyr” sualından “hansı qiymətə?” sualına çevirir.", "8"],
      ["Determinizm təkzib olunurmu?", "Kvant fizikası determinizmi nə təsdiq, nə də təkzib edir; o, determinizmin hər mümkün formasına dəqiq müəyyən olunmuş nəzəri qiymət təyin edir.", "8"],
      ["Etirazlar niyə verilir?", "Güclü dissertasiya öz iddialarına qarşı ən güclü etirazları özü qaldırır və cavablandırır.", "8"],
    ],
    view: {
      options: [
        ["all", "Hamısı", "Yeddi əsas iddia, hər birinə ən güclü etiraz və mümkün cavab."],
        ["e", "Yalnız etirazlar", "Yalnız etirazlar: hər iddiaya qarşı ən güclü arqument."],
        ["c", "Yalnız cavablar", "Yalnız cavablar: dissertasiyanın hər etiraza verdiyi cavab."],
      ],
      value: "all",
      onchange: (v) => { show = v; draw(); },
    },
    legend: [
      ["bd", "etiraz"],
      ["l", "cavab"],
    ],
    result: "Kvant fizikası determinizmi nə təsdiq, nə də təkzib edir; o, determinizmin hər mümkün formasına dəqiq müəyyən olunmuş nəzəri qiymət təyin edir. Yeddi iddianın hər biri bu tezisi bir tərəfdən dəstəkləyir və ən güclü etiraza cavab verir.",
  });
  ui.body.style.display = "block";
  const top = h("div"), list = h("ol", { style: "list-style:none;margin:1rem 0 0;padding:0;display:grid;gap:.5rem" });
  ui.body.append(top, list);

  function draw() {
    const t = theme(el);
    top.replaceChildren(
      h("div", { class: "card", style: `border:2px solid ${t.laplas}` }, h("div", { class: "mono" }, "Mərkəzi tezis"), h("p", { style: "margin:.3rem 0 0;font-size:1rem" }, THESIS)),
      h("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr));gap:.5rem;margin-top:.5rem" },
        PARTS.map(([name, text]) => h("div", { class: "card", style: "font-size:.9rem;line-height:1.4" }, h("b", { style: "display:block;font:500 .95rem var(--font-display)" }, name), text))));
    list.replaceChildren(...CLAIMS.map((c, i) => {
      const btn = h("button", { type: "button", "aria-expanded": String(open === i), style: "all:unset;cursor:pointer;display:flex;gap:.6rem;align-items:baseline;width:100%" },
        h("span", { class: "mono", style: "min-width:1.4rem" }, String(i + 1)), h("span", { style: "font:500 1rem/1.35 var(--font-display)" }, c[0][0].toLocaleUpperCase("az") + c[0].slice(1)));
      btn.addEventListener("click", () => { open = open === i ? -1 : i; draw(); });
      const li = h("li", { class: "card", style: open === i ? `border-color:${t.ink2}` : "" }, btn);
      if (open === i) {
        if (show !== "c") li.append(h("p", { class: "note", style: `margin:.6rem 0 0;padding-left:.8rem;border-left:2px dotted ${t.born}` }, h("b", { style: `color:${t.born}` }, "Etiraz: "), c[1]));
        if (show !== "e") li.append(h("p", { class: "note", style: `margin:.6rem 0 0;padding-left:.8rem;border-left:2px solid ${t.laplas}` }, h("b", { style: `color:${t.laplas}` }, "Cavab: "), c[2]));
      }
      return li;
    }));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
