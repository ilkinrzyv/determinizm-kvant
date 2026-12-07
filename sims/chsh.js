// 5.3 — CHSH game. Checks (build/test/physics.test.mjs): every one of the 16 local tables gives |s(λ)| = 2,
// so any local mixture has S ≤ 2; quantum singlet E(a,b) = −cos θ gives S = 2√2 ≈ 2,83 at a=0°, a′=90°,
// b=45°, b′=135°; Bob's marginal does not depend on Alice's setting (5.7); breaking measurement independence
// (6.6) lets local tables reach 2√2.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle, reducedMotion, ring } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

const RAD = Math.PI / 180;
export const Eqm = (a, b) => -Math.cos((a - b) * RAD);
export const sLambda = (A, A2, B, B2) => A * (B - B2) + A2 * (B + B2);
export const Ssigned = (E) => E[0][0] - E[0][1] + E[1][0] + E[1][1]; // E[x][y], x: a/a′, y: b/b′
export const STRATEGIES = Array.from({ length: 16 }, (_, i) => [0, 1, 2, 3].map((k) => ((i >> k) & 1 ? -1 : 1)));

// One pair of outcomes for a quantum singlet: P(A = B) = (1 − cos θ)/2
export function quantumPair(rnd, a, b) {
  const A = rnd() < 0.5 ? 1 : -1;
  const same = rnd() < (1 - Math.cos((a - b) * RAD)) / 2;
  return [A, same ? A : -A];
}

export function emptyStats() {
  return { n: [[0, 0], [0, 0]], sum: [[0, 0], [0, 0]], bobPlus: [0, 0], bobN: [0, 0], total: 0 };
}

// cfg: {mode: "local"|"quantum"|"superdet", table:[A,A′,B,B′], randomLambda, angles:[a,a′,b,b′]}
export function run(stats, cfg, rnd, count) {
  for (let i = 0; i < count; i++) {
    const x = rnd() < 0.5 ? 0 : 1, y = rnd() < 0.5 ? 0 : 1;
    let A, B;
    if (cfg.mode === "local") {
      const t = cfg.randomLambda ? STRATEGIES[(rnd() * 16) | 0] : cfg.table;
      A = t[x]; B = t[2 + y];
    } else {
      [A, B] = quantumPair(rnd, cfg.angles[x], cfg.angles[2 + y]);
      if (cfg.mode === "superdet") {
        // λ is drawn knowing (x, y): a full local ±1 table whose measured entries carry the quantum statistics
        const t = [0, 0, 0, 0].map(() => (rnd() < 0.5 ? 1 : -1));
        t[x] = A; t[2 + y] = B;
        A = t[x]; B = t[2 + y];
      }
    }
    stats.n[x][y]++; stats.sum[x][y] += A * B; stats.total++;
    stats.bobN[x]++; if (B === 1) stats.bobPlus[x]++;
  }
  return stats;
}

export function estimate(stats) {
  const E = [0, 1].map((x) => [0, 1].map((y) => (stats.n[x][y] ? stats.sum[x][y] / stats.n[x][y] : 0)));
  return { E, S: Math.abs(Ssigned(E)) };
}

export function theoryS(cfg) {
  if (cfg.mode === "local") return cfg.randomLambda ? 0 : Math.abs(sLambda(...cfg.table));
  const [a, a2, b, b2] = cfg.angles;
  return Math.abs(Ssigned([[Eqm(a, b), Eqm(a, b2)], [Eqm(a2, b), Eqm(a2, b2)]]));
}

const sign = (v) => (v > 0 ? "+1" : "−1");

export default function mount(el, opts = {}) {
  const cfg = { mode: opts.mode || "local", table: [1, 1, 1, 1], randomLambda: false, angles: [0, 90, 45, 135] };
  let rnd = mulberry32(+opts.seed || 1964), stats = emptyStats(), trace = [], flow = !reducedMotion(), mark = null;
  const ui = frame(el, {
    title: "CHSH oyunu: lokal strategiya kvanta qalib gələ bilərmi?",
    tag: "Alət 5.3",
    question: "CHSH oyunu Bell teoreminin sadə formasıdır. Alisa iki parametrdən birini (a və ya a′), Bob da birini (b və ya b′) təsadüfi seçir; hər ölçmənin nəticəsi +1 və ya −1-dir. Korrelyasiyalardan S kəmiyyəti hesablanır: istənilən lokal gizli parametr modelində S ≤ 2, kvant mexanikasında isə S 2√2 ≈ 2,83-ə çatır.",
    view: {
      options: [
        ["local", "Lokal model", "Hər cüt dörd cavabı (A, A′, B, B′) əvvəlcədən özü ilə daşıyır. Cavablar necə seçilsə də ölçülmüş S 2-ni aşmır."],
        ["quantum", "Kvant cütləri", "Dolaşıq cütlər 0°, 90°, 45°, 135° bucaqlarında S ≈ 2,83 verir: lokal hədd olan 2 aşılır."],
        ["superdet", "Superdeterminizm", "Cavablar yenə əvvəlcədən yazılıb, amma Alisa və Bobun seçimləri ilə əlaqəlidir. Ölçmə müstəqilliyi pozulanda lokal model də 2,83-ə çatır."],
      ],
      value: cfg.mode, story: 10,
      onchange: (m) => { cfg.mode = m; buildPanel(); reset(); },
      onplay: (on) => { flow = on; if (on) life.kick(); },
    },
    ask: [
      ["Bell nəyi sübut edir?", "kvant mexanikasının proqnozları heç bir lokal gizli parametr nəzəriyyəsi ilə təkrarlana bilməz.", "5.3", "qm"],
      ["Lokal model niyə 2-ni aşmır?", "B = B′ olarsa, birinci mötərizə 0, ikincisi ±2 olur; B = −B′ olarsa, birinci mötərizə ±2, ikincisi 0 olur. Hər iki halda s(λ) = ±2.", "5.3", "limit"],
      ["Determinizm təkzib olunurmu?", "Deməli, teoremin hədəfi determinizm deyil, lokallıqdır.", "5.3"],
      ["Superdeterminizm nə deyir?", "Bell teoreminin ölçmə müstəqilliyi fərziyyəsi pozulur: eksperimentatorun parametr seçimi də, ölçülən hissəciklərin gizli parametrləri də ümumi başlanğıc şərtlərlə korrelyasiyalıdır. Bu halda nəzəriyyə həm lokal, həm də deterministik ola bilər.", "6.6"],
    ],
    onmark: (m) => { mark = m; draw(); },
    legend: [
      ["b", "ölçülmüş S (cütlər artdıqca)"],
      ["l", "nəzəri S və kvant həddi 2√2"],
      ["d", "lokal hədd: 2"],
    ],
    result: "Lokal cədvəllərin heç biri, onların heç bir qarışığı da S > 2 verə bilmir, kvant cütləri isə 2,83-ə çatır: Bell bərabərsizliyi pozulur. Bobun +1 tezliyi Alisanın seçimindən asılı deyil, yəni bu korrelyasiya ilə siqnal göndərmək olmaz (5.7). Superdeterminizm rejimi göstərir ki, ölçmə müstəqilliyi pozulsa, lokal deterministik model də 2√2-yə çata bilər.",
  });
  const panel = h("div", { class: "note" });
  const cv = h("canvas", { style: "height:280px", "aria-label": "S-in ölçmə sayına görə qiymətləndirilməsi" });
  ui.body.append(cv);

  const st = { S: stat("Ölçülmüş S", "b", "lokal hədd 2, kvant həddi 2,83"), T: stat("Nəzəri S", "l"), N: stat("Cüt sayı"), P0: stat("Bob +1 | a", "", "Alisa a seçəndə Bobun +1 tezliyi"), P1: stat("Bob +1 | a′", "", "Alisa a′ seçəndə: yenə eynidir") };
  ui.readout.append(st.S.el, st.T.el);
  ui.more.append(panel, h("div", { class: "controls" }, button("+100 cüt", () => add(100)), button("+1000", () => add(1000)),
    button("Sıfırla", () => { rnd = mulberry32((Math.random() * 1e9) | 0); reset(); })), h("div", { class: "readout" }, st.N.el, st.P0.el, st.P1.el));

  // paused (or reduced motion): a switch shows a thousand pairs at once
  const reset = () => { stats = emptyStats(); trace = []; if (!flow) add(1000); else refresh(); };

  function add(k) {
    const step = Math.max(1, Math.round(k / 20));
    for (let i = 0; i < k; i += step) { run(stats, cfg, rnd, Math.min(step, k - i)); trace.push([stats.total, estimate(stats).S]); }
    if (trace.length > 600) trace = trace.filter((_, i) => i % 2 === 0);
    refresh();
  }

  function buildPanel() {
    panel.replaceChildren();
    if (cfg.mode === "local") {
      const names = ["A", "A′", "B", "B′"];
      const proof = h("p", { style: "font-family:var(--font-label);font-size:.85rem;margin:.6rem 0" });
      const grid = h("div", { style: "display:grid;grid-template-columns:repeat(8,1fr);gap:3px;margin-top:.5rem" });
      const cells = names.map((n, k) => {
        const b = h("button", { type: "button", class: "pm", style: "width:3.4rem;height:2.6rem;margin-right:.3rem",
          "aria-label": n, onclick: () => { cfg.table[k] *= -1; paint(); reset(); } });
        return b;
      });
      const lam = button("Hər cütə təsadüfi cədvəl", () => { cfg.randomLambda = !cfg.randomLambda; lam.setAttribute("aria-pressed", String(cfg.randomLambda)); paint(); reset(); }, cfg.randomLambda);
      function paint() {
        cells.forEach((b, k) => { b.textContent = `${names[k]} ${sign(cfg.table[k])}`; b.className = "pm " + (cfg.table[k] > 0 ? "plus" : "minus"); });
        const [A, A2, B, B2] = cfg.table;
        proof.textContent = `s(λ) = A(B − B′) + A′(B + B′) = ${sign(A)}·(${B - B2}) + ${sign(A2)}·(${B + B2}) = ${sLambda(A, A2, B, B2) > 0 ? "+" : "−"}2`;
        grid.replaceChildren(...STRATEGIES.map((t) => {
          const s = sLambda(...t), me = !cfg.randomLambda && t.every((v, i) => v === cfg.table[i]);
          return h("span", { class: "mono", title: t.map(sign).join(" "),
            style: `text-align:center;padding:.25rem 0;border-radius:4px;border:1px solid ${me ? "var(--ink)" : "var(--rule)"};color:${s > 0 ? "var(--laplas)" : "var(--born)"}` }, s > 0 ? "+2" : "−2");
        }));
      }
      panel.append(h("b", {}, "Gizli parametr λ: hər cüt dörd cavabı əvvəlcədən bilir"), h("div", { style: "margin:.6rem 0" }, cells),
        proof, lam, h("div", { class: "mono", style: "margin-top:.8rem" }, "16 mümkün cədvəlin hamısı:"), grid);
      paint();
    } else {
      const names = ["a", "a′", "b", "b′"];
      const sl = names.map((n, k) => slider(n, { min: 0, max: 180, value: cfg.angles[k], unit: "°" }, (v) => { cfg.angles[k] = v; reset(); }));
      panel.append(
        h("b", {}, cfg.mode === "quantum" ? "Dolaşıq sinqlet cüt: E(a, b) = −cos θ" : "Ölçmə müstəqilliyi pozulur"),
        h("p", { style: "margin:.4rem 0 .6rem" }, cfg.mode === "quantum"
          ? "Bucaqları dəyişin. 0°, 90°, 45°, 135° seçimində S = 2√2 ≈ 2,83 — kvant mexanikasında mümkün maksimum."
          : "Hər cüt yenə lokal ±1 cədvəli ilə cavab verir, amma λ Alisa və Bobun seçimlərindən asılı paylanır (3-cü fərziyyə pozulur). Bu halda lokal cədvəllər də 2√2-yə çatır."),
        h("div", { class: "controls", style: "margin:0" }, sl.map((s) => s.el)),
        button("Optimal bucaqlar", () => { cfg.angles = [0, 90, 45, 135]; sl.forEach((s, k) => s.set(cfg.angles[k])); reset(); }));
    }
  }

  function refresh() {
    const { S } = estimate(stats);
    st.S.set(stats.total ? fmt(S) : "—");
    st.T.set(fmt(theoryS(cfg)));
    st.N.set(fmtInt(stats.total));
    st.P0.set(stats.bobN[0] ? fmt(stats.bobPlus[0] / stats.bobN[0]) : "—");
    st.P1.set(stats.bobN[1] ? fmt(stats.bobPlus[1] / stats.bobN[1]) : "—");
    draw();
  }

  function draw() {
    const { g, w, h: H } = fit(cv), t = theme(el);
    const L = 44, R = w - 10, T = 16, B = H - 28, ymax = 3.2;
    const Y = (v) => B - (v / ymax) * (B - T);
    const nMax = Math.max(1000, trace.length ? trace[trace.length - 1][0] : 0);
    const X = (n) => L + (n / nMax) * (R - L);
    g.clearRect(0, 0, w, H);
    if (mark === "limit") ring(g, t, L, Y(2) - 12, R - L, Y(0) - Y(2) + 12, "l");
    if (mark === "qm") ring(g, t, L, Y(2 * Math.SQRT2) - 14, R - L, 28, "l");
    g.font = `500 13px ${t.mono}`; g.fillStyle = t.ink3; g.strokeStyle = t.rule; g.lineWidth = 1;
    g.beginPath(); g.moveTo(L, T); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
    for (const v of [0, 1, 2, 3]) g.fillText(String(v), L - 16, Y(v) + 4);
    g.fillText("cüt sayı →", R - 80, B + 20); g.fillText("S", 6, T + 6);
    const hline = (v, col, dash, label) => {
      g.strokeStyle = col; g.setLineDash(dash); g.beginPath(); g.moveTo(L, Y(v)); g.lineTo(R, Y(v)); g.stroke(); g.setLineDash([]);
      g.fillStyle = col; g.fillText(label, L + 6, Y(v) - 5);
    };
    hline(2, t.ink2, [4, 4], "lokal hədd: 2");
    hline(2 * Math.SQRT2, t.laplas, [2, 3], "Tsirelson: 2√2 ≈ 2,83");
    hline(theoryS(cfg), t.laplas, [], "");
    g.fillStyle = t.born;
    for (const [n, s] of trace) { g.beginPath(); g.arc(X(n), Y(Math.min(s, ymax)), 2.2, 0, 7); g.fill(); }
  }

  buildPanel();
  const life = lifecycle(el, draw, () => { if (!flow) return "stop"; add(40); return false; });
  reset();
  return { destroy: () => life.stop() };
}
