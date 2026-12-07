// 4.4 — Decoherence: the system's density matrix as the environment learns "which branch".
// Text: book/05-addim4-olcme.md §4.4. State of system + environment: α|0⟩|E₀⟩ + β|1⟩|E₁⟩ with k environment
// particles, each with overlap ⟨e₀|e₁⟩ = cos φ, so ⟨E₀|E₁⟩ = cosᵏ φ. Reduced matrix ρ = [[|α|², αβ·D], [αβ·D, |β|²]].
// Checks: the off-diagonal (and fringe visibility V = 2|ρ₀₁|) decays as cosᵏ φ while the diagonal |α|², |β|² never
// changes ("hansı nəticə?" stays open); local purity Tr ρ² → |α|⁴ + |β|⁴ (a classical mixture) while system +
// environment stays a pure state (Tr = 1): the whole process is unitary, i.e. deterministic.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const coherence = (k, phi) => Math.cos(phi) ** k;
export function rho(p, k, phi) { const o = Math.sqrt(p * (1 - p)) * coherence(k, phi); return [[p, o], [o, 1 - p]]; }
export const purity = (r) => r[0][0] ** 2 + r[1][1] ** 2 + 2 * r[0][1] ** 2;
export const visibility = (r) => 2 * Math.abs(r[0][1]);
export const fringe = (x, V) => (1 + V * Math.cos(2 * Math.PI * x)) / 2; // x in fringe periods
export function hitX(u, V, periods = 3) { // inverse CDF of fringe() on [0, periods)
  const F = (x) => x / periods + (V * Math.sin(2 * Math.PI * x)) / (2 * Math.PI * periods);
  let lo = 0, hi = periods;
  for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; F(m) < u ? (lo = m) : (hi = m); }
  return lo;
}

export default function mount(el, opts = {}) {
  let p = 0.5, phi = 0.25, k = 0, play = false, rnd = mulberry32(+opts.seed || 17), us = [], out = [0, 0];
  const newHits = () => { us = Array.from({ length: 500 }, () => rnd()); };
  const ui = frame(el, {
    title: "Dekogerensiya: interferensiya mühitə yayılır",
    tag: "Alət 4.4",
    question: "Dekogerensiya (4.4): cihaz ətraf mühitlə — hava molekulları, fotonlar — toqquşduqca mühit “hansı budaq?” barədə məlumat alır və interferensiya itir. Alət dekogerensiyanın nəyi izah etdiyini (niyə makroskopik superpozisiya görmürük) və nəyi izah etmədiyini (niyə konkret bir nəticə reallaşır) göstərir.",
    ask: [
      ["Dekogerensiya nəyi izah edir?", "Dekogerensiya nəzəriyyəsi (Zeh 1970; Zurek 1981, 2003) makroskopik superpozisiyaları niyə görmədiyimizi izah edir, lakin konkret bir nəticənin niyə reallaşdığını izah etmir.", "4.4"],
      ["Bütövlükdə nə qalır?", "Lakin bütövlükdə sistem və mühit hələ də superpozisiyadadır.", "4.4"],
      ["İnterpretasiyanı əvəz edirmi?", "Buna görə dekogerensiya interpretasiyanı əvəz etmir, lakin hər müasir interpretasiyanın mühüm tərkib hissəsidir.", "4.4"],
    ],
    view: {
      options: [
        [0, "Mühitsiz", "Mühitlə toqquşma yoxdur: zolaqlar aydındır, ρ matrisinin diaqonaldan kənar elementləri tam qiymətindədir."],
        [60, "Mühitlə", "Hava molekulları və fotonlarla toqquşmalar faza əlaqələrini mühitə yayır: zolaqlar itir, sistem lokal olaraq klassik qarışıq kimi görünür. Amma bütövlükdə sistem və mühit hələ də superpozisiyadadır."],
      ],
      value: 0, story: 9,
      onchange: (v) => { k = 0; sK.set(0); play = v > 0; draw(); if (play) life.kick(); },
    },
    legend: [
      ["l", "dalğa funksiyasının proqnozu və koherentlik |ρ₀₁|"],
      ["b", "ekrandakı ayrı-ayrı zərbələr; ρ-nun diaqonalı (ehtimallar)"],
    ],
    result: "Faza əlaqələri mühitə yayılır, interferensiya görünmür və cihaz lokal olaraq klassik ehtimal qarışığı kimi görünür (Tr ρ² azalır). Amma sistem + mühit bütövlükdə hələ də superpozisiyadadır (təmizlik 1): dekogerensiya Şrödinger tənliyinin nəticəsidir, yəni özü deterministikdir və “hansı nəticə?” sualına cavab vermir.",
  });
  const cvF = h("canvas", { style: "height:250px", role: "img", "aria-label": "Ekranda interferensiya zolaqları" });
  const cvM = h("canvas", { style: "height:250px", role: "img", "aria-label": "Sıxlıq matrisi" });
  ui.body.append(cvF, cvM);
  const sK = slider("Toqquşmalar k", { min: 0, max: 60, value: k }, (v) => { k = v; draw(); });
  const sP = slider("|α|²", { min: 0.05, max: 0.95, step: 0.05, value: p, format: (v) => fmt(v) }, (v) => { p = v; out = [0, 0]; draw(); });
  const sF = slider("Hər toqquşma φ", { min: 0.05, max: 0.8, step: 0.05, value: phi, format: (v) => fmt(v) }, (v) => { phi = v; draw(); });
  ui.controls.append(button("Ölç", () => { out[rnd() < p ? 0 : 1]++; draw(); }));
  ui.more.append(h("div", { class: "controls" }, sK.el, sP.el, sF.el,
    button("Yenidən", () => { k = 0; sK.set(0); out = [0, 0]; rnd = mulberry32((Math.random() * 1e9) | 0); newHits(); draw(); })));
  const R = { o: stat("|ρ₀₁| = görünmə V/2", "l", "interferensiyanın ölçüsü"), pl: stat("Tr ρ² (sistem)", "l", "1 = təmiz hal; azalır = qarışıq"), pg: stat("Sistem + mühit", "l", "bütövün təmizliyi: həmişə 1"), m: stat("Ölçmə: 0 / 1", "b") };
  ui.readout.append(R.o.el, R.pg.el, R.m.el);
  ui.more.append(h("div", { class: "readout" }, R.pl.el));

  function drawFringes(t, r) {
    const { g, w, h: H } = fit(cvF), L = 8, Rr = w - 8, T = 16, B = H * 0.55, V = visibility(r), per = 3;
    const X = (x) => L + (x / per) * (Rr - L);
    g.clearRect(0, 0, w, H);
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("ekran: intensivlik və zərbələr", L, 11);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, B); g.lineTo(Rr, B); g.stroke();
    g.strokeStyle = t.laplas; g.lineWidth = 1.6; g.beginPath();
    for (let i = 0; i <= 300; i++) { const x = (i / 300) * per, y = B - fringe(x, V) * (B - T); i ? g.lineTo(X(x), y) : g.moveTo(X(x), y); }
    g.stroke();
    g.fillStyle = t.born;
    us.forEach((u, i) => { const x = hitX(u, V, per); g.beginPath(); g.arc(X(x), B + 10 + ((i * 37) % 97) / 97 * (H - B - 18), 1.6, 0, 7); g.fill(); });
  }

  function drawMatrix(t, r) {
    const { g, w, h: H } = fit(cvM), s = Math.min(w * 0.6, H * 0.62) / 2, ox = (w - 2 * s) / 2, oy = 22;
    g.clearRect(0, 0, w, H);
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "center"; g.fillText("ρ (yalnız sistem)", w / 2, 12);
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const v = Math.abs(r[i][j]), x = ox + j * s, y = oy + i * s, d = i === j, a = Math.sqrt(Math.min(1, v / 0.5)) * (s - 10);
      g.strokeStyle = t.rule; g.lineWidth = 1; g.strokeRect(x, y, s, s);
      g.fillStyle = d ? t.bornSoft : t.laplasSoft; g.fillRect(x + (s - a) / 2, y + (s - a) / 2, a, a);
      g.fillStyle = d ? t.born : t.laplas; g.font = `500 ${Math.max(11, s / 5)}px ${t.mono}`; g.fillText(fmt(r[i][j]), x + s / 2, y + s / 2 + 5);
    }
    const cy = oy + 2 * s + 18, L = ox, Rr = ox + 2 * s, Bt = H - 6, Tp = cy + 4;
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "start"; g.fillText("|ρ₀₁|(k)", L, cy);
    g.strokeStyle = t.laplas; g.lineWidth = 1.2; g.beginPath();
    for (let q = 0; q <= 60; q++) { const x = L + (q / 60) * (Rr - L), y = Bt - (Math.abs(rho(p, q, phi)[0][1]) / 0.5) * (Bt - Tp); q ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    g.fillStyle = t.laplas; g.beginPath(); g.arc(L + (k / 60) * (Rr - L), Bt - (Math.abs(r[0][1]) / 0.5) * (Bt - Tp), 3.5, 0, 7); g.fill();
  }

  function draw() {
    const t = theme(el), r = rho(p, k, phi);
    drawFringes(t, r); drawMatrix(t, r);
    R.o.set(fmt(Math.abs(r[0][1]), 3)); R.pl.set(fmt(purity(r), 3)); R.pg.set("təmiz, Tr = 1"); R.m.set(`${fmtInt(out[0])} / ${fmtInt(out[1])}`);
  }
  let acc = 0;
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    acc += dt * 6; if (acc < 1) return false;
    k = Math.min(60, k + Math.floor(acc)); acc %= 1; sK.set(k);
    if (k >= 60) { play = false; draw(); return "stop"; }
  });
  newHits();
  draw();
  return { destroy: () => life.stop() };
}
