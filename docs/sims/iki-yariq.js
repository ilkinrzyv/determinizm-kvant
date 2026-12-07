// 3.8 — Single-electron interference, side by side with bullets and water waves.
// Far field (Fraunhofer): screen coordinate u = x/λL with d, a in µm; for λ = 50 pm, L = 1 m, x = 50·u µm.
// Electrons and waves: I(u) = sinc²(π a u) · (1 + V cos 2π d u) / 2, fringes every λL/d (u = 1/d).
// A which-path detector with distinguishability D (0…1) leaves V = √(1 − D²) (D² + V² = 1 for a pure detector
// state). Its reading, left or right, has probability ½ at every point, so each half of the dots shows the same
// fringes. Bullets: P₁₂ = P₁ + P₂, a hump behind each slit, no fringes. Waves: the same I(u) as electrons, but
// arriving continuously, without dots. The electron is drawn only where it is detected: the experiment does not
// measure a path (Bohm trajectories: bom.js, 6.2).
// Checks: dark fringe at u = 1/(2d) for D = 0; V = 1 → 0 as D = 0 → 1; the contrast measured from the dots
// (method of moments) matches √(1 − D²); spacing λL/d = 12,5 µm at d = 4 µm.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

const sinc2 = (x) => (x === 0 ? 1 : (Math.sin(x) / x) ** 2);
export const visibility = (D) => Math.sqrt(Math.max(0, 1 - D * D));
export const fringeUm = (d) => 50 / d; // λL/d in µm for λ = 50 pm, L = 1 m, d in µm
export function intensity(u, { d, a, D = 0 }) {
  return (sinc2(Math.PI * a * u) * (1 + visibility(D) * Math.cos(2 * Math.PI * d * u))) / 2;
}
// Bullets go straight through one slit: humps at ±c (gun → slit → screen), width set by the slit width
export const bulletGeom = ({ d, a }) => ({ c: d / 16, s: 0.04 + 0.06 * a });
export function bullets(u, p, side) {
  const { c, s } = bulletGeom(p), gs = (x) => Math.exp(-(x * x) / (2 * s * s)) / 2;
  return side === 0 ? gs(u + c) : side === 1 ? gs(u - c) : gs(u + c) + gs(u - c);
}
const gauss = (rnd) => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(2 * Math.PI * rnd());
// One hit → [u, side]; side = the slit (bullets) or the detector's reading (electrons): 0 left, 1 right
export function sample(rnd, p, mode = "e") {
  if (mode === "g") {
    const side = rnd() < 0.5 ? 0 : 1, { c, s } = bulletGeom(p);
    for (;;) { const u = (side ? c : -c) + s * gauss(rnd); if (Math.abs(u) <= 1) return [u, side]; }
  }
  for (;;) { const u = rnd() * 2 - 1; if (rnd() < intensity(u, p)) return [u, rnd() < 0.5 ? 0 : 1]; }
}
// Fringe contrast from the dots alone: E[cos 2πdu] = (A1 + V·A2) / (A0 + V·A1), envelope known, solved for V
export function measureV(us, n, { d, a }) {
  let A0 = 0, A1 = 0, A2 = 0, m = 0;
  for (let i = 0; i < 2000; i++) {
    const u = -1 + (i + 0.5) / 1000, e = sinc2(Math.PI * a * u), c = Math.cos(2 * Math.PI * d * u);
    A0 += e; A1 += e * c; A2 += e * c * c;
  }
  for (let i = 0; i < n; i++) m += Math.cos(2 * Math.PI * d * us[i]);
  m /= n;
  return Math.max(0, Math.min(1, (A1 - m * A0) / (m * A1 - A2)));
}

const STAGES = [[10, "10"], [100, "100"], [1000, "1 000"], [10000, "10 000"]];
const CAP = 20000;
const glow = (n) => Math.min(1, 0.06 + Math.log10(1 + n) / 4.2); // waves: brightness after n units of energy

export default function mount(el, opts = {}) {
  const p = { d: +opts.d || 4, a: +opts.a || 0.8, D: 0 };
  let mode = "e";
  const hit = { u: new Float32Array(CAP), v: new Float32Array(CAP), side: new Uint8Array(CAP), n: 0 };
  const S = { play: !reducedMotion(), rnd: mulberry32(+opts.seed || 1989), acc: 0, since: 9, paths: [], run: 0 };
  const ui = frame(el, {
    title: "Tək elektron interferensiyası",
    tag: "Alət 3.8",
    question: "İki yarıq təcrübəsi tək elektronla (3.8): elektronlar bir-bir göndərilir və hər biri ekranda bir nöqtə qoyur. Tək elektronun harada düşəcəyini heç nə demir, amma minlərlə nöqtə dalğa funksiyasının proqnozunu — interferensiya zolaqlarını — dəqiq təkrarlayır. Güllə və dalğa ilə müqayisə elektronun nə klassik hissəcik, nə də klassik dalğa olduğunu göstərir.",
    ask: [
      ["Təsadüf harada, qanun harada?", "Bu təcrübə kvant indeterminizminin klassik nümunəsidir: fərdi hadisə səviyyəsində təsadüf, kollektiv səviyyədə dəqiq statistik qanunauyğunluq.", "3.8"],
      ["Tək elektron nə edir?", "Hər elektron ekranda təsadüfi görünən bir nöqtəyə düşür; minlərlə elektrondan sonra isə interferensiya zolaqları yaranır.", "3.8"],
      ["Bu, interpretasiyadan asılıdırmı?", "Lakin bu təcrübə də interpretasiyaya açıqdır: Bom nəzəriyyəsində hər elektronun düşəcəyi yer onun bilinməyən başlanğıc mövqeyi ilə tam müəyyən olunur.", "3.8"],
    ],
    view: {
      options: [
        ["g", "Güllələr", "Klassik hissəciklər: hər güllə bir yarıqdan keçir və hər yarığın arxasında bir təpə yaranır, zolaq yoxdur."],
        ["w", "Dalğalar", "Dalğa hər iki yarıqdan keçir və ekranda hamar, kəsilməz interferensiya zolaqları yaradır."],
        ["e", "Elektronlar", "Elektronlar bir-bir gəlir: hər biri ekranda təsadüfi bir nöqtəyə düşür, minlərlə nöqtə isə interferensiya zolaqlarını yaradır."],
        ["eD", "Yol ölçülür", "Yarıqlardakı detektor hər elektronun hansı yarıqdan keçdiyini qeyd edir: yol məlumatı tam olanda zolaqlar yox olur."],
      ],
      value: "e", story: 10,
      onchange: (v) => { mode = v === "eD" ? "e" : v; p.D = v === "eD" ? 1 : 0; dSl.set(p.D * 100); dSl.el.style.display = mode === "e" ? "" : "none"; refill(); life.kick(); },
      onplay: (on) => { S.play = on; if (on) life.kick(); },
    },
    legend: [
      ["l", "ψ: yarıqlardan yayılan dalğa cəbhələri və ekran üçün proqnoz |ψ|²"],
      ["b", "elektronun (güllənin) ekrana düşdüyü yer; histoqramda hər zolaqdakı say"],
      ["br", "detektor \"sağ yarıq\" qeyd edəndə; dolu nöqtə və tünd sütun: \"sol yarıq\". Detektor yarıqlardakı çərçivələrdir"],
      ["i", "güllələrin yolu və P₁ + P₂ (yalnız «Güllələr» rejimində)"],
    ],
    result: "Fərdi hadisə səviyyəsində təsadüf, kollektiv səviyyədə dəqiq statistik qanunauyğunluq: hər elektron təsadüfi yerə düşür, paylanma isə dalğa funksiyası ilə tam müəyyəndir. Yol məlumatı D artdıqca kontrast V = √(1 − D²) qaydası ilə azalır; 4.4-dəki dekoherensiyada bu məlumatı ətraf mühit alır. Təcrübə interpretasiyaya açıqdır: Bom nəzəriyyəsində hər elektronun yeri onun bilinməyən başlanğıc mövqeyi ilə müəyyəndir (6.2).",
  });
  ui.body.style.display = "block";
  const cv = h("canvas", { style: "height:400px", role: "img", "aria-label": "İki yarıq: mənbə, arakəsmə, ekran və ekrandakı nöqtələrin histoqramı" });
  const shots = STAGES.map(([n, lab]) => {
    const c = h("canvas", { style: "height:44px;border:1px solid var(--rule);border-radius:4px;background:var(--paper)" });
    const cap = h("span", { class: "mono" });
    const go = () => { if (hit.n < n) add(n - hit.n); };
    const box = h("div", { role: "button", tabindex: 0, style: "cursor:pointer;min-width:0;display:grid;gap:.25rem", onclick: go,
      onkeydown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } } }, c, cap);
    return { n, lab, c, cap, box, key: "" };
  });
  ui.body.append(cv, h("div", { style: "display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr));gap:.6rem;margin-top:.9rem" },
    h("span", { class: "mono", style: "grid-column:1/-1" }, "Kadrlar: eyni ekran həmin anlarda"), shots.map((s) => s.box)));

  const sd = slider("Yarıqlar arası d", { min: 2, max: 8, step: 0.5, value: p.d, unit: " µm", format: (v) => fmt(v, 1) }, (v) => {
    p.d = v; if (p.a > v / 2) { p.a = v / 2; sa.set(p.a); } refill(); });
  const sa = slider("Yarıq eni a", { min: 0.3, max: 2, step: 0.1, value: p.a, unit: " µm", format: (v) => fmt(v, 1) }, (v) => {
    p.a = Math.min(v, p.d / 2); if (p.a !== v) sa.set(p.a); refill(); });
  const dSl = slider("Detektor D", { min: 0, max: 100, step: 5, value: 0, unit: "%" }, (v) => { p.D = v / 100; refill(); });
  ui.controls.append(button("+1", () => add(1)), button("+100", () => add(100)));
  ui.more.append(h("div", { class: "controls" }, sd.el, sa.el, dSl.el, button("Sıfırla", () => reset())));
  const R = { n: stat("Ekrana düşən", "b"), s: stat("Zolaq arası λL/d", "l", "λ = 50 pm, L = 1 m üçün"),
    vp: stat("Kontrast: proqnoz", "l", "V = √(1 − D²)"), vm: stat("Kontrast: ölçülən", "b", "yalnız nöqtələrdən") };
  ui.readout.append(R.n.el, R.vp.el, R.vm.el);
  ui.more.append(h("div", { class: "readout" }, R.s.el));

  function push(k) {
    k = Math.min(k, CAP - hit.n);
    for (let i = 0; i < k; i++) {
      const [u, side] = sample(S.rnd, p, mode);
      hit.u[hit.n] = u; hit.v[hit.n] = S.rnd(); hit.side[hit.n] = side; hit.n++;
      if (mode === "g") S.paths.push([u, side, S.rnd() - 0.5]);
    }
    if (S.paths.length > 12) S.paths.splice(0, S.paths.length - 12);
    if (k) S.since = 0;
    return k;
  }
  function add(k) { push(k); draw(); life.kick(); }
  function reset() { hit.n = 0; S.paths = []; S.run++; draw(); }
  // a new setting starts a new run; when paused, refill to the same count so the change shows at once
  function refill() { const n0 = hit.n; hit.n = 0; S.paths = []; S.run++; if (!S.play) push(Math.min(n0, 5000)); S.since = 9; draw(); }

  function geom(w, Hc) {
    const pad = 8, yS = 16, yB = Hc * 0.25, yScr = Hc * 0.5, bandH = Hc * 0.12, yHt = yScr + bandH + 20, yH = Hc - 4;
    const X = (u) => pad + ((u + 1) / 2) * (w - 2 * pad), mag = (yScr - yS) / (yB - yS);
    const half = (bulletGeom(p).c * (w - 2 * pad)) / 2 / mag; // slits drawn where straight lines land on ±c
    return { pad, yS, yB, yScr, bandH, yHt, yH, X, mid: w / 2, half, sw: Math.max(3, (2 * half * p.a) / p.d) };
  }

  function draw() {
    const { g, w, h: Hc } = fit(cv), t = theme(el), G = geom(w, Hc), n = hit.n, wave = mode === "w", gun = mode === "g";
    const mark = gun || (mode === "e" && p.D > 0), slits = [G.mid - G.half, G.mid + G.half];
    g.clearRect(0, 0, w, Hc);
    g.font = `500 12px ${t.mono}`; g.lineWidth = 1;
    if (!gun) { // ψ: from the source to the barrier, then from each slit to the screen
      g.strokeStyle = t.laplas; g.globalAlpha = 0.5;
      for (let r = 10; r < G.yB - G.yS - 3; r += 11) { g.beginPath(); g.arc(G.mid, G.yS, r, 0.44, Math.PI - 0.44); g.stroke(); }
      g.globalAlpha = 0.38;
      for (const sx of slits) for (let r = 6; r < G.yScr - G.yB - 3; r += 11) { g.beginPath(); g.arc(sx, G.yB, r, 0.2, Math.PI - 0.2); g.stroke(); }
    } else S.paths.forEach(([u, side, j], i) => { // classical bullets: one straight path through one slit
      g.strokeStyle = t.ink; g.globalAlpha = 0.1 + (0.5 * (i + 1)) / S.paths.length; g.beginPath();
      g.moveTo(G.mid, G.yS); g.lineTo(slits[side] + j * G.sw * 0.8, G.yB); g.lineTo(G.X(u), G.yScr); g.stroke();
    });
    g.globalAlpha = 1; g.fillStyle = t.ink3; // barrier with two slits (a/d to scale)
    let x0 = G.pad;
    for (const sx of slits) { g.fillRect(x0, G.yB - 2, sx - G.sw / 2 - x0, 4); x0 = sx + G.sw / 2; }
    g.fillRect(x0, G.yB - 2, w - G.pad - x0, 4);
    if (mode === "e") { // which-path detector: a frame on each slit; the slit it records for the last electron lights up
      const on = p.D > 0, last = n ? hit.side[n - 1] : -1, flash = on && S.since < 0.5 ? 1 - S.since / 0.5 : 0;
      slits.forEach((sx, s) => {
        const x = sx - G.sw / 2 - 6, y = G.yB - 11, fw = G.sw + 12;
        if (on) { g.fillStyle = t.bornSoft; g.globalAlpha = p.D; g.fillRect(x, y, fw, 22); }
        if (s === last && flash) { g.fillStyle = t.born; g.globalAlpha = 0.85 * flash; g.fillRect(x, y, fw, 22); }
        g.globalAlpha = 1; g.strokeStyle = on ? t.born : t.ink2; g.lineWidth = 1.5;
        g.setLineDash(on ? [] : [3, 2]); g.strokeRect(x + 0.5, y + 0.5, fw, 22); g.setLineDash([]);
      });
      g.lineWidth = 1; g.fillStyle = on ? t.born : t.ink2;
      g.fillText(on ? `DETEKTOR · D = ${Math.round(p.D * 100)}%` : "DETEKTOR SÖNÜLÜ", slits[1] + G.sw / 2 + 12, G.yB - 14);
    }
    g.fillStyle = t.ink; g.beginPath(); g.arc(G.mid, G.yS, 4, 0, 7); g.fill();
    if (!wave && S.since < 0.4) { g.fillStyle = t.born; g.globalAlpha = 1 - S.since / 0.4; g.beginPath(); g.arc(G.mid, G.yS, 4 + 12 * S.since, 0, 7); g.fill(); g.globalAlpha = 1; }
    g.fillStyle = t.ink3;
    g.fillText(gun ? "TÜFƏNG" : wave ? "DALĞA MƏNBƏYİ" : "ELEKTRON MƏNBƏYİ", G.pad, G.yS + 4);
    g.fillText("ARAKƏSMƏ", G.pad, G.yB - 7); g.fillText("EKRAN", G.pad, G.yScr - 5);
    // screen: dots where hits land, or a continuous glow for waves
    const y0 = G.yScr, bh = G.bandH;
    g.strokeStyle = t.rule; g.strokeRect(G.pad + 0.5, y0 + 0.5, w - 2 * G.pad - 1, bh);
    if (wave) {
      g.fillStyle = t.laplas;
      for (let x = G.pad; x < w - G.pad; x += 2) { g.globalAlpha = 0.9 * glow(n) * intensity(((x - G.pad) / (w - 2 * G.pad)) * 2 - 1, p); g.fillRect(x, y0 + 1, 2, bh - 1); }
    } else {
      g.fillStyle = g.strokeStyle = t.born; g.globalAlpha = n > 8000 ? 0.45 : 0.8;
      for (let i = 0; i < n; i++) {
        const x = G.X(hit.u[i]), y = y0 + 3 + hit.v[i] * (bh - 6);
        if (mark && hit.side[i]) { g.lineWidth = 0.8; g.strokeRect(x - 1.2, y - 1.2, 2.4, 2.4); } else g.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
      }
      if (n && S.since < 0.7) {
        const x = G.X(hit.u[n - 1]), y = y0 + 3 + hit.v[n - 1] * (bh - 6);
        g.globalAlpha = 1; g.beginPath(); g.arc(x, y, 3.5, 0, 7); g.fill();
        g.globalAlpha = 1 - S.since / 0.7; g.lineWidth = 1.2; g.beginPath(); g.arc(x, y, 4 + 18 * S.since, 0, 7); g.stroke();
      }
    }
    g.globalAlpha = 1; g.lineWidth = 1;
    const V = gun ? 0 : wave ? 1 : visibility(p.D);
    if (V > 0) { // fringe spacing λL/d as a ruler between two bright fringes
      const xa = G.X(0), xb = G.X(1 / p.d), yr = y0 + bh + 10, lab = `λL/d = ${fmt(fringeUm(p.d), 1)} µm`, tw = g.measureText(lab).width;
      g.strokeStyle = g.fillStyle = t.laplas; g.beginPath();
      g.moveTo(xa, yr - 4); g.lineTo(xa, yr + 4); g.moveTo(xa, yr); g.lineTo(xb, yr); g.moveTo(xb, yr - 4); g.lineTo(xb, yr + 4); g.stroke();
      g.fillText(lab, xb + 6 + tw < w - G.pad ? xb + 6 : xa - 6 - tw, yr + 4);
    }
    drawHist(g, t, G, w, n, mark);
    drawShots(t);
    R.n.set(wave ? "—" : fmtInt(n));
    R.s.set(V > 0 ? fmt(fringeUm(p.d), 1) + " µm" : "—");
    R.vp.set(fmt(V));
    R.vm.set(mode === "e" && n >= 200 ? fmt(measureV(hit.u, n, p)) : "—");
  }

  // histogram of hits under the prediction: |ψ|² (electrons, waves) or P₁ + P₂ (bullets)
  function drawHist(g, t, G, w, n, mark) {
    const NB = Math.max(40, Math.min(150, Math.round((w - 2 * G.pad) / 5))), bw = (w - 2 * G.pad) / NB, gun = mode === "g";
    const f = new Float64Array(NB), f0 = new Float64Array(NB), f1 = new Float64Array(NB), cL = new Uint32Array(NB), cR = new Uint32Array(NB);
    let Z = 0;
    for (let b = 0; b < NB; b++) {
      for (let j = 0; j < 3; j++) {
        const u = -1 + ((b + (j + 0.5) / 3) / NB) * 2;
        if (gun) { f0[b] += bullets(u, p, 0); f1[b] += bullets(u, p, 1); } else f[b] += intensity(u, p);
      }
      if (gun) f[b] = f0[b] + f1[b];
      Z += f[b];
    }
    for (let i = 0; i < n; i++) (hit.side[i] && mark ? cR : cL)[Math.min(NB - 1, Math.floor(((hit.u[i] + 1) / 2) * NB))]++;
    const top = G.yH - G.yHt, fmax = Math.max(...f), xc = (b) => G.pad + (b + 0.5) * bw;
    g.strokeStyle = t.rule; g.beginPath(); g.moveTo(G.pad, G.yH + 0.5); g.lineTo(w - G.pad, G.yH + 0.5); g.stroke();
    const line = (arr, k, color, dash) => {
      g.strokeStyle = color; g.lineWidth = 1.6; g.setLineDash(dash); g.beginPath();
      for (let b = 0; b < NB; b++) { const y = G.yH - arr[b] * k; b ? g.lineTo(xc(b), y) : g.moveTo(xc(b), y); }
      g.stroke(); g.setLineDash([]); g.lineWidth = 1;
    };
    if (mode === "w") {
      const k = (top * 0.92 * glow(n)) / fmax;
      g.fillStyle = t.laplasSoft; g.beginPath(); g.moveTo(G.pad, G.yH);
      for (let b = 0; b < NB; b++) g.lineTo(xc(b), G.yH - f[b] * k);
      g.lineTo(w - G.pad, G.yH); g.fill();
      line(f, k, t.laplas, []);
    } else if (n) {
      // counts and expected counts on one scale: with few hits the bars are spiky and the line is low
      let cmax = 0;
      for (let b = 0; b < NB; b++) cmax = Math.max(cmax, cL[b] + cR[b]);
      const k = (top * 0.92) / Math.max((n * fmax) / Z, cmax), cut = (v) => Math.min(v, top);
      g.fillStyle = t.born;
      for (let b = 0; b < NB; b++) {
        const hl = cut(cL[b] * k), hr = Math.min(cR[b] * k, top - hl), x = G.pad + b * bw + 0.3;
        g.globalAlpha = 0.8; g.fillRect(x, G.yH - hl, bw - 0.6, hl);
        g.globalAlpha = 0.3; g.fillRect(x, G.yH - hl - hr, bw - 0.6, hr);
      }
      g.globalAlpha = 1;
      if (gun) { line(f0, (n * k) / Z, t.ink3, [3, 3]); line(f1, (n * k) / Z, t.ink3, [3, 3]); line(f, (n * k) / Z, t.ink, []); }
      else line(f, (n * k) / Z, t.laplas, []);
    }
    g.fillStyle = gun ? t.ink : t.laplas; g.textAlign = "right";
    g.fillText(gun ? "— P₁ + P₂ (- - hər yarıq ayrıca)" : mode === "w" ? "— dalğanın intensivliyi" : "— |ψ|² proqnozu", w - G.pad, G.yHt + 8);
    g.textAlign = "start"; g.fillStyle = t.ink3; g.fillText(mode === "w" ? "İNTENSİVLİK" : "HİSTOQRAM", G.pad, G.yHt + 8);
  }

  // stage frames: the same screen after 10, 100, 1 000, 10 000 hits (waves: after as much energy)
  function drawShots(t) {
    const noun = mode === "g" ? "güllə" : mode === "w" ? "pay enerji" : "elektron";
    for (const s of shots) {
      const m = Math.min(hit.n, s.n), done = mode === "w" || hit.n >= s.n;
      s.cap.textContent = `${s.lab} ${noun}`;
      s.box.style.opacity = done ? 1 : 0.5;
      const { g, w, h: hh } = fit(s.c), key = [mode, m, S.run, p.d, p.a, p.D, w, hh, t.born, t.laplas].join("|");
      if (key === s.key) continue;
      s.key = key; g.clearRect(0, 0, w, hh);
      if (mode === "w") {
        g.fillStyle = t.laplas;
        for (let x = 0; x < w; x += 2) { g.globalAlpha = 0.9 * glow(s.n) * intensity((x / w) * 2 - 1, p); g.fillRect(x, 0, 2, hh); }
      } else {
        g.fillStyle = t.born; g.globalAlpha = s.n >= 10000 ? 0.4 : 0.8;
        const r = s.n <= 100 ? 1.2 : 0.7;
        for (let i = 0; i < m; i++) g.fillRect(((hit.u[i] + 1) / 2) * w - r, 2 + hit.v[i] * (hh - 4) - r, 2 * r, 2 * r);
      }
      g.globalAlpha = 1;
    }
  }

  const life = lifecycle(el, draw, (dt) => {
    S.since += dt;
    if (!S.play) return S.since < 0.7 ? true : "stop";
    if (hit.n >= CAP) { ui.view.pause(); return "stop"; }
    S.acc += dt * Math.min(3000, 2 + hit.n * 0.25); // slow start: single electrons are visible, then it speeds up
    const k = Math.floor(S.acc); S.acc -= k;
    return push(k) || S.since < 0.7 ? true : false;
  });
  if (reducedMotion()) push(10000);
  draw();
  return { destroy: () => life.stop() };
}
