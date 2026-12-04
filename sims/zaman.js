// 7.3 — Three models of time: block universe, growing block, branching future. Text: book/08-addim7-felsefe.md §7.3.
// A toy world records one event per time step. Block: all events, past and future, exist (deterministic law);
// growing block: only events up to "now" exist, each new one is a chance outcome; branching (Everett): from "now" every
// possibility is realised. Checks: the growing block has no events after "now"; the branching model has 2ᵏ futures
// after k steps; the block's events do not depend on where "now" is.
import { mulberry32, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, segmented, stat } from "./lib/ui.js";

export const STEPS = 12;
export const blockWorld = () => Array.from({ length: STEPS + 1 }, (_, k) => Math.sin(k * 0.7) * 0.8); // fixed by the law
export const grow = (past, rnd) => [...past, (past.at(-1) ?? 0) + (rnd() < 0.5 ? 0.35 : -0.35)];
export const futures = (k) => 2 ** k;
export const VIEWS = {
  blok: ["Blok kainat", "Xüsusi nisbilik nəzəriyyəsində eyni zamanlılığın nisbiliyi keçmiş, indi və gələcəyin eyni dərəcədə real olduğu mənzərəni dəstəkləyir (Putnam 1967). Bu mənzərə determinizmlə təbii şəkildə uyğunlaşır.", "“Sabah dəniz döyüşü olacaq” artıq doğru və ya yalandır."],
  boyuyen: ["Kollaps və açıq gələcək", "Obyektiv kollaps nəzəriyyələri gələcəyin hələ müəyyən olmadığı mənzərəni, məsələn, “böyüyən blok” modelini dəstəkləyə bilər. Lakin kollapsın nisbilik nəzəriyyəsi ilə uyğunlaşdırılması özü problemlidir.", "Aristotel: mülahizə indi nə doğru, nə də yalandır."],
  budaq: ["Everett və budaqlanan gələcək", "Everett interpretasiyasında gələcək açıq deyil, budaqlanmış ağacdır: bütün imkanlar reallaşır. “Açıq gələcək” intuisiyası burada subyektiv perspektivə çevrilir.", "Bir budaqda doğru, digərində yalan."],
};

export default function mount(el, opts = {}) {
  let view = "blok", now = 5, rnd = mulberry32(+opts.seed || 40), past = [0], play = !reducedMotion(), acc = 0;
  const block = blockWorld();
  const ui = frame(el, {
    title: "Zamanın üç modeli",
    tag: "Alət 7.3",
    question: "Zaman və açıq gələcək (7.3): fizikanın determinizm barədə cavabı zamanın təbiəti haqqında nə deyir? Alət eyni oyuncaq dünyanı üç modeldə göstərir: hər addımda bir hadisə qeyd olunur, şaquli xətt “indi”dir.",
    steps: [
      "«Blok kainat» seçin və «Başlat» düyməsini basın: “indi” irəliləyir, amma gələcək hadisələr artıq oradadır və “indi”nin harada olmasından asılı deyil.",
      "«Böyüyən blok» seçin: “indi”dən sonra heç nə yoxdur, hər yeni hadisə təsadüfən əlavə olunur.",
      "«Budaqlanan (Everett)» seçin: “indi”dən bütün imkanlar budaqlar şəklində reallaşır. Hər modeldə Aristotelin “sabah dəniz döyüşü olacaq” mülahizəsinin statusuna baxın.",
    ],
    legend: [
      ["l", "qanunla müəyyən olunmuş hadisələr; Everett budaqları"],
      ["b", "təsadüfən əlavə olunan hadisələr"],
    ],
    result: "Blok kainat determinizmlə təbii şəkildə uyğunlaşır; böyüyən blok obyektiv kollaps nəzəriyyələrinin açıq gələcəyinə uyğun gəlir; Everettdə isə gələcək açıq deyil, budaqlanmış ağacdır və “açıq gələcək” intuisiyası subyektiv perspektivə çevrilir. Fundamental indeterminizm Aristotelin mövqeyinə fiziki əsas verə bilər, amma məntiqi determinizm fiziki determinizmdən müstəqildir.",
  });
  const cv = h("canvas", { style: "height:240px", role: "img", "aria-label": "Zaman modeli" });
  const card = h("div", { class: "card note", "aria-live": "polite" });
  ui.body.append(cv, card);
  const playB = button(play ? "Dayan" : "Başlat", () => { play = !play; playB.textContent = play ? "Dayan" : "Başlat"; life.kick(); });
  ui.controls.append(segmented([["blok", "Blok kainat"], ["boyuyen", "Böyüyən blok"], ["budaq", "Budaqlanan (Everett)"]], view, (v) => { view = v; draw(); }).el, playB,
    button("Yenidən", () => { now = 1; past = [0]; rnd = mulberry32((Math.random() * 1e9) | 0); draw(); }));
  const R = { s: stat("“Sabah dəniz döyüşü olacaq”", "", "bu modeldə mülahizənin statusu") };
  ui.readout.append(R.s.el);

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), L = 16, Rr = w - 16, X = (k) => L + (k / STEPS) * (Rr - L), Y = (v) => H / 2 - v * (H * 0.32);
    g.clearRect(0, 0, w, H);
    g.fillStyle = t.paper; g.fillRect(X(now), 0, Rr - X(now) + 16, H);
    g.strokeStyle = t.ink; g.lineWidth = 1.5; g.beginPath(); g.moveTo(X(now), 8); g.lineTo(X(now), H - 8); g.stroke();
    g.font = `500 10px ${t.mono}`; g.fillStyle = t.ink2; g.fillText("indi", X(now) + 4, 16); g.fillText("keçmiş", L, H - 6); g.fillText("gələcək", Rr - 46, H - 6);
    if (view === "blok") {
      g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath(); block.forEach((v, k) => (k ? g.lineTo(X(k), Y(v)) : g.moveTo(X(k), Y(v)))); g.stroke();
      g.fillStyle = t.laplas; block.forEach((v, k) => { g.beginPath(); g.arc(X(k), Y(v), 3, 0, 7); g.fill(); });
    } else if (view === "boyuyen") {
      const p = past.slice(0, now + 1);
      g.strokeStyle = t.ink3; g.lineWidth = 1; g.beginPath(); p.forEach((v, k) => (k ? g.lineTo(X(k), Y(v)) : g.moveTo(X(k), Y(v)))); g.stroke();
      g.fillStyle = t.born; p.forEach((v, k) => { g.beginPath(); g.arc(X(k), Y(v), 3.2, 0, 7); g.fill(); });
      g.fillStyle = t.ink3; g.textAlign = "center"; g.fillText("hələ heç nə yoxdur", (X(now) + Rr) / 2, H / 2); g.textAlign = "start";
    } else {
      const base = past.slice(0, now + 1);
      g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath(); base.forEach((v, k) => (k ? g.lineTo(X(k), Y(v)) : g.moveTo(X(k), Y(v)))); g.stroke();
      const depth = Math.min(5, STEPS - now);
      const tree = (k, v, d) => { if (d === 0) return; for (const s of [0.35, -0.35]) { g.globalAlpha = 0.25 + 0.6 / (depth - d + 1); g.beginPath(); g.moveTo(X(k), Y(v)); g.lineTo(X(k + 1), Y(v + s)); g.stroke(); tree(k + 1, v + s, d - 1); } };
      g.lineWidth = 1; tree(now, base.at(-1), depth); g.globalAlpha = 1;
      g.fillStyle = t.born; g.beginPath(); g.arc(X(now), Y(base.at(-1)), 4, 0, 7); g.fill();
    }
    card.replaceChildren(h("b", {}, VIEWS[view][0] + ". "), VIEWS[view][1]);
    R.s.set(VIEWS[view][2]);
  }
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    acc += dt * 1.2; if (acc < 1) return false; acc = 0;
    now++; if (past.length <= now) past = grow(past, rnd);
    if (now >= STEPS) { now = 1; past = [0]; }
  });
  for (let k = 0; k < now; k++) past = grow(past, rnd);
  draw();
  return { destroy: () => life.stop() };
}
