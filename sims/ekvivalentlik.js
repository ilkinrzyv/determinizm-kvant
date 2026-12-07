// 6.9 — Empirical equivalence: one double-slit histogram, three explanations. Text: book/07-addim6-interpretasiyalar.md
// §6.9 and the ontology lines of §6.1–6.3. The screen distribution is |ψ(y,T)|² of the two-slit model in bom.js.
// Copenhagen: each hit is drawn at random from |ψ|²; Bohm: each hit is the end of a deterministic trajectory from an
// unknown (|ψ₀|²-distributed) start; Everett: every outcome happens, "my" hit is the branch I find myself in (Born
// weights). Checks: the Copenhagen sampler and Bohm's trajectory endpoints give the same ⟨|y|⟩ as |ψ(y,T)|².
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, stat } from "./lib/ui.js";
import { PAR, field, startY, trajectory } from "./bom.js";

export const Y0 = -8, Y1 = 8, NG = 800;
export const GRID = Array.from({ length: NG }, (_, i) => Y0 + ((i + 0.5) * (Y1 - Y0)) / NG);
export const RHO = GRID.map((y) => field(y, PAR.T).rho);
const CDF = (() => { let a = 0; const c = RHO.map((r) => (a += r)); return c.map((v) => v / a); })();
export function bornHit(rnd) { const u = rnd(); let lo = 0, hi = NG - 1; while (lo < hi) { const m = (lo + hi) >> 1; CDF[m] < u ? (lo = m + 1) : (hi = m); } return GRID[lo] + (rnd() - 0.5) * ((Y1 - Y0) / NG); }
export const bohmHit = (rnd, steps = 300) => trajectory(startY(rnd), steps);

export const VIEWS = {
  kop: ["Kopenhagen", "Ölçmə nəticələri fundamental olaraq təsadüfidir: hər elektronun düşdüyü yer heç nə ilə əvvəlcədən müəyyən olunmur."],
  bom: ["De Broyl–Bom", "Hissəciklərin həmişə dəqiq mövqeyi var; dalğa funksiyası onları “istiqamətləndirir”. Hər elektronun düşəcəyi yer onun bilinməyən başlanğıc mövqeyi ilə tam müəyyən olunur."],
  eve: ["Everett", "Ölçmə zamanı dünya dekogerensiya vasitəsilə praktik olaraq müstəqil budaqlara ayrılır və hər budaqda müşahidəçi bir nəticə görür."],
};
const BINS = 48;

export default function mount(el, opts = {}) {
  let view = "kop", rnd = mulberry32(+opts.seed || 33), hits = { kop: [], bom: [], eve: [] }, trails = [], play = !reducedMotion(), acc = 0;
  const ui = frame(el, {
    title: "Empirik ekvivalentlik: eyni histoqram, üç izah",
    tag: "Alət 6.9",
    question: "Empirik ekvivalentlik (6.9): adi laboratoriya şəraitində Kopenhagen, Bom və Everett eyni proqnozları verir, halbuki biri indeterministik, digəri deterministikdir. Alət iki yarıq təcrübəsini üç interpretasiyanın öz mexanizmi ilə “oynadır” və histoqramları müqayisə edir.",
    ask: [
      ["Fizika bu sualı həll edə bilərmi?", "Adi laboratoriya şəraitində Kopenhagen, Bom və Everett interpretasiyaları eyni proqnozları verir.", "6.9"],
      ["Bu nəyin nümunəsidir?", "biri deterministik, digəri indeterministik olan empirik ekvivalent nəzəriyyələr mövcuddur.", "6.9"],
      ["Sual tam qapalıdırmı?", "Obyektiv kollaps nəzəriyyələri fərqli proqnozlar verir.", "6.9"],
      ["Seçim nəyə söykənir?", "Hazırda seçim əsasən empirik olmayan meyarlara söykənir: sadəlik, ontoloji qənaət, lokallıq, nisbilik nəzəriyyəsi ilə uyğunluq və ölçmə probleminin ardıcıl həlli.", "6.9"],
    ],
    view: {
      options: Object.entries(VIEWS).map(([k, v]) => [k, v[0], v[1] + " Ekrandakı histoqram isə hər üç izahda eynidir."]),
      value: "kop", story: 9,
      onchange: (v) => { view = v; trails = []; if (!play && !hits[v].length) for (let i = 0; i < 400; i++) one(false); draw(); life.kick(); },
      onplay: (on) => { play = on; if (on) life.kick(); },
    },
    legend: [
      ["l", "|ψ(y,T)|²: üç interpretasiyanın ortaq proqnozu; Bom trayektoriyaları"],
      ["B", "ekrana düşən elektronların histoqramı"],
      ["b", "ayrı-ayrı zərbələr"],
    ],
    result: "Üç mexanizm — təsadüfi seçim, bilinməyən başlanğıcdan deterministik trayektoriya, budaqlanma — eyni histoqramı verir. Ona görə bu təcrübələr determinizm sualını həll edə bilmir və seçim əsasən empirik olmayan meyarlara söykənir: sadəlik, lokallıq, ölçmə probleminin ardıcıl həlli. Yalnız fərqli proqnoz verən nəzəriyyələr, məsələn, GRW tipli kollaps eksperimentlə ayrıla bilər.",
  });
  const cvP = h("canvas", { style: "height:260px", role: "img", "aria-label": "Mexanizm" });
  const cvH = h("canvas", { style: "height:260px", role: "img", "aria-label": "Ekranda histoqram" });
  ui.body.append(cvP, cvH);
  ui.controls.append(button("+200", () => { for (let i = 0; i < 200; i++) one(false); draw(); }));
  ui.more.append(h("div", { class: "controls" }, button("Sıfırla", () => { hits = { kop: [], bom: [], eve: [] }; trails = []; draw(); life.kick(); })));
  const R = { n: stat("Bu izahda zərbə"), d: stat("|ψ|²-dən fərq", "b", "0 = proqnozla tam eyni"), m: stat("⟨|y|⟩: ölçmə / proqnoz", "l", "mərkəzdən orta məsafə") };
  ui.readout.append(R.d.el, R.m.el);
  ui.more.append(h("div", { class: "readout" }, R.n.el));
  const meanAbs = RHO.reduce((s, r, i) => s + r * Math.abs(GRID[i]), 0) / RHO.reduce((s, r) => s + r, 0);

  function one(keepTrail) {
    let y;
    if (view === "bom") { const tr = bohmHit(rnd, 160); y = tr.at(-1); if (keepTrail) { trails.push(tr); if (trails.length > 14) trails.shift(); } }
    else y = bornHit(rnd);
    hits[view].push(y); if (keepTrail && view !== "bom") { trails.push(y); if (trails.length > 14) trails.shift(); }
  }
  function hist(arr) { const c = new Array(BINS).fill(0); for (const y of arr) { const b = Math.floor(((y - Y0) / (Y1 - Y0)) * BINS); if (b >= 0 && b < BINS) c[b]++; } return c; }
  function distance(arr) { // half the L1 distance between the histogram and |ψ|² (0 = identical)
    if (!arr.length) return NaN;
    const c = hist(arr), p = new Array(BINS).fill(0), tot = RHO.reduce((s, r) => s + r, 0);
    RHO.forEach((r, i) => { p[Math.floor((i * BINS) / NG)] += r / tot; });
    return c.reduce((s, v, b) => s + Math.abs(v / arr.length - p[b]), 0) / 2;
  }
  function drawMech(t) {
    const { g, w, h: H } = fit(cvP), X = (x) => 16 + x * (w - 32), Y = (y) => H / 2 - (y / (Y1 - Y0)) * (H - 20);
    g.clearRect(0, 0, w, H);
    g.fillStyle = t.ink2; g.fillRect(X(0) - 2, 8, 4, Y(PAR.c + 0.3) - 8); g.fillRect(X(0) - 2, Y(PAR.c - 0.3), 4, Y(-PAR.c + 0.3) - Y(PAR.c - 0.3)); g.fillRect(X(0) - 2, Y(-PAR.c - 0.3), 4, H - 8 - Y(-PAR.c - 0.3));
    g.strokeStyle = t.ink2; g.beginPath(); g.moveTo(X(1), 8); g.lineTo(X(1), H - 8); g.stroke();
    if (view === "eve") { // every outcome happens: the whole |ψ|² is a fan of branches
      g.strokeStyle = t.laplas; g.lineWidth = 1; g.globalAlpha = 0.25;
      for (let i = 0; i < NG; i += 12) { g.beginPath(); g.moveTo(X(0), Y(GRID[i] > 0 ? PAR.c : -PAR.c)); g.lineTo(X(1), Y(GRID[i])); g.stroke(); }
      g.globalAlpha = 1;
    }
    for (const tr of trails) {
      if (Array.isArray(tr)) { g.strokeStyle = t.laplas; g.lineWidth = 1; g.beginPath(); tr.forEach((y, k) => { const x = X(k / (tr.length - 1)); k ? g.lineTo(x, Y(y)) : g.moveTo(x, Y(y)); }); g.stroke(); }
      g.fillStyle = t.born; g.beginPath(); g.arc(X(1), Y(Array.isArray(tr) ? tr.at(-1) : tr), 3, 0, 7); g.fill();
    }
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("iki yarıq", Math.max(1, X(0) - 18), H - 3); g.fillText("ekran", X(1) - 30, H - 3);
  }
  function drawHist(t) {
    const { g, w, h: H } = fit(cvH), L = 8, Rr = w - 8, B = H - 16, T = 12, arr = hits[view], c = hist(arr), n = arr.length || 1;
    const tot = RHO.reduce((s, r) => s + r, 0), dens = RHO.map((r) => (r / tot) * (NG / BINS)), mx = Math.max(...dens) * 1.15;
    const X = (y) => L + ((y - Y0) / (Y1 - Y0)) * (Rr - L), Yv = (v) => B - (v / mx) * (B - T);
    g.clearRect(0, 0, w, H);
    g.fillStyle = t.bornSoft; g.strokeStyle = t.born;
    c.forEach((v, b) => { const x0 = X(Y0 + (b * (Y1 - Y0)) / BINS), x1 = X(Y0 + ((b + 1) * (Y1 - Y0)) / BINS); g.fillRect(x0, Yv(v / n), x1 - x0 - 1, B - Yv(v / n)); });
    g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath(); GRID.forEach((y, i) => (i ? g.lineTo(X(y), Yv(dens[i])) : g.moveTo(X(y), Yv(dens[i])))); g.stroke();
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.laplas; g.fillText("— |ψ(y,T)|²", L, 10);
  }
  function draw() {
    const t = theme(el), arr = hits[view];
    drawMech(t); drawHist(t);
    R.n.set(fmtInt(arr.length)); R.d.set(arr.length ? fmt(distance(arr), 3) : "—");
    R.m.set(arr.length ? `${fmt(arr.reduce((s, y) => s + Math.abs(y), 0) / arr.length)} / ${fmt(meanAbs)}` : `— / ${fmt(meanAbs)}`);
  }
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    acc += dt * (view === "bom" ? 18 : 40); if (acc < 1) return false;
    while (acc >= 1) { acc--; one(true); }
    if (hits[view].length > 4000) { draw(); return "stop"; }
  });
  if (!play) for (const v of ["kop", "eve"]) for (let i = 0; i < 1500; i++) hits[v].push(bornHit(rnd));
  draw();
  return { destroy: () => life.stop() };
}
