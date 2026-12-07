// 3 — Stern–Gerlach (Stern & Gerlach 1922): the two-outcome spin measurement the 3rd step is built on.
// Text: book/04-addim3-formalizm.md (step 3 intro, 3.4). Spins prepared at angle θ to z.
// Checks: one z-magnet gives ↑ with frequency cos²(θ/2) = |α|²; a second z-magnet on the ↑ beam gives ↑ every time;
// z → x → z: after the x-magnet the last z-magnet gives ↑ and ↓ half and half (the earlier ↑ is not remembered).
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion, ring } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const MODES = { z: ["z"], zz: ["z", "z"], zxz: ["z", "x", "z"] };
// probability of "+" at each magnet, given that every earlier magnet gave "+" (the "−" beams are blocked)
export function probs(mode, thetaDeg) {
  const th = (thetaDeg * Math.PI) / 180;
  return MODES[mode].map((ax, k) => (k === 0 ? (ax === "z" ? Math.cos(th / 2) ** 2 : 0.5) : ax === MODES[mode][k - 1] ? 1 : 0.5));
}
// → [stage reached (index of the magnet where it was blocked, or n for the screen), last outcome +1/−1]
export function particle(rnd, p) {
  for (let k = 0; k < p.length; k++) { const up = rnd() < p[k]; if (k === p.length - 1) return [p.length, up ? 1 : -1]; if (!up) return [k, -1]; }
  return [p.length, 1];
}

export default function mount(el, opts = {}) {
  let mode = "z", th = 60, rnd = mulberry32(+opts.seed || 12), flying = [], hits = [], cnt, play = !reducedMotion(), acc = 0, mark = null;
  const ui = frame(el, {
    title: "Stern–Gerlax təcrübəsi: iki nəticə",
    tag: "Alət 3",
    question: "Stern–Gerlax təcrübəsi 3-cü addımın əsasındakı ən sadə kvant ölçməsidir: maqnitdən keçən hissəciyin spini ya yuxarı (↑), ya aşağı (↓) çıxır, heç vaxt arada deyil. Hansı nəticənin çıxacağını yalnız ehtimal deyir.",
    view: {
      options: [
        ["z", "Bir maqnit", "Hər hissəcik ya ↑, ya ↓ yerinə düşür, heç vaxt arada deyil. Hansı tərəfə düşəcəyini heç nə demir; yalnız çoxlu hissəcikdə ↑ tezliyi proqnoza yaxınlaşır."],
        ["zz", "Eyni ox təkrar", "Birinci maqnitdən ↑ çıxanlar ikinci z-maqnitindən də həmişə ↑ çıxır: nəticə təsadüfi idi, amma alınandan sonra eyni ölçmə onu təkrarlayır."],
        ["zxz", "Arada başqa ox", "Arada x-maqniti olanda son z-maqniti hissəcikləri yenə yarı-yarıya bölür: əvvəlki ↑ nəticəsi “unudulur”."],
      ],
      value: "z", story: 9,
      onchange: (v) => { mode = v; clear(); },
      onplay: (on) => { play = on; if (on) life.kick(); },
    },
    ask: [
      ["Nə təsadüfidir?", "Lakin konkret elektronun hansı nəticəni verəcəyini nəzəriyyə müəyyən etmir və standart formalizmdə bundan artıq məlumat yoxdur.", "3.4", "screen"],
      ["Nə deterministikdir?", "Kvant mexanikası eyni zamanda həm deterministik, həm də indeterministik nəzəriyyədir: halın təkamülü tam deterministikdir, ölçmə nəticələri isə yalnız ehtimalla verilir.", "3", "paths"],
      ["Nəticə nə ola bilər?", "Spin ölçüldükdə nəticə ya ↑, ya da ↓ olur, heç vaxt superpozisiya müşahidə olunmur.", "3.4", "spots"],
    ],
    onmark: (m) => { mark = m; draw(); },
    legend: [
      ["l", "hissəciyin mümkün yolları"],
      ["b", "ayrı-ayrı hissəciklər və ekrandakı izləri"],
      ["i", "↓ dəstəsini bağlayan arakəsmə"],
    ],
    result: "Tək hissəciyin nəticəsini heç nə demir, amma ↑ tezliyi proqnoza (cos²(θ/2) = |α|²) yaxınlaşır. Nəticə həmişə iki qiymətdən biridir, eyni oxda təkrar ölçmə eyni nəticəni verir, araya başqa oxda ölçmə girəndə isə əvvəlki nəticə itir. 3-cü addımın formalizmi — hal vektoru, Born qaydası, kollaps — məhz bu faktları təsvir edir.",
  });
  const cv = h("canvas", { style: "height:260px", role: "img", "aria-label": "Stern–Gerlax sxemi" });
  ui.body.append(cv);
  const sTh = slider("Hazırlanma bucağı θ", { min: 0, max: 180, value: th, unit: "°" }, (v) => { th = v; clear(); });
  ui.more.append(h("div", { class: "controls" }, sTh.el, button("100 hissəcik", () => { for (let i = 0; i < 100; i++) land(particle(rnd, probs(mode, th))); draw(); })));
  const R = { p: stat("Proqnoz: ↑ payı", "l", "nəzəriyyə: |α|²"), f: stat("Ölçülən: ↑ payı", "b", "ekrana düşənlər arasında"), n: stat("↑ / ↓ / bağlanan", "", "bağlananlar ekrana çatmır") };
  ui.readout.append(R.p.el, R.f.el);
  ui.more.append(h("div", { class: "readout" }, R.n.el));

  // paused (or reduced motion): a switch shows its end state at once
  function clear() { flying = []; hits = []; cnt = { up: 0, down: 0, blocked: 0 }; if (!play) for (let i = 0; i < 300; i++) land(particle(rnd, probs(mode, th))); draw(); }
  function land([k, s]) {
    const n = MODES[mode].length;
    if (k < n) cnt.blocked++; else s > 0 ? cnt.up++ : cnt.down++;
    if (k === n) hits.push([s, rnd(), rnd()]); if (hits.length > 600) hits.shift();
  }
  function geom(w, H) {
    const ax = MODES[mode], n = ax.length, d = H * (n > 1 ? 0.11 : 0.22), mw = Math.min(70, w * 0.12);
    const xs = ax.map((_, k) => w * (0.14 + (0.68 * k) / Math.max(1, n - 0.4))), y0 = H * (n > 1 ? 0.5 + 0.11 * (n - 1) / 2 + 0.05 : 0.5);
    return { ax, n, d, mw, xs, ys: ax.map((_, k) => y0 - k * d), screen: w - 16 };
  }
  // y of a particle at horizontal position x, given its outcomes so far
  function yAt(G, x, outs) {
    let y = G.ys[0];
    for (let k = 0; k < G.n; k++) {
      if (x < G.xs[k]) return y;
      const s = outs[k] ?? 1, f = Math.min(1, (x - G.xs[k]) / G.mw);
      y = G.ys[k] - s * G.d * f;
      if (f < 1) return y;
    }
    return y;
  }
  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el), G = geom(w, H);
    g.clearRect(0, 0, w, H);
    const last = G.n - 1, yUp = G.ys[last] - G.d, yDn = G.ys[last] + G.d;
    if (mark === "paths") ring(g, t, 4, Math.min(...G.ys) - G.d - 14, G.screen - 14, 2 * G.d + 28 + (Math.max(...G.ys) - Math.min(...G.ys)), "l");
    if (mark === "screen") ring(g, t, G.screen - 22, 8, 30, H - 16, "b");
    if (mark === "spots") { ring(g, t, G.screen - 22, yUp - 14, 30, 28, "b"); ring(g, t, G.screen - 22, yDn - 14, 30, 28, "b"); }
    g.strokeStyle = t.laplas; g.lineWidth = mark === "paths" ? 2 : 1.25; g.globalAlpha = mark === "paths" ? 1 : 0.75;
    const path = (outs, x1) => { g.beginPath(); for (let x = 8; x <= x1; x += 3) { const y = yAt(G, x, outs); x === 8 ? g.moveTo(x, y) : g.lineTo(x, y); } g.stroke(); };
    for (let k = 0; k < G.n; k++) {
      const plus = Array(k).fill(1);
      const end = k < G.n - 1 ? G.xs[k] + G.mw + 18 : G.screen;
      path([...plus, -1], end);
      if (k === G.n - 1) path([...plus, 1], G.screen);
      if (k < G.n - 1) { g.globalAlpha = 1; g.fillStyle = t.ink2; g.fillRect(end, G.ys[k] + G.d - 7, 3, 14); g.globalAlpha = 0.75; }
    }
    g.globalAlpha = 1;
    g.font = `500 13px ${t.mono}`; g.textAlign = "center";
    G.ax.forEach((a, k) => {
      g.fillStyle = t.paper; g.strokeStyle = t.ink2; g.lineWidth = 1; g.fillRect(G.xs[k], G.ys[k] - 17, G.mw, 34); g.strokeRect(G.xs[k], G.ys[k] - 17, G.mw, 34);
      g.fillStyle = t.ink; g.fillText("SG " + a, G.xs[k] + G.mw / 2, G.ys[k] + 5);
    });
    g.font = `italic 400 13px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "start"; g.fillText("hazırlanma: θ = " + th + "°", 8, 16);
    g.strokeStyle = t.ink2; g.beginPath(); g.moveTo(G.screen, 10); g.lineTo(G.screen, H - 10); g.stroke();
    g.font = `500 15px ${t.mono}`; g.fillStyle = t.ink2; g.textAlign = "end";
    g.fillText("↑", G.screen - 14, yUp - 14); g.fillText("↓", G.screen - 14, yDn + 24);
    if (mark === "spots") { g.font = `italic 400 13px ${t.mono}`; g.fillStyle = t.ink; g.fillText("arada heç vaxt", G.screen - 26, (yUp + yDn) / 2 + 4); }
    g.fillStyle = t.born;
    for (const [s, a, b] of hits) { g.beginPath(); g.arc(G.screen - 2 - a * 9, (s > 0 ? yUp : yDn) + (b - 0.5) * 12, 1.7, 0, 7); g.fill(); }
    for (const p of flying) { g.beginPath(); g.arc(p.x, yAt(G, p.x, p.outs), 2.8, 0, 7); g.fill(); }
    const P = probs(mode, th), done = cnt.up + cnt.down;
    R.p.set(fmt(P.at(-1))); R.f.set(done ? fmt(cnt.up / done) : "—"); R.n.set(`${fmtInt(cnt.up)} / ${fmtInt(cnt.down)} / ${fmtInt(cnt.blocked)}`);
  }
  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    const { w, h: H } = fit(cv), G = geom(w, H);
    acc += dt * 14;
    while (acc > 1) { acc--; const [k, s] = particle(rnd, probs(mode, th)), outs = Array(k).fill(1); outs[Math.min(k, G.n - 1)] = s; flying.push({ x: 8, k, s, outs }); }
    for (const p of flying) p.x += dt * w * 0.35;
    flying = flying.filter((p) => {
      const stop = p.k < G.n ? G.xs[p.k] + G.mw + 16 : G.screen - 2;
      if (p.x < stop) return true;
      land([p.k, p.s]); return false;
    });
  });
  clear();
  return { destroy: () => life.stop() };
}
