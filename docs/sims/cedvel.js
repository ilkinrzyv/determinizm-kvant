// 6.8 — The comparative table with filters. Rows are the §6.8 table itself (shared with xerite.js).
// Check: deterministic ("Bəli…") = Bohm, Everett, superdeterminism; local ("Lokal…") = Everett, QBism, relational,
// superdeterminism, retrocausal; both at once = Everett and superdeterminism only (cf. figure 4).
import { h, lifecycle } from "./lib/core.js";
import { frame, segmented, stat } from "./lib/ui.js";
import { HEAD, ROWS } from "./xerite.js";

export const detOf = (r) => (/^Bəli/.test(r[3]) ? "beli" : /^Yox/.test(r[3]) ? "yox" : "diger");
export const locOf = (r) => (/^Lokal/.test(r[4]) ? "lokal" : /^Qeyri-lokal/.test(r[4]) ? "qeyri" : "diger");
export const colOf = (r) => (/^Yoxdur/.test(r[2]) ? "yox" : "var");
export const filter = (f) => ROWS.filter((r) => (f.det === "all" || detOf(r) === f.det) && (f.loc === "all" || locOf(r) === f.loc) && (f.col === "all" || colOf(r) === f.col));

export default function mount(el) {
  const f = { det: "all", loc: "all", col: "all" };
  const ui = frame(el, {
    title: "Müqayisəli cədvəl: süzgəclə",
    tag: "Alət 6.8",
    question: "6.8-dəki müqayisəli cədvəl süzgəclə: hər interpretasiyanın determinizmə, lokallığa və kollapsa münasibəti. Süzgəcləri birləşdirərək hansı interpretasiyaların hansı xassələri birlikdə saxladığını görmək olar.",
    ask: [
      ["Lokal determinizm mümkündürmü?", "Sadə, Laplas tipli lokal determinizm Bell testləri ilə istisna olunub: lokal qalmaq istəyən deterministik nəzəriyyə çoxlu dünyaları və ya statistik müstəqilliyin pozulmasını, qeyri-lokal olan isə parametr qeyri-lokallığını qəbul etməlidir.", "6.8"],
      ["Seçim nəyə söykənir?", "Hazırda seçim əsasən empirik olmayan meyarlara söykənir: sadəlik, ontoloji qənaət, lokallıq, nisbilik nəzəriyyəsi ilə uyğunluq və ölçmə probleminin ardıcıl həlli.", "6.9"],
    ],
    result: "Həm deterministik, həm lokal olan yalnız iki interpretasiya var və hər biri öz qiymətini ödəyir: Everett tək nəticədən, superdeterminizm ölçmə müstəqilliyindən imtina edir. Bu, Bell teoreminin (5.5) cədvəldəki əksidir.",
  });
  ui.body.style.display = "block";
  const list = h("div", { style: "display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,15rem),1fr));gap:.7rem" });
  ui.body.append(list);
  const row = (label, seg) => h("div", { style: "display:flex;flex-wrap:wrap;align-items:center;gap:.4rem;width:100%" }, h("span", { class: "mono", style: "min-width:7.5rem" }, label), seg.el);
  ui.controls.append(
    row("Determinizm", segmented([["all", "Hamısı"], ["beli", "Bəli"], ["yox", "Yox"], ["diger", "Digər"]], f.det, (v) => { f.det = v; draw(); })),
    row("Lokallıq", segmented([["all", "Hamısı"], ["lokal", "Lokal"], ["qeyri", "Qeyri-lokal"], ["diger", "Digər"]], f.loc, (v) => { f.loc = v; draw(); })),
    row("Kollaps", segmented([["all", "Hamısı"], ["var", "Var (hər hansı formada)"], ["yox", "Yoxdur"]], f.col, (v) => { f.col = v; draw(); })));
  // Filters and count above the cards: on a phone the cards are a few screens long
  ui.body.before(ui.controls, ui.readout);
  ui.readout.style.marginBottom = ".9rem";
  const R = { n: stat("Uyğun gələn") };
  ui.readout.append(R.n.el);

  function draw() {
    const rows = filter(f);
    list.replaceChildren(...rows.map((r) => h("div", { class: "card" },
      h("b", { style: `font:500 1.05rem var(--font-display);color:${detOf(r) === "beli" ? "var(--laplas)" : detOf(r) === "yox" ? "var(--born)" : "var(--ink)"}` }, r[0]),
      h("div", { class: "kv", style: "grid-template-columns:1fr" }, HEAD.slice(1).map((k, i) => h("div", {}, h("span", {}, k), r[i + 1]))))));
    if (!rows.length) list.append(h("p", { class: "note" }, "Bu birləşmədə interpretasiya yoxdur."));
    R.n.set(`${rows.length} / ${ROWS.length}`);
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
