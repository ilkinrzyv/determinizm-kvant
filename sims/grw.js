// 6.4 — GRW: one particle vs ~10²³. Text: book/07-addim6-interpretasiyalar.md §6.4 (original GRW numbers).
// Each particle localises on average once per 10¹⁶ s (hundreds of millions of years) to ~10⁻⁷ m; in a body of N
// entangled particles the first hit collapses the whole superposition, so the mean waiting time is 10¹⁶ s / N.
// Checks: N = 1 → 10¹⁶ s ≈ 3·10⁸ years; N = 10²³ → 10⁻⁷ s; sampled waiting times average to 10¹⁶/N.
import { mulberry32, fmt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const TAU1 = 1e16; // s
export const tau = (n) => TAU1 / n;
export const wait = (rnd, n) => -tau(n) * Math.log(1 - rnd());
export const YEAR = 365.25 * 24 * 3600;
const sup = (k) => String(k).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]);
export function human(s) {
  if (s >= YEAR * 100) { const y = s / YEAR, e = Math.floor(Math.log10(y)); return `≈ ${fmt(y / 10 ** e, 1)}·10${sup(e)} il`; }
  if (s >= YEAR) return `≈ ${fmt(s / YEAR, 0)} il`;
  if (s >= 86400) return `≈ ${fmt(s / 86400, 0)} gün`;
  if (s >= 1) return `≈ ${fmt(s, s < 10 ? 1 : 0)} s`;
  const e = Math.floor(Math.log10(s)); return `≈ ${fmt(s / 10 ** e, 1)}·10${sup(e)} s`;
}

export default function mount(el, opts = {}) {
  let e = 0, rnd = mulberry32(+opts.seed || 23), samples = [], side = null;
  const ui = frame(el, {
    title: "GRW: bir hissəcik və 10²³ hissəcik",
    tag: "Alət 6.4",
    question: "GRW nəzəriyyəsi (6.4) Şrödinger tənliyinə real, təsadüfi kollaps əlavə edir: hər hissəcik orta hesabla 10¹⁶ saniyədə (yüz milyonlarla ildə) bir dəfə öz-özünə lokallaşır. N hissəcikli cisimdə birinin kollapsı bütün superpozisiyanı aradan qaldırır, ona görə gözləmə müddəti 10¹⁶ s / N-dir.",
    ask: [
      ["GRW nə əlavə edir?", "Ona kiçik, təsadüfi, qeyri-xətti kollaps mexanizmi əlavə olunur; kollaps heç bir müşahidəçidən asılı olmayan real fiziki prosesdir.", "6.4"],
      ["Determinizm üçün nə deməkdir?", "Bu, ontoloji indeterminizmin ən aydın və ən ardıcıl versiyasıdır: təsadüf təbiət qanununun özünə yazılıb.", "6.4"],
      ["Yoxlanıla bilərmi?", "standart kvant mexanikasından fərqli proqnozlar verdiyi üçün eksperimentlə yoxlanıla bilər.", "6.4"],
    ],
    view: {
      options: [
        [0, "Bir hissəcik", "Tək hissəcik orta hesabla təxminən 10¹⁶ saniyədə, yəni yüz milyonlarla ildə bir dəfə kollaps olur: superpozisiya praktik olaraq heç vaxt pozulmur."],
        [23, "10²³ hissəcik", "Makroskopik cihazda kollaps təxminən 10⁻⁷ saniyədə baş verir: superpozisiya yaranan kimi təsadüfən bir tərəfə kollaps olur."],
      ],
      value: 0, story: 7,
      onchange: (v) => { e = v; sN.set(v); samples = []; side = null; once(); },
    },
    legend: [
      ["l", "orta gözləmə müddəti 10¹⁶ s / N; göstəricinin dalğa funksiyası"],
      ["b", "ayrı-ayrı təsadüfi kollaps anları"],
    ],
    result: "Tək atom üçün kollaps praktik olaraq heç vaxt baş vermir (təxminən 3·10⁸ ildə bir), ona görə mikroskopik superpozisiyalar qalır. ~10²³ hissəcikli cihaz üçün isə kollaps təxminən 10⁻⁷ saniyədə baş verir: makroskopik superpozisiya dərhal aradan qalxır. GRW həqiqi indeterministik nəzəriyyədir və fərqli proqnozlar verdiyi üçün eksperimentlə yoxlana bilər (6.9).",
  });
  const cvL = h("canvas", { style: "height:260px", role: "img", "aria-label": "Kollaps müddəti hissəcik sayından asılı (loqarifmik)" });
  const cvS = h("canvas", { style: "height:260px", role: "img", "aria-label": "Superpozisiya və kollaps" });
  ui.body.append(cvL, cvS);
  const sN = slider("Hissəcik sayı N", { min: 0, max: 24, value: e, format: (v) => (v ? "10" + sup(v) : "1") }, (v) => { e = v; samples = []; side = null; draw(); });
  const once = () => { const w = wait(rnd, 10 ** e); samples.push(w); if (samples.length > 30) samples.shift(); side = rnd() < 0.5 ? -1 : 1; draw(); };
  ui.controls.append(button("Kollaps gözlə", once));
  ui.more.append(h("div", { class: "controls" }, sN.el));
  const R = { n: stat("N"), t: stat("Orta müddət", "l", "10¹⁶ s / N"), s: stat("Sonuncu kollaps", "b", "təsadüfi") };
  ui.readout.append(R.n.el, R.t.el, R.s.el);

  function drawLog(t) {
    const { g, w, h: H } = fit(cvL), L = 38, Rr = w - 8, T = 12, B = H - 26, ymin = -9, ymax = 17;
    const X = (k) => L + (k / 24) * (Rr - L), Y = (lg) => B - ((lg - ymin) / (ymax - ymin)) * (B - T);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3;
    for (const lg of [16, 8, 0, -7]) { g.fillText("10" + sup(lg), 4, Y(lg) + 4); g.strokeStyle = t.rule; g.setLineDash([2, 4]); g.beginPath(); g.moveTo(L, Y(lg)); g.lineTo(Rr, Y(lg)); g.stroke(); g.setLineDash([]); }
    for (const k of [0, 6, 12, 18, 24]) { const s = "10" + sup(k), tw = g.measureText(s).width; g.fillText(s, Math.min(X(k) - tw / 2, w - tw - 1), B + 15); }
    g.fillText("s", 26, T + 4); g.fillText("N →", Rr - 24, B - 6);
    g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(0), Y(16)); g.lineTo(X(24), Y(-8)); g.stroke();
    g.fillStyle = t.born;
    for (const s of samples) { g.beginPath(); g.arc(X(e) + (Math.log10(s) % 1) * 3, Y(Math.max(ymin, Math.log10(s))), 2.6, 0, 7); g.fill(); }
    g.strokeStyle = t.ink; g.beginPath(); g.arc(X(e), Y(16 - e), 5, 0, 7); g.stroke();
    g.fillStyle = t.ink2; g.fillText("tək atom", X(0) + 6, Y(16) - 6); g.fillText("cihaz ~10²³", X(23) - 70, Y(-7) - 8);
  }
  function drawSup(t) {
    const { g, w, h: H } = fit(cvS), base = H * 0.7, amp = H * 0.5, c1 = w * 0.3, c2 = w * 0.7, sg = w * 0.06;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.beginPath(); g.moveTo(8, base); g.lineTo(w - 8, base); g.stroke();
    const bump = (c, a) => { g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath(); for (let x = 8; x <= w - 8; x += 2) { const y = base - a * amp * Math.exp(-((x - c) ** 2) / (2 * sg * sg)); x === 8 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); };
    if (side == null) { bump(c1, 0.5); bump(c2, 0.5); }
    else { bump(side < 0 ? c1 : c2, 1); g.fillStyle = t.born; g.beginPath(); g.arc(side < 0 ? c1 : c2, base + 14, 5, 0, 7); g.fill(); }
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "center";
    g.fillText(side == null ? "superpozisiya: iki yer" : "kollaps: bir yer", w / 2, 14);
    g.fillText("göstərici “burada”", c1, H - 6); g.fillText("göstərici “orada”", c2, H - 6); g.textAlign = "start";
  }
  function draw() {
    const t = theme(el); drawLog(t); drawSup(t);
    R.n.set(e ? "10" + sup(e) : "1"); R.t.set(human(tau(10 ** e))); R.s.set(samples.length ? human(samples.at(-1)) : "—");
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
