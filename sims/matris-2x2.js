// 1.4 — Determinism × predictability, 2×2 with a mini-animation in each cell (replaces figure 1).
// Text and table: book/02-addim1-anlayislar.md §1.4. Check: the five systems of the §1.4 table, placed by their own
// "Qanunların xarakteri" and "Proqnoz" columns, fill all four cells ("dörd kombinasiyanın hər biri real nümunələrdə
// mövcuddur"); the sample curve is N(t) = N₀·2^(−t/T); the chaos cell starts two Lorenz states 10⁻⁶ apart.
import { mulberry32, theme, fit, h, lifecycle, rk4, reducedMotion } from "./lib/core.js";
import { frame, button } from "./lib/ui.js";
import { quad } from "./lib/quad.js";

export const SYSTEMS = [
  { name: "Planetlərin hərəkəti (qısa müddətdə)", label: "Planetlərin hərəkəti (qısa müddətdə)", sub: "Nyuton mexanikası",
    law: "Deterministik", pred: "Mümkündür", src: "—" },
  { name: "Lorenz atmosferi (deterministik xaos)", label: "Lorenz atmosferi (deterministik xaos)", sub: "Başlanğıc şərtlərə həssaslıq",
    law: "Deterministik", pred: "Uzunmüddətli proqnoz mümkün deyil", src: "Başlanğıc şərtlərə həssaslıq (epistemik)" },
  { name: "Bom mexanikasında hissəcik (bax: 6.2)", label: "Bom mexanikasında hissəcik", sub: "Başlanğıc mövqe prinsipcə bilinmir",
    law: "Deterministik", pred: "Prinsipcə mümkün deyil", src: "Başlanğıc mövqenin prinsipial bilinməzliyi" },
  { name: "Radioaktiv nümunə (çoxlu atom)", label: "Radioaktiv nümunə (milyardlarla atom)", sub: "Fərdi təsadüf, kollektiv qanunauyğunluq",
    law: "Standart oxunuşda indeterministik", pred: "Statistik olaraq dəqiqdir", src: "—" },
  { name: "Tək atomun parçalanma anı", label: "Tək atomun parçalanma anı", sub: "Standart oxunuşda; interpretasiyadan asılıdır",
    law: "Standart oxunuşda indeterministik", pred: "Mümkün deyil", src: "Ontik təsadüf (interpretasiyadan asılı)" },
];
export const CELLS = ["Laplas idealı", "Statistik qanunauyğunluq", "Deterministik, lakin proqnozsuz", "Ontik təsadüf"];
// row: predictable (0) or not (1); column: deterministic laws (0) or not (1)
export const cellOf = (s) => (/mümkün deyil/i.test(s.pred) ? 2 : 0) + (/^Deterministik/.test(s.law) ? 0 : 1);
export const decayCurve = (t, T) => 2 ** (-t / T);
export function lorenz(_t, [x, y, z]) { return [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z]; }

const N0 = 400, HALF = 2, LOOP = 10, LDT = 0.008;

export default function mount(el, opts = {}) {
  let seed = +opts.seed || 14, rnd, decays, chaos, atom, play = !reducedMotion(), pick = null, T = 0, clock = 0;
  const ui = frame(el, {
    title: "Determinizm və proqnozlaşdırıla bilənlik müstəqil oxlardır",
    tag: "Alət 1.4 · Şəkil 1",
    question: "1.4-ün əsas fikri: determinizm (qanunların özü necədir) və proqnozlaşdırıla bilənlik (biz nəyi qabaqcadan deyə bilirik) ayrı suallardır. Sütunlar qanunun növünü, sətirlər proqnozun mümkün olub-olmadığını göstərir; 1.4-dəki cədvəlin beş sistemi dörd xanaya paylanır.",
    ask: [
      ["Deterministik, amma proqnozsuz ola bilərmi?", "Birinci istiqamət: deterministik, lakin proqnozlaşdırıla bilməyən sistemlər mövcuddur.", "1.4", "2"],
      ["Təsadüfi, amma proqnozlaşdırılan ola bilərmi?", "İkinci istiqamət: indeterministik, lakin statistik baxımdan dəqiq proqnozlaşdırılan sistemlər də mövcuddur.", "1.4", "1"],
      ["Bu iki ox nəyi ayırır?", "Determinizm dünyanın necə olduğu (ontologiya), proqnozlaşdırıla bilənlik isə bizim nə bilə biləcəyimiz (epistemologiya) haqqındadır; bu iki xassə bir-birindən müstəqildir.", "1.4"],
    ],
    onmark: (m) => { pick = m == null ? null : +m; q.select(pick); card(); },
    legend: [
      ["l", "deterministik qanun və ya onun proqnozu"],
      ["b", "təsadüfi hadisə: atomun parçalanması"],
    ],
    result: "Dörd xananın hər birində real nümunə var: planetlər həm deterministikdir, həm proqnozlaşdırılır; Lorenz atmosferi deterministikdir, amma uzunmüddətli proqnoz mümkün deyil; çoxlu atomlu nümunə (standart oxunuşda indeterministik) statistik olaraq dəqiq proqnozlaşdırılır, tək atomun parçalanma anı isə heç proqnozlaşdırılmır. Deməli, proqnozun olub-olmamasından determinizm barədə birbaşa nəticə çıxarmaq olmaz.",
  });
  ui.body.style.display = "block";
  const q = quad({ cols: ["deterministik qanunlar", "indeterministik qanunlar"], rows: ["proqnoz mümkündür", "proqnoz mümkün deyil"],
    label: "Determinizm × proqnozlaşdırıla bilənlik", pick: (i) => { pick = pick === i ? null : i; q.select(pick); card(); } });
  const cvs = q.cells.map((c, i) => {
    const cv = h("canvas", { role: "img", "aria-label": ["Planet orbiti", "N(t) əyrisi", "İki Lorenz trayektoriyası", "Tək atom"][i] });
    const items = SYSTEMS.filter((s) => cellOf(s) === i);
    c.append(h("h4", {}, CELLS[i]), cv, h("ul", {}, items.map((s) => h("li", { class: i % 2 ? "db" : "dl" }, s.label, h("small", {}, s.sub)))));
    return cv;
  });
  const info = h("div", { class: "card note", "aria-live": "polite", style: "margin-top:1rem" });
  ui.body.append(q.el, info);
  const playB = button(play ? "Dayan" : "Başlat", () => { play = !play; playB.textContent = play ? "Dayan" : "Başlat"; life.kick(); });
  ui.controls.append(playB);
  ui.more.append(h("div", { class: "controls" }, button("Yenidən", () => { seed = (Math.random() * 1e9) | 0; reset(); })));

  function reset() {
    rnd = mulberry32(seed); T = 0;
    decays = Array.from({ length: N0 }, () => (-HALF / Math.LN2) * Math.log(1 - rnd()));
    let a = [1, 1, 1];
    for (let i = 0; i < 2500; i++) a = rk4(lorenz, 0, a, LDT); // settle on the attractor
    chaos = { a, b: [a[0] + 1e-6, a[1], a[2]], ta: [], tb: [], t: 0 };
    atom = { t: 0, life: life0(), past: [] };
    if (!play) { T = LOOP; for (let i = 0; i < 2600; i++) stepChaos(); for (let k = 0; k < 14; k++) atom.past.push(life0()); }
    draw(); life && life.kick();
  }
  const life0 = () => (-HALF / Math.LN2) * Math.log(1 - rnd());
  function stepChaos() {
    chaos.a = rk4(lorenz, 0, chaos.a, LDT); chaos.b = rk4(lorenz, 0, chaos.b, LDT); chaos.t += LDT;
    chaos.ta.push([chaos.a[0], chaos.a[2]]); chaos.tb.push([chaos.b[0], chaos.b[2]]);
    if (chaos.ta.length > 700) { chaos.ta.shift(); chaos.tb.shift(); }
  }

  function card() {
    info.replaceChildren();
    if (pick == null) {
      info.append(h("p", { style: "margin:0" }, "Determinizm dünyanın necə olduğu (ontologiya), proqnozlaşdırıla bilənlik isə bizim nə bilə biləcəyimiz (epistemologiya) haqqındadır; bu iki xassə bir-birindən müstəqildir."));
      return;
    }
    info.append(h("b", {}, CELLS[pick]));
    for (const s of SYSTEMS.filter((x) => cellOf(x) === pick)) {
      info.append(h("p", { style: "margin:.7rem 0 0;color:var(--ink)" }, s.name),
        h("div", { class: "kv" }, [["Qanunların xarakteri", s.law], ["Proqnoz", s.pred], ["Proqnozlaşdırılmazlığın mənbəyi", s.src]]
          .map(([k, v]) => h("div", {}, h("span", {}, k), v))));
    }
  }

  function drawOrbit(t) {
    const { g, w, h: H } = fit(cvs[0]), e = 0.55, a = Math.min(w * 0.36, H * 0.5), b = a * Math.sqrt(1 - e * e);
    const cx = w / 2 - a * e * 0.4, cy = H / 2 - 7; // Sun at the focus (cx + ae), Kepler: M = E − e·sin E
    const M = (2 * Math.PI * clock) / 5; let E = M;
    for (let k = 0; k < 6; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const px = cx + a * Math.cos(E), py = cy - b * Math.sin(E);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.laplas; g.lineWidth = 1; g.beginPath(); g.ellipse(cx, cy, a, b, 0, 0, 7); g.stroke();
    g.fillStyle = t.ink; g.beginPath(); g.arc(cx + a * e, cy, 3.5, 0, 7); g.fill();
    g.fillStyle = t.laplas; g.beginPath(); g.arc(px, py, 4.5, 0, 7); g.fill();
    g.strokeStyle = t.laplas; g.beginPath(); g.arc(px, py, 8, 0, 7); g.stroke();
    g.font = `500 11px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("○ proqnoz = ● hərəkət", 2, H - 3);
  }
  function drawDecay(t) {
    const { g, w, h: H } = fit(cvs[1]), L = 4, R = w - 4, Tp = 6, B = H - 14;
    const X = (s) => L + (s / LOOP) * (R - L), Y = (f) => B - f * (B - Tp);
    g.clearRect(0, 0, w, H);
    g.strokeStyle = t.rule; g.lineWidth = 1; g.beginPath(); g.moveTo(L, Tp); g.lineTo(L, B); g.lineTo(R, B); g.stroke();
    g.strokeStyle = t.laplas; g.beginPath();
    for (let s = 0; s <= LOOP; s += 0.1) { const y = Y(decayCurve(s, HALF)); s ? g.lineTo(X(s), y) : g.moveTo(X(s), y); }
    g.stroke();
    g.fillStyle = t.born;
    for (let s = 0; s <= Math.min(T, LOOP); s += 0.25) { const n = decays.filter((d) => d > s).length; g.beginPath(); g.arc(X(s), Y(n / N0), 1.8, 0, 7); g.fill(); }
    g.font = `500 11px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "end"; g.fillText("N(t), " + N0 + " atom", R, Tp + 8); g.textAlign = "start";
  }
  function drawChaos(t) {
    const { g, w, h: H } = fit(cvs[2]), X = (x) => w / 2 + (x / 21) * (w / 2 - 4), Y = (z) => H - 2 - ((z - 4) / 46) * (H - 14);
    g.clearRect(0, 0, w, H);
    const tr = (pts, col, dash) => { g.strokeStyle = col; g.setLineDash(dash); g.lineWidth = 1; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z)))); g.stroke(); g.setLineDash([]); };
    tr(chaos.tb, t.ink3, [3, 3]); tr(chaos.ta, t.laplas, []);
    g.font = `500 11px ${t.mono}`; g.fillStyle = t.ink3; g.fillText("Δ₀ = 10⁻⁶", 2, 10);
  }
  function drawAtom(t) {
    const { g, w, h: H } = fit(cvs[3]), cx = w / 2, cy = H * 0.36, L = 6, R = w - 6, ax = H - 16, span = 8;
    g.clearRect(0, 0, w, H);
    const gone = atom.t >= atom.life, since = atom.t - atom.life;
    if (gone) {
      g.strokeStyle = t.born; g.globalAlpha = Math.max(0, 1 - since / 0.8); g.beginPath(); g.arc(cx, cy, 8 + since * 40, 0, 7); g.stroke(); g.globalAlpha = 1;
      g.strokeStyle = t.ink3; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.stroke();
    } else { g.fillStyle = t.born; g.beginPath(); g.arc(cx, cy, 8, 0, 7); g.fill(); }
    g.font = `500 11px ${t.mono}`; g.fillStyle = t.ink3; g.textAlign = "center";
    g.fillText(gone ? "parçalandı" : "nə vaxt?", cx, cy + 22); g.textAlign = "start";
    g.strokeStyle = t.rule; g.beginPath(); g.moveTo(L, ax); g.lineTo(R, ax); g.stroke();
    g.fillStyle = t.born;
    for (const p of atom.past) { const x = L + (Math.min(p, span) / span) * (R - L); g.beginPath(); g.arc(x, ax - 4, 2.2, 0, 7); g.fill(); }
    g.fillStyle = t.ink3; g.fillText("0", L, H - 3); g.textAlign = "end"; g.fillText(span + " s", R, H - 3); g.textAlign = "start";
  }

  function draw() { const t = theme(el); drawOrbit(t); drawDecay(t); drawChaos(t); drawAtom(t); }

  const life = lifecycle(el, draw, (dt) => {
    if (!play) return "stop";
    clock += dt; T += dt; if (T > LOOP + 1.5) T = 0;
    for (let i = 0, n = Math.round((dt * 1.6) / LDT); i < n; i++) stepChaos();
    if (chaos.t > 40) { const a = chaos.a; chaos = { a, b: [a[0] + 1e-6, a[1], a[2]], ta: [], tb: [], t: 0 }; }
    atom.t += dt;
    if (atom.t > atom.life + 0.9) { atom.past.push(atom.life); if (atom.past.length > 24) atom.past.shift(); atom.t = 0; atom.life = life0(); }
  });
  reset(); card();
  return { destroy: () => life.stop() };
}
