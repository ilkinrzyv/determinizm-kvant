// 6.7 — Retrocausality on a spacetime diagram (c = 1, 45° light cones). Text: book/07-addim6-interpretasiyalar.md
// §6.7 (and 5.5, way 4): Bell correlations explained "within light cones, but with an influence directed backward in
// time". Alice's and Bob's measurements are spacelike separated. Checks: the direct A–B link is spacelike
// (|Δx| > |Δt|), so it lies outside the cones (Bohm's non-local link); the retrocausal zigzag A → source → B uses
// only segments with |Δx| ≤ |Δt|, one of them running backward in time.
import { theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, segmented, slider, stat } from "./lib/ui.js";

export const kind = ([x1, t1], [x2, t2]) => { const dx = Math.abs(x2 - x1), dt = Math.abs(t2 - t1); return dx > dt + 1e-12 ? "spacelike" : dx < dt - 1e-12 ? "timelike" : "lightlike"; };
export const events = (d) => ({ S: [0, 0], A: [-d, d * 0.8 + 0.4], B: [d, d * 0.8 + 0.4] }); // source, Alice, Bob (x, t)
export function links(mode, E) {
  if (mode === "nonlok") return [[E.A, E.B, "+"]];
  if (mode === "retro") return [[E.A, E.S, "−"], [E.S, E.B, "+"]];
  return [];
}
export const MODES = {
  lok: ["Lokal, yalnız irəli", "Təsirlər yalnız işıq konusları daxilində və yalnız gələcəyə yönəlir. Alisanın parametr seçimi Bobun nəticəsinə çata bilmir: bu, Bell bərabərsizliyinə tabe olan çərçivədir."],
  nonlok: ["Qeyri-lokal (de Broyl–Bom)", "Əlaqə işıq konusundan kənardadır: Alisanın ölçməsi uzaqdakı Boba “ani” təsir edir. Bu, Bell pozulmasından sonra determinizmi saxlamağın birinci yoludur."],
  retro: ["Retrokauzal", "Gələcək ölçmə parametrləri hissəciklərin keçmiş vəziyyətinə təsir edir. Bu halda Bell korrelyasiyaları işıq konusları daxilində, lakin zamanda geriyə yönəlmiş təsirlə izah oluna bilər."],
};

export default function mount(el) {
  let mode = "retro", d = 1;
  const ui = frame(el, {
    title: "Retrokauzallıq: işıq konusunda zigzaq",
    tag: "Alət 6.7",
    question: "Retrokauzal yanaşmalar (6.7): gələcək ölçmə parametrləri hissəciklərin keçmiş vəziyyətinə təsir edə bilər. Fəza-zaman diaqramında üç izahı müqayisə edin: şaquli ox zaman, üfüqi ox məkandır, 45°-lik xətlər işıq konuslarıdır.",
    steps: [
      "«Lokal, yalnız irəli» seçin: təsirlər konus daxilində və yalnız gələcəyə gedir — bu çərçivə Bell bərabərsizliyinə tabedir.",
      "«Qeyri-lokal (de Broyl–Bom)» seçin: A ilə B arasındakı birbaşa əlaqə konusdan kənara çıxır.",
      "«Retrokauzal» seçin: yol A-dan mənbəyə geriyə, oradan B-yə gedir; hər hissəsi konus daxilindədir, amma bir hissəsi zamanda geriyədir. «A–B məsafəsi» ölçmələrin aralığını dəyişir.",
    ],
    legend: [
      ["l", "işıq konusları"],
      ["b", "təsirin yolu (qırıq hissə — zamanda geriyə)"],
      ["k", "hadisələr: mənbə S, ölçmələr A və B"],
    ],
    result: "A ilə B arasında heç bir işıq siqnalı ola bilməz. Bom nəzəriyyəsi korrelyasiyanı konusdan kənar, “ani” əlaqə ilə izah edir; retrokauzal modellər isə konus daxilində qalır, amma təsirin bir hissəsini zamanda geriyə yönəldir. Bu, Bell pozulmasından sonra determinizmi saxlamağın dördüncü yoludur (5.5).",
  });
  const cv = h("canvas", { style: "height:300px", role: "img", "aria-label": "Məkan–zaman diaqramı" });
  const card = h("div", { class: "card note", "aria-live": "polite" });
  ui.body.append(cv, card);
  ui.controls.append(segmented(Object.entries(MODES).map(([k, v]) => [k, v[0]]), mode, (v) => { mode = v; draw(); }).el,
    slider("A–B məsafəsi", { min: 0.5, max: 1.6, step: 0.05, value: d, format: (v) => v.toFixed(2).replace(".", ",") }, (v) => { d = v; draw(); }).el);
  const R = { ab: stat("A–B intervalı", "", "fəzavari: arada işıq siqnalı ola bilməz"), path: stat("Əlaqə yolu", "l") };
  ui.readout.append(R.ab.el, R.path.el);

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), E = events(d), sc = Math.min(w / 4.2, H / 3.4), ox = w / 2, oy = H - 22;
    const P = ([x, tt]) => [ox + x * sc, oy - tt * sc];
    g.clearRect(0, 0, w, H);
    g.font = `500 10px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("t ↑", 6, 14); g.fillText("x →", w - 28, oy + 16);
    const cone = (ev, up) => { const [X, Y] = P(ev), L = sc * 2.2; g.strokeStyle = t.laplas; g.lineWidth = 1; g.globalAlpha = 0.6; g.beginPath(); g.moveTo(X - L, Y - (up ? L : -L)); g.lineTo(X, Y); g.lineTo(X + L, Y - (up ? L : -L)); g.stroke(); g.globalAlpha = 1; };
    cone(E.S, true); cone(E.A, false); cone(E.B, false);
    g.fillStyle = t.laplasSoft; g.beginPath(); const [sx, sy] = P(E.S); g.moveTo(sx, sy); g.lineTo(sx - sc * 2.2, sy - sc * 2.2); g.lineTo(sx + sc * 2.2, sy - sc * 2.2); g.closePath(); g.fill();
    // particle worldlines (Laplace layer)
    g.strokeStyle = t.ink2; g.lineWidth = 1.2; for (const ev of [E.A, E.B]) { g.beginPath(); g.moveTo(...P(E.S)); g.lineTo(...P(ev)); g.stroke(); }
    for (const [a, b, dir] of links(mode, E)) {
      g.strokeStyle = t.born; g.lineWidth = 2.4; g.setLineDash(dir === "−" ? [6, 4] : []);
      const [x1, y1] = P(a), [x2, y2] = P(b); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]);
      const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, an = Math.atan2(y2 - y1, x2 - x1);
      g.fillStyle = t.born; g.beginPath(); g.moveTo(mx + 8 * Math.cos(an), my + 8 * Math.sin(an));
      g.lineTo(mx + 8 * Math.cos(an + 2.5), my + 8 * Math.sin(an + 2.5)); g.lineTo(mx + 8 * Math.cos(an - 2.5), my + 8 * Math.sin(an - 2.5)); g.fill();
    }
    for (const [k, ev, lab] of [["S", E.S, "mənbə"], ["A", E.A, "A · Alisa"], ["B", E.B, "B · Bob"]]) {
      const [X, Y] = P(ev); g.fillStyle = t.ink; g.beginPath(); g.arc(X, Y, 5, 0, 7); g.fill();
      g.fillStyle = t.ink2; g.textAlign = "center"; g.fillText(lab, X, Y + (k === "S" ? 16 : -10));
    }
    g.textAlign = "start";
    card.replaceChildren(h("b", {}, MODES[mode][0] + ". "), MODES[mode][1]);
    const ls = links(mode, E);
    R.ab.set(kind(E.A, E.B) === "spacelike" ? "məkanabənzər" : "zamanabənzər");
    R.path.set(!ls.length ? "yoxdur" : ls.every(([a, b]) => kind(a, b) !== "spacelike") ? "konus daxilində" : "konusdan kənarda");
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
