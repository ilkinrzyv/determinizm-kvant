// 4.1 — The measurement problem step by step: a linear U entangles the electron with the pointer.
// Text: book/05-addim4-olcme.md §4.1 (six steps, owner's wording). Basis: electron {↑, ↓} ⊗ pointer {G₀, G↑, G↓}.
// U maps ↑G₀ → ↑G↑ and ↓G₀ → ↓G↓ (a permutation, so unitary). Checks: U is linear, so
// (α↑ + β↓)G₀ → α ↑G↑ + β ↓G↓; the pointer then reads G↑ with weight |α|² and G↓ with |β|², both non-zero — no
// single definite reading follows from U alone.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

// index = 3·e + g, e ∈ {0: ↑, 1: ↓}, g ∈ {0: G₀, 1: G↑, 2: G↓}
const PERM = [1, 0, 2, 5, 4, 3]; // ↑G₀↔↑G↑, ↓G₀↔↓G↓
export const U = (v) => { const o = new Array(6).fill(0); v.forEach((a, i) => { o[PERM[i]] += a; }); return o; };
export const prepare = (a, b) => [a, 0, 0, b, 0, 0];
export const pointer = (v) => [0, 1, 2].map((g) => v[g] ** 2 + v[3 + g] ** 2); // P(G₀), P(G↑), P(G↓)

export const STEPS = [
  "Elektron superpozisiyadadır: α|↑⟩ + β|↓⟩.",
  "Ölçmə cihazı da atomlardan ibarətdir, deməli o da kvant sistemidir. Onun göstəricisinin üç halı var: “hazır” (G₀), “↑ göstərir” (G↑) və “↓ göstərir” (G↓).",
  "Cihaz düzgün işləyirsə, ↑ elektronu göstəricini G↑ halına, ↓ elektronu isə G↓ halına keçirir.",
  "Şrödinger tənliyi xətti olduğu üçün superpozisiya cihaza ötürülür: α|↑⟩|G↑⟩ + β|↓⟩|G↓⟩.",
  "Nəticədə cihazın özü “↑ göstərir” və “↓ göstərir” hallarının superpozisiyasına düşür. Lakin biz həmişə yalnız bir müəyyən nəticə görürük.",
  "Deməli, ya Şrödinger tənliyi ölçmə zamanı pozulur, ya dalğa funksiyası reallığın tam təsviri deyil, ya da hər iki nəticə həqiqətən reallaşır.",
];

export default function mount(el, opts = {}) {
  let step = 0, p = 0.5, rnd = mulberry32(+opts.seed || 6), seen = [0, 0], last = null;
  const ui = frame(el, {
    title: "Ölçmə problemi addım-addım",
    tag: "Alət 4.1",
    question: "Ölçmə problemi (4.1): ölçmə cihazı da atomlardan ibarətdir, yəni o da kvant sistemidir. Əgər hər şey xətti Şrödinger tənliyi ilə dəyişirsə, elektronun superpozisiyası onu ölçən cihaza da keçir — biz isə həmişə yalnız bir nəticə görürük. Alət 4.1-in altı addımını ardıcıl göstərir.",
    ask: [
      ["Problem nədədir?", "Şrödinger tənliyi deterministikdirsə və ölçmə cihazları da kvant sistemləridirsə, ölçmə nəticələrinin təsadüfiliyi haradan gəlir?", "4"],
      ["Cihaz niyə superpozisiyaya düşür?", "Şrödinger tənliyi xətti olduğu üçün superpozisiya cihaza ötürülür", "4.1"],
      ["Bəs biz nə görürük?", "Lakin biz həmişə yalnız bir müəyyən nəticə görürük.", "4.1"],
      ["Hansı yollar qalır?", "Deməli, ya Şrödinger tənliyi ölçmə zamanı pozulur, ya dalğa funksiyası reallığın tam təsviri deyil, ya da hər iki nəticə həqiqətən reallaşır.", "4.1"],
    ],
    legend: [
      ["l", "dalğa funksiyasının tərkib hissələri (qalınlıq — çəki)"],
      ["b", "bizim gördüyümüz göstərici"],
    ],
    result: "Xətti tənlik hər iki budağı saxlayır (α|↑⟩|G↑⟩ + β|↓⟩|G↓⟩), baxanda isə həmişə tək göstərici görünür: G↑ təxminən |α|², G↓ isə |β|² tezliklə. 6-cı addım bu ziddiyyətin üç çıxışıdır: ya tənlik ölçmədə pozulur, ya dalğa funksiyası tam təsvir deyil, ya da hər iki nəticə real olur (bax: 4.3).",
  });
  const cv = h("canvas", { style: "height:230px", role: "img", "aria-label": "Elektron və cihaz göstəricisi" });
  const card = h("div", { class: "card note", "aria-live": "polite" });
  ui.body.append(cv, card);
  const prev = button("← Əvvəlki", () => go(step - 1)), next = button("Növbəti →", () => go(step + 1));
  const look = button("Bax", () => { const up = rnd() < p; seen[up ? 0 : 1]++; last = up; draw(); });
  const sA = slider("|α|²", { min: 0.05, max: 0.95, step: 0.05, value: p, format: (v) => fmt(v) }, (v) => { p = v; seen = [0, 0]; last = null; draw(); });
  ui.controls.append(prev, next, look);
  ui.more.append(h("div", { class: "controls" }, sA.el));
  const R = { s: stat("Addım"), g: stat("Göstərici: G↑ / G↓ çəkisi", "l", "tənliyə görə: hər iki budaq qalır"), o: stat("Gördüklərimiz: G↑ / G↓", "b", "hər baxışda yalnız biri") };
  ui.readout.append(R.s.el, R.g.el, R.o.el);
  function go(k) { step = Math.max(0, Math.min(5, k)); last = null; draw(); }

  function dial(g, t, cx, cy, r, needles) {
    g.strokeStyle = t.ink2; g.lineWidth = 1.2; g.beginPath(); g.arc(cx, cy, r, Math.PI, 2 * Math.PI); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "center";
    [["G↑", -0.75], ["G₀", 0], ["G↓", 0.75]].forEach(([s, a]) => g.fillText(s, cx + Math.sin(a) * (r + 12), cy - Math.cos(a) * (r + 12) + 3));
    for (const [a, wgt, col] of needles) {
      g.strokeStyle = col; g.lineWidth = 1 + 5 * wgt; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.sin(a) * r * 0.9, cy - Math.cos(a) * r * 0.9); g.stroke();
    }
    g.fillStyle = t.ink; g.beginPath(); g.arc(cx, cy, 3, 0, 7); g.fill(); g.textAlign = "start";
  }
  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), a = Math.sqrt(p), b = Math.sqrt(1 - p);
    const after = step >= 3 ? U(prepare(a, b)) : prepare(a, b), P = pointer(after);
    g.clearRect(0, 0, w, H);
    // electron: two amplitude bars
    const ex = Math.min(70, w * 0.18), base = H * 0.72, hh = H * 0.5;
    g.font = `500 13px ${t.mono}`; g.fillStyle = t.ink2; g.textAlign = "center"; g.fillText("elektron", ex, H - 10);
    [[a, "↑", -14], [b, "↓", 14]].forEach(([amp, s, dx]) => {
      g.fillStyle = step === 2 ? t.ink3 : t.laplas; g.fillRect(ex + dx - 7, base - amp * amp * hh, 14, amp * amp * hh);
      g.fillStyle = t.ink2; g.fillText(s, ex + dx, base + 14);
    });
    // pointer dial(s)
    const r = Math.min(70, w * 0.16), cx = w * 0.62, cy = H * 0.68;
    g.textAlign = "start"; g.fillStyle = t.ink2; g.fillText("cihaz", cx - 16, H - 10);
    if (step === 0) { g.fillStyle = t.ink3; g.fillText("cihaz hələ yoxdur", cx - 50, cy - 20); }
    else if (step === 1) dial(g, t, cx, cy, r, [[0, 0.3, t.ink]]);
    else if (step === 2) { dial(g, t, cx - r * 0.75, cy, r * 0.62, [[-0.75, 0.3, t.laplas]]); dial(g, t, cx + r * 0.85, cy, r * 0.62, [[0.75, 0.3, t.laplas]]); g.fillStyle = t.ink3; g.fillText("↑ girsə        ↓ girsə", cx - r * 1.2, 16); }
    else if (step >= 3) {
      const nd = [[-0.75, P[1], t.laplas], [0.75, P[2], t.laplas]];
      if (step >= 4 && last != null) nd.push([last ? -0.75 : 0.75, 0.5, t.born]);
      dial(g, t, cx, cy, r, nd);
    }
    // arrow electron → device
    if (step >= 2) { g.strokeStyle = t.ink3; g.lineWidth = 1; g.beginPath(); g.moveTo(ex + 34, base - 20); g.lineTo(cx - r - 22, base - 20); g.stroke(); g.fillStyle = t.ink3; g.fillText(step >= 3 ? "Û" : "", (ex + cx - r) / 2, base - 26); }
    card.replaceChildren(h("b", {}, `${step + 1}. `), STEPS[step]);
    prev.disabled = step === 0; next.disabled = step === 5; look.disabled = step < 4;
    R.s.set(`${step + 1} / 6`); R.g.set(step >= 3 ? `${fmt(P[1])} / ${fmt(P[2])}` : "—"); R.o.set(`${fmtInt(seen[0])} / ${fmtInt(seen[1])}`);
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
