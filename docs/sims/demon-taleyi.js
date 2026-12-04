// 7.6 — The fate of Laplace's demon. Table: book/08-addim7-felsefe.md §7.6 (owner's wording in every cell).
// The picture shows what the demon gets: thin lines = what it can compute, dots = what stays chance for it.
// Check: six world pictures as in the table; only GRW/CSL leaves the demon with probabilities alone, and Bohm is the
// one case where the answer depends on whether the demon is outside the world.
import { mulberry32, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, segmented } from "./lib/ui.js";

export const ROWS = [
  ["Klassik mexanika", "Bütün hissəciklərin mövqe və impulsları", "Adətən bəli; Nortonun günbəzi və sinqulyarlıqlar istisnadır", "line"],
  ["Standart kvant mexanikası", "Kainatın dalğa funksiyası", "Halın təkamülünü bəli, ölçmə nəticələrini yox", "both"],
  ["De Broyl–Bom", "Dalğa funksiyası və bütün hissəciklərin mövqeləri", "Bəli, lakin yalnız dünyadan kənar demon; daxili müşahidəçi üçün prinsipcə mümkün deyil", "outside"],
  ["Everett", "Universal dalğa funksiyası", "Bütün budaqları bəli; “mən hansı budaqda olacağam?” sualını yox", "tree"],
  ["GRW / CSL", "Hal və qanunlar", "Yalnız ehtimalları", "dots"],
  ["Superdeterminizm", "Kainatın başlanğıc şərtləri", "Bəli, eksperimentatorların seçimləri də daxil olmaqla", "line"],
];
export const INTRO = "Laplas demonu kvant fizikasında tamamilə ölmür, lakin “işsiz” qalır: hətta deterministik interpretasiyalarda belə onun biliyi dünyanın daxilindəki heç bir varlıq üçün əlçatan deyil.";

export default function mount(el) {
  let pick = 0, inside = false;
  const ui = frame(el, {
    title: "Laplas demonunun taleyi",
    tag: "Alət 7.6",
    question: "Laplas demonunun taleyi (7.6): 1.1-dəki demon müxtəlif dünya mənzərələrində nəyi bilməli olardı və nəyi proqnozlaşdıra bilərdi? 7.6-dakı cədvəl altı mənzərəni müqayisə edir.",
    steps: [
      "Dünya mənzərəsini seçin: klassik mexanika, standart kvant mexanikası, de Broyl–Bom, Everett, GRW / CSL və ya superdeterminizm. Kartda cədvəlin sətri açılır.",
      "Şəkildə xətlər demonun hesablaya bildiyini, nöqtələr isə onun üçün təsadüf olaraq qalanı göstərir.",
      "«De Broyl–Bom» seçib «Demon dünyadan kənarda» ilə «Daxili müşahidəçi» arasında keçin: cavab demonun harada durmasından asılıdır.",
    ],
    legend: [
      ["l", "demonun hesablaya bildiyi"],
      ["b", "demon üçün təsadüf olaraq qalan"],
    ],
    result: INTRO,
  });
  const cv = h("canvas", { style: "height:220px", role: "img", "aria-label": "Demon və dünya" });
  const card = h("div", { class: "card note", "aria-live": "polite" });
  ui.body.append(cv, card);
  const inS = segmented([[false, "Demon dünyadan kənarda"], [true, "Daxili müşahidəçi"]], inside, (v) => { inside = v; draw(); });
  ui.controls.append(segmented(ROWS.map((r, i) => [i, r[0]]), pick, (v) => { pick = v; draw(); }).el, inS.el);

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), kind = ROWS[pick][3], rnd = mulberry32(3 + pick);
    const bx = w * 0.3, bw = w * 0.66, by = 14, bh = H - 28, x0 = bx + 12, x1 = bx + bw - 12, cy = by + bh / 2;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.ink2; g.lineWidth = 1.2; g.strokeRect(bx, by, bw, bh);
    g.font = `500 10px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("dünya", bx + 4, by - 3);
    // the demon: an eye, outside or inside the box
    const ex = inside ? bx + 26 : bx * 0.45, ey = cy;
    g.strokeStyle = t.ink; g.lineWidth = 1.5; g.beginPath(); g.ellipse(ex, ey, 16, 9, 0, 0, 7); g.stroke();
    g.fillStyle = t.ink; g.beginPath(); g.arc(ex, ey, 4, 0, 7); g.fill();
    g.fillStyle = t.ink3; g.textAlign = "center"; g.fillText("demon", ex, ey + 24); g.textAlign = "start";
    const blind = kind === "outside" && inside;
    const line = (pts) => { g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
    const path = Array.from({ length: 30 }, (_, i) => [x0 + ((x1 - x0) * i) / 29, cy - Math.sin(i * 0.35) * bh * 0.25]);
    const cloud = (n, sx, spread) => { g.fillStyle = t.born; for (let i = 0; i < n; i++) { const x = sx + rnd() * (x1 - sx), y = cy + (rnd() - 0.5) * spread * (0.3 + (x - sx) / (x1 - sx)); g.beginPath(); g.arc(x, y, 1.8, 0, 7); g.fill(); } };
    if (kind === "line") line(path);
    else if (kind === "both") { line(path); g.fillStyle = t.born; for (const [x, y] of path.filter((_, i) => i % 6 === 5)) for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(x + (rnd() - 0.5) * 8, y + (rnd() - 0.5) * bh * 0.5, 1.8, 0, 7); g.fill(); } }
    else if (kind === "outside") blind ? cloud(140, x0 + 30, bh * 0.8) : line(path);
    else if (kind === "tree") {
      g.strokeStyle = t.laplas; g.lineWidth = 1;
      const tree = (x, y, d, dy) => { if (!d) return; for (const s of [-1, 1]) { const nx = x + (x1 - x0) / 4, ny = y + s * dy; g.beginPath(); g.moveTo(x, y); g.lineTo(nx, ny); g.stroke(); tree(nx, ny, d - 1, dy / 2); } };
      tree(x0, cy, 4, bh * 0.22);
      g.fillStyle = t.born; g.beginPath(); g.arc(x1 - 4, cy + bh * 0.22 * (rnd() < 0.5 ? 1 : -1) * 0.75, 4.5, 0, 7); g.fill();
      g.fillStyle = t.ink3; g.fillText("mən?", x1 - 30, by + 12);
    } else cloud(160, x0, bh * 0.85);
    const [name, know, can] = ROWS[pick];
    card.replaceChildren(h("b", { style: "font:500 1.05rem var(--font-display)" }, name),
      h("div", { class: "kv" }, [["Demon nəyi bilməlidir?", know], ["Gələcəyi hesablaya bilərmi?", can]].map(([k, v]) => h("div", {}, h("span", {}, k), v))));
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
