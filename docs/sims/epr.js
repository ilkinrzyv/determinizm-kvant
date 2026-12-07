// 5.1 — The EPR argument (1935) with an EPR pair: x_B = x_A and p_B = −p_A. Text: book/06-addim5-bell.md §5.1.
// Alice measures position or momentum of A (a random outcome); the matching value of B is then predicted with
// certainty without touching B. Checks: sampled pairs have x_A − x_B = 0 and p_A + p_B = 0 exactly, while x_A alone is
// spread (unpredictable); hence the reality criterion assigns B both a position and a momentum (step 4).
import { mulberry32, fmt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, stat } from "./lib/ui.js";

const gauss = (rnd) => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
export function pair(rnd) { const x = gauss(rnd), p = gauss(rnd); return { xA: x, xB: x, pA: p, pB: -p }; }
export const STEPS = [
  ["Reallıq meyarı", "Sistemi heç bir şəkildə pozmadan bir kəmiyyətin qiymətini dəqiq proqnozlaşdıra biliriksə, həmin kəmiyyətə uyğun “reallıq elementi” mövcuddur."],
  ["Dolaşıqlıq", "Cütün A hissəciyinin mövqeyini ölçməklə B-nin mövqeyini, A-nın impulsunu ölçməklə isə B-nin impulsunu dəqiq proqnozlaşdırmaq olar."],
  ["Lokallıq", "A üzərində aparılan ölçmə uzaqdakı B-yə təsir göstərə bilməz."],
  ["", "Deməli, B-nin həm mövqeyi, həm də impulsu reallıq elementləridir."],
  ["", "Kvant mexanikası isə onlara eyni anda dəqiq qiymət vermir. Nəticə: kvant mexanikası natamamdır."],
];

export default function mount(el, opts = {}) {
  let rnd = mulberry32(+opts.seed || 15), kind = "x", cur = null, step = 1, log = [];
  const ui = frame(el, {
    title: "EPR: uzaqdakı hissəciyi pozmadan proqnozlaşdırmaq",
    tag: "Alət 5.1",
    question: "EPR arqumenti (1935): Eynşteyn, Podolski və Rozen kvant mexanikasının natamam olduğunu göstərmək istəyirdilər. Dolaşıq cütdə B-nin mövqeyi A-nınkına bərabərdir, impulsu isə əks işarəlidir: A-nı ölçməklə B-ni ona toxunmadan dəqiq proqnozlaşdırmaq olur.",
    ask: [
      ["Reallıq meyarı nədir?", "sistemi heç bir şəkildə pozmadan bir kəmiyyətin qiymətini dəqiq proqnozlaşdıra biliriksə, həmin kəmiyyətə uyğun “reallıq elementi” mövcuddur.", "5.1"],
      ["EPR nə nəticə çıxarır?", "Kvant mexanikası isə onlara eyni anda dəqiq qiymət vermir. Nəticə: kvant mexanikası natamamdır.", "5.1"],
      ["Gizli proqram nə idi?", "EPR-in gizli proqramı determinizmin bərpası idi: tam nəzəriyyə ölçmə nəticələrini əvvəlcədən müəyyən edən əlavə dəyişənlərə — gizli parametrlərə — malik olmalıdır.", "5.1"],
    ],
    view: {
      options: [
        ["x", "A-nın mövqeyi", "Alisa A-nın mövqeyini ölçür: nəticə hər dəfə təsadüfidir, amma B-nin mövqeyi dərhal dəqiq məlum olur (x_B = x_A)."],
        ["p", "A-nın impulsu", "Alisa A-nın impulsunu ölçür: nəticə yenə təsadüfidir, amma B-nin impulsu dərhal məlum olur (p_B = −p_A). EPR-ə görə, deməli, B-nin hər ikisi reallıq elementidir."],
      ],
      value: "x", story: 7,
      onchange: (v) => { kind = v; cur = pair(rnd); log.push([kind, cur]); if (log.length > 40) log.shift(); draw(); },
    },
    legend: [
      ["b", "Alisanın təsadüfi nəticəsi (A)"],
      ["l", "B üçün dəqiq proqnoz"],
      ["ld", "dolaşıq cütün əlaqəsi"],
    ],
    result: "Alisa nəyi ölçəcəyini B uçarkən seçə bilər və hər iki halda B-nin qiymətini dəqiq bilir. Lokallıq doğrudursa, bu ölçmə B-yə təsir etmir; deməli, B-nin həm mövqeyi, həm impulsu “reallıq elementi”dir. Kvant mexanikası isə onlara eyni anda dəqiq qiymət vermir — EPR-in nəticəsi: nəzəriyyə natamamdır. Bu arqumentin fərziyyələrini sonra Bell teoremi sınağa çəkir (5.3).",
  });
  const cv = h("canvas", { style: "height:200px", role: "img", "aria-label": "Mənbə, A və B hissəcikləri" });
  const card = h("div", { class: "card note", "aria-live": "polite" });
  ui.body.append(cv, card);
  const prev = button("← Əvvəlki", () => go(step - 1)), next = button("Növbəti →", () => go(step + 1));
  ui.controls.append(button("Cüt burax və ölç", () => { cur = pair(rnd); log.push([kind, cur]); if (log.length > 40) log.shift(); draw(); }), prev, next);
  const R = { a: stat("Alisanın nəticəsi", "b", "hər dəfə təsadüfi"), b: stat("B üçün proqnoz", "l", "x_B = x_A, p_B = −p_A"), c: stat("Yoxlama (B ölçülsə)", "", "proqnoz həmişə doğru çıxır") };
  ui.readout.append(R.a.el, R.b.el, R.c.el);
  function go(k) { step = Math.max(0, Math.min(4, k)); draw(); }

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), cy = H * 0.45, sx = w / 2, ax = w * 0.12, bxx = w * 0.88;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.laplas; g.lineWidth = 1; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(ax, cy); g.lineTo(bxx, cy); g.stroke(); g.setLineDash([]);
    g.fillStyle = t.ink; g.fillRect(sx - 9, cy - 9, 18, 18);
    g.font = `500 12px ${t.mono}`; g.textAlign = "center"; g.fillStyle = t.ink3; g.fillText("mənbə", sx, cy + 26);
    const det = (x, lab) => { g.strokeStyle = t.ink2; g.lineWidth = 1.2; g.strokeRect(x - 14, cy - 26, 28, 52); g.fillStyle = t.ink2; g.fillText(lab, x, cy + 42); };
    det(ax, "A · Alisa"); det(bxx, "B · uzaqda");
    // history of Alice's outcomes as dots along a small axis under A, predictions under B
    const sc = Math.min(60, w * 0.09);
    for (const [k, c] of log) {
      if (k !== kind) continue;
      const va = k === "x" ? c.xA : c.pA, vb = k === "x" ? c.xB : c.pB;
      g.fillStyle = t.born; g.globalAlpha = 0.5; g.beginPath(); g.arc(ax + Math.max(-2.5, Math.min(2.5, va)) * sc / 2.5, H - 16, 2.2, 0, 7); g.fill();
      g.fillStyle = t.laplas; g.beginPath(); g.arc(bxx + Math.max(-2.5, Math.min(2.5, vb)) * sc / 2.5, H - 16, 2.2, 0, 7); g.fill(); g.globalAlpha = 1;
    }
    g.strokeStyle = t.rule; g.beginPath(); g.moveTo(ax - sc, H - 10); g.lineTo(ax + sc, H - 10); g.moveTo(bxx - sc, H - 10); g.lineTo(bxx + sc, H - 10); g.stroke();
    if (cur) {
      g.fillStyle = t.born; g.beginPath(); g.arc(ax, cy, 6, 0, 7); g.fill();
      g.strokeStyle = t.laplas; g.lineWidth = 2; g.beginPath(); g.arc(bxx, cy, 8, 0, 7); g.stroke();
    }
    g.textAlign = "start";
    const sym = kind === "x" ? "x" : "p";
    if (cur) {
      const va = kind === "x" ? cur.xA : cur.pA, vb = kind === "x" ? cur.xB : cur.pB;
      R.a.set(`${sym}_A = ${fmt(va)}`); R.b.set(`${sym}_B = ${fmt(vb)}`);
      R.c.set(Math.abs(kind === "x" ? cur.xA - cur.xB : cur.pA + cur.pB) < 1e-12 ? "dəqiq üst-üstə düşür" : "fərqlidir");
    } else { R.a.set("—"); R.b.set("—"); R.c.set("—"); }
    const [head, text] = STEPS[step];
    card.replaceChildren(h("b", {}, `${step + 1}. ${head ? head + ": " : ""}`), text);
    prev.disabled = step === 0; next.disabled = step === 4;
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
