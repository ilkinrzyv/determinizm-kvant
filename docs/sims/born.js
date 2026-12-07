// 3.4 — Born rule. |ψ⟩ = α|↑⟩ + β|↓⟩ with α = cos φ, β = sin φ (real amplitudes suffice here); φ is the state vector's
// angle, half of Stern–Gerlach's preparation angle θ (stern-gerlax.js: cos²(θ/2)). The code keeps the name theta.
// Checks: P(↑) = |α|², |α|² + |β|² = 1; at α = β = 1/√2 each outcome has 50 %; the frequency of ↑ tends to |α|².
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const probUp = (thetaDeg) => Math.cos((thetaDeg * Math.PI) / 180) ** 2;
export function measure(rnd, thetaDeg, k) {
  let up = 0;
  const p = probUp(thetaDeg);
  for (let i = 0; i < k; i++) if (rnd() < p) up++;
  return up;
}

export default function mount(el, opts = {}) {
  const S = { theta: +opts.theta || 45, up: 0, down: 0, rnd: mulberry32(+opts.seed || 42) };
  const ui = frame(el, {
    title: "Born qaydası əlinizdə",
    tag: "Alət 3.4",
    question: "Born qaydası (3.4): hal vektoru |ψ⟩ = α|↑⟩ + β|↓⟩ olduqda ↑ nəticəsinin ehtimalı |α|², ↓ nəticəsininki |β|²-dir. Hal vektoru tam məlum olsa da, tək ölçmənin nəticəsini demir — yalnız ehtimalları verir.",
    ask: [
      ["Ehtimal necə hesablanır?", "Spin ölçüldükdə nəticə ya ↑, ya da ↓ olur, heç vaxt superpozisiya müşahidə olunmur.", "3.4"],
      ["Tək elektron haqqında nə deyilir?", "Lakin konkret elektronun hansı nəticəni verəcəyini nəzəriyyə müəyyən etmir və standart formalizmdə bundan artıq məlumat yoxdur.", "3.4"],
      ["Çoxlu elektronda nə olur?", "Eyni şəkildə hazırlanmış min elektronun təxminən yarısı ↑, yarısı ↓ verəcək.", "3.4"],
    ],
    view: {
      options: [
        [0, "Tam ↑", "Hal ↑ ilə üst-üstədir: |α|² = 1 və hər ölçmə ↑ verir. Burada təsadüf yoxdur."],
        [45, "Yarı-yarıya", "α = β = 1/√2: hər nəticənin ehtimalı 50%-dir. Vektor tam məlumdur, amma növbəti nəticəni demir."],
        [30, "75 / 25", "|α|² = 0,75: çoxlu ölçmədə ↑ təxminən dörddə üç olur, tək ölçmənin nəticəsi isə yenə təsadüfidir."],
      ],
      value: 45, story: 7,
      onchange: (v) => { setTheta(v); add(200); },
    },
    legend: [
      ["l", "hal vektoru |ψ⟩ və proqnoz"],
      ["L", "|α|²: ↑ ehtimalı"],
      ["B", "|β|²: ↓ ehtimalı; ölçmə nəticələrinin sütunları"],
    ],
    result: "Vektor 45° döndükdə (Stern–Gerlax alətində θ = 90°) α = β = 1/√2 və hər nəticənin ehtimalı 50%-dir. Ölçmə sayı artdıqca ↑ tezliyi |α|²-yə yaxınlaşır, amma tək nəticə hal vektorundan çıxmır: qanun yalnız ehtimalları müəyyən edir.",
  });
  const stC = h("canvas", { style: "height:300px", "aria-label": "Hal vektoru: çevirmək üçün sürüşdürün" });
  const hC = h("canvas", { style: "height:300px", "aria-label": "Ölçmə nəticələrinin histoqramı" });
  ui.body.append(stC, hC);
  const th = slider("Vektorun bucağı", { min: 0, max: 90, value: S.theta, unit: "°" }, (v) => setTheta(v));
  ui.controls.append(button("Bir dəfə ölç", () => add(1)), button("100 dəfə", () => add(100)));
  ui.more.append(h("div", { class: "controls" }, th.el, button("Sıfırla", () => { S.up = S.down = 0; S.rnd = mulberry32((Math.random() * 1e9) | 0); draw(); })));
  const r = { p: stat("Proqnoz |α|²", "l", "↑ ehtimalı"), f: stat("Tezlik ↑", "b", "↑ nəticələrinin payı"), n: stat("Ölçmə sayı") };
  ui.readout.append(r.p.el, r.f.el, r.n.el);

  const geom = (w, H) => { const R = Math.min((w - 70) / 2, H * 0.7); return { R, ox: R + 16, oy: H * 0.88 }; };
  function add(k) { const u = measure(S.rnd, S.theta, k); S.up += u; S.down += k - u; draw(); }
  function setTheta(v) { S.theta = Math.max(0, Math.min(90, Math.round(v))); th.set(S.theta); S.up = S.down = 0; draw(); }

  function drawState() {
    const { g, w, h: H } = fit(stC), t = theme(el), { R, ox, oy } = geom(w, H);
    const a = Math.cos((S.theta * Math.PI) / 180), b = Math.sin((S.theta * Math.PI) / 180);
    g.clearRect(0, 0, w, H);
    g.fillStyle = t.laplasSoft; g.fillRect(ox - a * R, oy - a * R, a * R, a * R);
    g.fillStyle = t.bornSoft; g.fillRect(ox, oy - b * R, b * R, b * R);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.arc(ox, oy, R, -Math.PI / 2, 0); g.stroke();
    g.strokeStyle = t.ink3; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox, oy - R - 14); g.moveTo(ox, oy); g.lineTo(ox + R + 14, oy); g.stroke();
    g.setLineDash([3, 4]); g.strokeStyle = t.laplas; g.beginPath();
    g.moveTo(ox + b * R, oy - a * R); g.lineTo(ox, oy - a * R); g.moveTo(ox + b * R, oy - a * R); g.lineTo(ox + b * R, oy); g.stroke(); g.setLineDash([]);
    g.lineWidth = 2.2; g.beginPath(); g.moveTo(ox, oy); g.lineTo(ox + b * R, oy - a * R); g.stroke();
    g.fillStyle = t.laplas; g.beginPath(); g.arc(ox + b * R, oy - a * R, 7, 0, 7); g.fill();
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink2;
    g.fillText("|↑⟩", ox - 12, oy - R - 20); g.fillText("|↓⟩", ox + R + 18, oy + 4);
    g.fillStyle = t.laplas; g.fillText("|ψ⟩", ox + b * R + 10, oy - a * R - 8);
    g.save(); g.translate(ox - 8, oy - (a * R) / 2); g.rotate(-Math.PI / 2); g.textAlign = "center"; g.fillText("α = " + fmt(a), 0, 0); g.restore();
    g.textAlign = "center"; g.fillStyle = t.ink2;
    if (a > 0.3) g.fillText("|α|²", ox - (a * R) / 2, oy - (a * R) / 2 + 4);
    if (b > 0.3) g.fillText("|β|²", ox + (b * R) / 2, oy - (b * R) / 2 + 4);
    g.fillStyle = t.born; g.fillText("β = " + fmt(b), ox + (b * R) / 2, oy + 18); g.textAlign = "start";
  }

  function drawHist() {
    const { g, w, h: H } = fit(hC), t = theme(el);
    const n = S.up + S.down, base = H * 0.86, top = H * 0.1, cols = [w * 0.3, w * 0.7], bw = w * 0.26, HH = base - top;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(w * 0.08, base + 0.5); g.lineTo(w * 0.92, base + 0.5); g.stroke();
    [S.up, S.down].forEach((c, j) => {
      const per = Math.max(1, Math.ceil(n / 1200)), cells = Math.ceil(c / per), colsN = 12;
      const rows = Math.max(1, Math.ceil(cells / colsN)), hh = (n ? c / n : 0) * HH;
      g.fillStyle = t.born; g.globalAlpha = 0.85;
      for (let k = 0; k < cells; k++) {
        const cx = cols[j] - bw / 2 + ((k % colsN) + 0.5) * (bw / colsN), cy = base - (Math.floor(k / colsN) + 0.5) * (hh / rows);
        g.beginPath(); g.arc(cx, cy, Math.min(2.6, bw / colsN / 2.4), 0, 7); g.fill();
      }
      g.globalAlpha = 1;
    });
    const p = [probUp(S.theta), 1 - probUp(S.theta)];
    g.strokeStyle = t.laplas; g.lineWidth = 1.6;
    p.forEach((q, j) => { const y = base - q * HH; g.beginPath(); g.moveTo(cols[j] - bw / 2 - 8, y); g.lineTo(cols[j] + bw / 2 + 8, y); g.stroke(); });
    g.font = `500 12px ${t.mono}`; g.fillStyle = t.ink2; g.textAlign = "center";
    g.fillText("↑", cols[0], base + 20); g.fillText("↓", cols[1], base + 20);
    g.fillStyle = t.laplas; g.textAlign = "start"; g.fillText("— proqnoz", w * 0.08, top - 4);
  }

  function draw() {
    drawState(); drawHist();
    const n = S.up + S.down;
    r.p.set(fmt(probUp(S.theta))); r.f.set(n ? fmt(S.up / n) : "—"); r.n.set(fmtInt(n));
  }

  const drag = (e) => {
    const b = stC.getBoundingClientRect(), { ox, oy } = geom(b.width, b.height);
    const x = e.clientX - b.left - ox, y = oy - (e.clientY - b.top);
    setTheta((Math.atan2(Math.max(0, x), Math.max(0, y)) * 180) / Math.PI);
  };
  // A mouse press sets θ at once. On touch a swipe upward or downward scrolls the page (pan-y), so θ follows only a
  // sideways drag or a tap, never the start of a scroll.
  let down = false;
  stC.style.touchAction = "pan-y pinch-zoom";
  stC.addEventListener("pointerdown", (e) => { down = true; stC.setPointerCapture(e.pointerId); if (e.pointerType === "mouse") drag(e); });
  stC.addEventListener("pointermove", (e) => { if (down && e.buttons) drag(e); });
  stC.addEventListener("pointerup", (e) => { if (down) drag(e); down = false; });
  stC.addEventListener("pointercancel", () => { down = false; });
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
