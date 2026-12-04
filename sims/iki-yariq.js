// 3.8 — Single-electron interference (Fraunhofer far field, screen coordinate u = x/λL).
// I(u) = sinc²(π a u) · cos²(π d u): fringes spaced 1/d (i.e. λL/d) under the single-slit envelope.
// With a which-path detector the two slits add incoherently: I(u) = sinc²(π a u), fringes vanish.
// Checks: fringe spacing 1/d, contrast 1 without and 0 with the detector, sampled histogram follows I(u).
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

const sinc2 = (x) => (x === 0 ? 1 : (Math.sin(x) / x) ** 2);
export function intensity(u, { d, a, detector }) {
  const env = sinc2(Math.PI * a * u);
  return detector ? env : env * Math.cos(Math.PI * d * u) ** 2;
}
export function sample(rnd, p) {
  for (;;) { const u = rnd() * 2 - 1; if (rnd() < intensity(u, p)) return u; }
}
export const contrast = (p) => (p.detector ? 0 : 1); // central fringes: (Imax − Imin)/(Imax + Imin)

export default function mount(el, opts = {}) {
  const p = { d: +opts.d || 4, a: +opts.a || 0.8, detector: false };
  const S = { dots: [], N: 0, play: !reducedMotion(), showL: true, showB: true, rnd: mulberry32(+opts.seed || 1989), acc: 0 };
  const ui = frame(el, {
    title: "Tək elektron interferensiyası",
    tag: "Alət 3.8",
    question: "İki yarıq təcrübəsi tək elektronla (3.8): elektronlar bir-bir göndərilir və hər biri ekranda bir nöqtə qoyur. Tək elektronun harada düşəcəyini heç nə demir, amma minlərlə nöqtə dalğa funksiyasının dəqiq proqnozunu — interferensiya zolaqlarını — yaradır.",
    steps: [
      "«Başlat» (və ya «+1000») düyməsini basın: nöqtələr əvvəlcə təsadüfi səpələnir, sonra zolaqlara düzülür.",
      "«Hansı yol detektoru» düyməsini basın: hər elektronun hansı yarıqdan keçdiyi ölçülür və zolaqlar yox olur.",
      "«Yarıqlar arası d» və «Yarıq eni a» sürgüləri zolaqların sıxlığını və zərfini dəyişir; «Xətt» və «Nöqtələr» iki qatı ayrıca göstərib-gizlədir.",
    ],
    legend: [
      ["l", "|ψ(x)|²: dalğa funksiyasının proqnozu"],
      ["b", "ayrı-ayrı elektronların düşdüyü yerlər; detektor"],
    ],
    result: "Fərdi hadisə səviyyəsində təsadüf, kollektiv səviyyədə dəqiq statistik qanunauyğunluq: hər elektron təsadüfi yerə düşür, paylanma isə dalğa funksiyası ilə tam müəyyəndir (kontrast 1). Hansı yol məlumatı alınan kimi kontrast 0-a düşür. Təcrübə interpretasiyaya açıqdır: Bom nəzəriyyəsində hər elektronun yeri onun bilinməyən başlanğıc mövqeyi ilə müəyyəndir (3.8).",
  });
  const cv = h("canvas", { style: "height:340px", role: "img", "aria-label": "İki yarıq: ekranda toplanan elektronlar və |ψ|² əyrisi" });
  ui.body.append(cv);
  const clear = () => { S.dots = []; S.N = 0; draw(); };
  const sd = slider("Yarıqlar arası d", { min: 2, max: 8, step: 0.5, value: p.d, format: (v) => fmt(v, 1) }, (v) => { p.d = v; if (p.a > v / 2) { p.a = v / 2; sa.set(p.a); } clear(); });
  const sa = slider("Yarıq eni a", { min: 0.3, max: 2, step: 0.1, value: p.a, format: (v) => fmt(v, 1) }, (v) => { p.a = Math.min(v, p.d / 2); clear(); });
  const playB = button(S.play ? "Dayan" : "Başlat", () => { S.play = !S.play; playB.textContent = S.play ? "Dayan" : "Başlat"; life.kick(); });
  const detB = button("Hansı yol detektoru", () => { p.detector = !p.detector; detB.setAttribute("aria-pressed", String(p.detector)); clear(); }, false);
  const lB = button("Xətt", () => { S.showL = !S.showL; lB.setAttribute("aria-pressed", String(S.showL)); draw(); }, true);
  const bB = button("Nöqtələr", () => { S.showB = !S.showB; bB.setAttribute("aria-pressed", String(S.showB)); draw(); }, true);
  ui.controls.append(sd.el, sa.el, playB, detB, lB, bB, button("+1000", () => { add(1000); draw(); }), button("Sıfırla", clear));
  const r = { n: stat("Elektron sayı", "b"), s: stat("Zolaq arası (λL/d)", "l", "d böyüdükcə zolaqlar sıxlaşır"), c: stat("Zolaq kontrastı", "l", "1 = aydın zolaqlar, 0 = zolaq yoxdur") };
  ui.readout.append(r.n.el, r.s.el, r.c.el);

  function add(k) {
    for (let i = 0; i < k; i++) S.dots.push(sample(S.rnd, p), S.rnd());
    S.N += k;
    if (S.dots.length > 60000) S.dots.splice(0, S.dots.length - 60000);
  }

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el);
    const X = (u) => ((u + 1) / 2) * w;
    const bar = 22, cTop = bar + 22, cH = H * 0.36, sTop = cTop + cH + 16, sBot = H - 8;
    g.clearRect(0, 0, w, H);
    // barrier with two slits (to scale: u-units of the screen are not slit units; schematic only)
    const mid = w / 2, gap = Math.min(w * 0.4, p.d * 22), sw = Math.max(3, p.a * 9);
    g.fillStyle = t.ink3;
    g.fillRect(0, 6, mid - gap / 2 - sw / 2, 6); g.fillRect(mid - gap / 2 + sw / 2, 6, gap - sw, 6); g.fillRect(mid + gap / 2 + sw / 2, 6, w, 6);
    g.font = `500 11px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("ARAKƏSMƏ", 4, bar + 6);
    if (p.detector) { g.fillStyle = t.born; for (const s of [-1, 1]) { g.beginPath(); g.arc(mid + (s * gap) / 2, 9, 5, 0, 7); g.fill(); } g.fillText("DETEKTOR", mid + gap / 2 + 10, bar + 6); }
    if (S.showL) {
      g.strokeStyle = t.laplas; g.lineWidth = 1.5; g.beginPath();
      for (let i = 0; i <= w; i++) { const y = cTop + cH - intensity((i / w) * 2 - 1, p) * cH; i ? g.lineTo(i, y) : g.moveTo(i, y); }
      g.stroke(); g.fillStyle = t.laplas; g.fillText("|ψ(x)|²", 4, cTop + 10);
    }
    g.strokeStyle = t.rule; g.lineWidth = 1; g.strokeRect(0.5, sTop + 0.5, w - 1, sBot - sTop);
    g.fillStyle = t.ink3; g.fillText("EKRAN", 4, sTop - 4);
    if (S.showB) {
      g.fillStyle = t.born; g.globalAlpha = S.N > 8000 ? 0.45 : 0.8;
      for (let i = 0; i < S.dots.length; i += 2) g.fillRect(X(S.dots[i]) - 0.8, sTop + 3 + S.dots[i + 1] * (sBot - sTop - 6), 1.6, 1.6);
      g.globalAlpha = 1;
    }
    r.n.set(fmtInt(S.N)); r.s.set(fmt(1 / p.d)); r.c.set(fmt(contrast(p)));
  }

  const life = lifecycle(el, draw, (dt) => {
    if (!S.play) return "stop";
    if (S.N >= 30000) { S.play = false; playB.textContent = "Başlat"; return "stop"; }
    S.acc += dt * Math.min(2500, 8 + S.N * 0.9); // slow start: single dots are visible, then it speeds up
    const k = Math.floor(S.acc); S.acc -= k;
    if (!k) return false;
    add(k);
  });
  if (reducedMotion()) add(6000);
  draw();
  return { destroy: () => life.stop() };
}
