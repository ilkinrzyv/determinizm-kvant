// 6.8 — Map of interpretations: determinism × locality (replaces figure 4). Table: book/07-addim6-interpretasiyalar.md §6.8.
// Check: each interpretation is placed from its own table row ("Fundamental determinizm" starts with "Bəli" →
// deterministic, "Yox" → indeterministic; "Lokal…" → local, "Qeyri-lokal" → non-local; anything else stays off the
// map). This gives figure 4: Everett and superdeterminism deterministic-local, relational indeterministic-local, Bohm
// deterministic-non-local, GRW/CSL indeterministic-non-local; Copenhagen, QBism and retrocausal models unplaced. Every
// deterministic-local entry gives up a single outcome or measurement independence (the caption's claim).
import { theme, h, lifecycle } from "./lib/core.js";
import { frame } from "./lib/ui.js";
import { quad } from "./lib/quad.js";

export const HEAD = ["İnterpretasiya", "Nədən imtina edir?", "Kollaps", "Fundamental determinizm", "Lokallıq", "Ehtimalın statusu", "Əsas çətinlik"];
export const ROWS = [
  ["Kopenhagen", "Ölçmənin fiziki təhlilindən", "Postulat", "Yox", "Müzakirəlidir", "Fundamental (ontik və ya instrumental)", "Ölçmə tərif olunmur"],
  ["De Broyl–Bom", "Dalğa funksiyasının tamlığından (A)", "Effektiv", "Bəli", "Qeyri-lokal", "Epistemik (başlanğıc şərtlər)", "Nisbiliklə gərginlik"],
  ["Everett", "Tək nəticədən (C)", "Yoxdur", "Bəli (qlobal)", "Lokal (müzakirəli)", "Öz-yerləşmə qeyri-müəyyənliyi", "Ehtimal problemi"],
  ["GRW / CSL", "Xətti dinamikadan (B)", "Real, stoxastik", "Yox", "Qeyri-lokal", "Ontik (qanunda)", "Yeni sabitlər, relyativistik versiya"],
  ["QBism", "Halın obyektiv reallığından", "İnamın yenilənməsi", "Ontoloji sual qoyulmur", "Lokal", "Subyektiv", "Realizmdən imtina"],
  ["Relyasion", "Mütləq faktlardan", "Nisbi", "Yox (nisbi mənada)", "Lokal (iddia)", "Ontik, nisbi", "Faktların nisbiliyi"],
  ["Superdeterminizm", "Ölçmə müstəqilliyindən", "Yoxdur", "Bəli (ən güclü forma)", "Lokal", "Epistemik", "\"Konspirasiya\" ittihamı"],
  ["Retrokauzal", "Keçmişdən gələcəyə yönəlmiş səbəbiyyətdən", "Müxtəlif", "Müxtəlif", "Lokal (zamanda geriyə)", "Müxtəlif", "Tam nəzəriyyə yoxdur"],
];
// Labels and prices as figure 4 gives them
export const FIG = {
  "Everett": ["Everett", "qiymət: çoxlu budaqlar; lokallıq iddiası müzakirəlidir"],
  "Superdeterminizm": ["Superdeterminizm", "qiymət: statistik müstəqillik pozulur"],
  "Relyasion": ["Relyasion kvant mexanikası", "qiymət: faktlar sistemə nisbidir"],
  "De Broyl–Bom": ["De Broyl–Bom", "qiymət: parametr qeyri-lokallığı və üstün zaman qatı"],
  "GRW / CSL": ["GRW / CSL", "qiymət: dəyişdirilmiş dinamika; qeyri-lokallıq siqnal vermir"],
  "Kopenhagen": ["Kopenhagen", "lokallıq müzakirəlidir"],
  "QBism": ["QBism", "ontoloji sual qoyulmur"],
  "Retrokauzal": ["Retrokauzal modellər", "determinizm versiyadan asılıdır"],
};
// → 0..3 (row-major: det-local, indet-local, det-nonlocal, indet-nonlocal) or −1 (off the map)
export function place(row) {
  const det = /^Bəli/.test(row[3]) ? 0 : /^Yox/.test(row[3]) ? 1 : null;
  const loc = /^Lokal/.test(row[4]) ? 0 : /^Qeyri-lokal/.test(row[4]) ? 1 : null;
  return det == null || loc == null ? -1 : loc * 2 + det;
}

export default function mount(el) {
  let pick = null, bell = true;
  const ui = frame(el, {
    title: "Sadə lokal determinizm istisna olunub; qalan hər variant öz qiymətini ödəyir",
    tag: "Alət 6.8 · Şəkil 4",
    question: "Əsas interpretasiyaların xəritəsi: sütunlar determinizmi, sətirlər lokallığı göstərir; hər interpretasiyanın yeri 6.8-dəki cədvəldən götürülüb. Başlıqdakı fikir: Bell testlərindən sonra sadə lokal determinizm istisna olunub, qalan hər variant öz qiymətini ödəyir.",
    ask: [
      ["Deterministik qalmaq mümkündürmü?", "Əksinə, determinizmi saxlamanın dörd yolu var və hər birinin öz qiyməti mövcuddur", "5.5"],
      ["Hansı interpretasiyalar eyni proqnoz verir?", "Adi laboratoriya şəraitində Kopenhagen, Bom və Everett interpretasiyaları eyni proqnozları verir.", "6.9"],
      ["Bu nəyin nümunəsidir?", "biri deterministik, digəri indeterministik olan empirik ekvivalent nəzəriyyələr mövcuddur.", "6.9"],
    ],
    view: {
      options: [
        [false, "Bell testlərindən əvvəl", "Bell testlərindən əvvəl sadə, Laplas tipli lokal determinizm də açıq variant idi."],
        [true, "Bell testlərindən sonra", "Sadə lokal determinizm istisna olunub: lokal qalmaq istəyən deterministik nəzəriyyə çoxlu dünyaları və ya statistik müstəqilliyin pozulmasını, qeyri-lokal olan isə parametr qeyri-lokallığını qəbul etməlidir."],
      ],
      value: true, story: 8,
      onchange: (v) => { bell = v; draw(); },
    },
    result: "Deterministik və lokal xanada yalnız Everett və superdeterminizm qalır: biri tək nəticədən, digəri ölçmə müstəqilliyindən imtina edir. Bom deterministikdir, amma qeyri-lokaldır; GRW/CSL həm indeterministik, həm qeyri-lokaldır. Determinizmi saxlamaq mümkündür, amma hər yolun öz qiyməti var.",
  });
  ui.body.style.display = "block";
  const q = quad({ cols: ["deterministik", "indeterministik"], rows: ["lokal", "qeyri-lokal"], label: "Determinizm × lokallıq" });
  const titles = ["Deterministik və lokal", "İndeterministik və lokal", "Deterministik, qeyri-lokal", "İndeterministik, qeyri-lokal"];
  const laplace = h("div", { style: "border:1.5px dashed;border-radius:8px;padding:.45rem .6rem;margin:.2rem 0 .5rem;font-size:.88rem;line-height:1.3" });
  const btns = new Map();
  const item = (row) => {
    const [label, price] = FIG[row[0]], b = h("button", { type: "button", "aria-pressed": "false" }, label);
    b.addEventListener("click", () => { pick = pick === row[0] ? null : row[0]; draw(); });
    btns.set(row[0], b);
    return [b, h("small", {}, price)];
  };
  q.cells.forEach((c, i) => {
    c.append(h("h4", {}, titles[i]));
    if (i === 0) c.append(laplace);
    c.append(h("ul", {}, ROWS.filter((r) => place(r) === i).map((r) => h("li", { class: i % 2 ? "db" : "dl" }, ...item(r)))));
  });
  const off = h("ul", { style: "list-style:none;padding:0;margin:.8rem 0 0;display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;font-size:.86rem" },
    h("li", { class: "mono", style: "flex-basis:100%" }, "Xəritədə yerləşdirilməyənlər"),
    ROWS.filter((r) => place(r) < 0).map((r) => { const [b, sm] = item(r); return h("li", {}, b, " ", h("span", { style: "color:var(--ink-3)" }, "(" + sm.textContent + ")")); }));
  off.querySelectorAll("button").forEach((b) => (b.style.cssText = "all:unset;cursor:pointer;border-bottom:1px dotted var(--ink-3)"));
  const info = h("div", { class: "card note", "aria-live": "polite", style: "margin-top:1rem" });
  ui.body.append(q.el, off, info);

  function draw() {
    const t = theme(el);
    laplace.replaceChildren(bell ? h("s", {}, "Sadə lokal determinizm") : "Sadə lokal determinizm (Laplas)", bell ? " — istisna olunub" : "");
    laplace.style.borderColor = bell ? t.born : t.laplas;
    laplace.style.background = bell ? t.bornSoft : t.laplasSoft;
    laplace.style.color = bell ? t.ink2 : t.ink;
    for (const [k, b] of btns) { b.setAttribute("aria-pressed", String(k === pick)); b.style.borderBottom = k === pick ? `2px solid ${t.ink}` : `1px dotted ${t.ink3}`; }
    info.replaceChildren();
    const row = ROWS.find((r) => r[0] === pick);
    if (!row) {
      info.append(h("p", { style: "margin:0" }, "Sadə, Laplas tipli lokal determinizm Bell testləri ilə istisna olunub: lokal qalmaq istəyən deterministik nəzəriyyə çoxlu dünyaları və ya statistik müstəqilliyin pozulmasını, qeyri-lokal olan isə parametr qeyri-lokallığını qəbul etməlidir."));
      return;
    }
    info.append(h("b", { style: "font:500 1.1rem var(--font-display)" }, row[0]),
      h("div", { class: "kv" }, HEAD.slice(1).map((k, i) => h("div", {}, h("span", {}, k), row[i + 1]))));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
