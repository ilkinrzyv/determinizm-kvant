// 4.2 — Schrödinger's cat, read by four interpretations. Text: book/05-addim4-olcme.md §4.2 and the ontology /
// determinism lines of §6.1–6.4. The atom decays with probability p(t) = 1 − 2^(−t/T) (T: half-life).
// Checks: before the box is opened the amplitudes are √(1−p) (alive) and √p (dead); opening gives "dead" with
// frequency p (Copenhagen, GRW), Bohm's hidden decay times give the same frequency while each run is fixed in
// advance; GRW: one particle localises about once per 10¹⁶ s, ~10²³ particles in about 10⁻⁷ s.
import { mulberry32, fmt, fmtInt, theme, fit, h, lifecycle } from "./lib/core.js";
import { frame, button, slider, stat } from "./lib/ui.js";

export const pDead = (t) => 1 - 2 ** -t;
export const grwTime = (n, single = 1e16) => single / n; // seconds
export const hiddenDecay = (rnd) => -Math.log2(1 - rnd()); // Bohm: fixed by the (unknown) initial state, in units of T

export const VIEWS = {
  kop: ["Kopenhagen", "Ölçmə nəticələri fundamental olaraq təsadüfidir. Qutu açılana qədər yalnız ehtimallar var; açılanda nəticə təsadüfən seçilir."],
  bom: ["De Broyl–Bom", "Hissəciklərin həmişə dəqiq mövqeyi var. Pişik qutu açılmadan da ya diri, ya ölüdür; nəticə başlanğıc şərtlərlə müəyyən olunub, sadəcə biz onu bilmirik."],
  eve: ["Everett", "Yalnız universal dalğa funksiyası mövcuddur və o, həmişə Şrödinger tənliyi ilə təkamül edir. Qutu açılanda dünya budaqlanır: bir budaqda pişik diri, digərində ölüdür, hər budaqda müşahidəçi bir nəticə görür."],
  grw: ["GRW", "~10²³ hissəcikdən ibarət makroskopik cisim üçün kollaps təxminən 10⁻⁷ saniyədə baş verir: pişiyin superpozisiyası praktik olaraq yaranan kimi təsadüfən kollaps olur."],
};

export default function mount(el, opts = {}) {
  let view = "kop", t = 1, open = false, rnd = mulberry32(+opts.seed || 10), hidden, res = null, tally = [0, 0];
  const ui = frame(el, {
    title: "Şrödingerin pişiyi, interpretasiyaya görə",
    tag: "Alət 4.2",
    question: "Şrödingerin pişiyi (4.2): pişiyin taleyi radioaktiv atoma bağlıdır və tənliyə görə qutu açılana qədər “diri” və “ölü” hallarının superpozisiyasıdır. Eyni riyaziyyatı dörd interpretasiya fərqli oxuyur: harada həqiqi təsadüf var, harada yalnız bizim bilməməyimiz?",
    ask: [
      ["Şrödinger nəyi göstərmək istəyirdi?", "O, mikroskopik qeyri-müəyyənliyin makroskopik qeyri-müəyyənliyə çevrildiyini və standart formalizmin bu keçidi necə həll etdiyinin aydın olmadığını göstərmək istəyirdi.", "4.2"],
      ["Pişik həqiqətən yarıdiridirmi?", "Şrödingerin məqsədi pişiyin həqiqətən “yarıdiri” olduğunu iddia etmək deyildi.", "4.2"],
      ["Tənlik nə deyir?", "Şrödinger tənliyinə görə bir saatdan sonra sistem “diri pişik” və “ölü pişik” hallarının superpozisiyasıdır.", "4.2"],
    ],
    view: {
      options: Object.entries(VIEWS).map(([k, v]) => [k, v[0], v[1]]),
      value: "kop", story: 8,
      onchange: (v) => { view = v; tally = [0, 0]; close(); },
    },
    legend: [
      ["l", "dalğa funksiyası: diri və ölü hallarının amplitudası (Everett-də budaqlar)"],
      ["b", "radioaktiv atom"],
    ],
    result: "Dörd interpretasiyada da açılışların statistikası eynidir: ölü pişik p(t) tezliyi ilə tapılır. Fərq hekayədədir: Kopenhagendə nəticə açılanda təsadüfən seçilir; Bomda əvvəlcədən müəyyəndir, sadəcə bilinmir; Everettdə hər iki nəticə ayrı budaqlarda baş verir; GRW-də isə superpozisiya təxminən 10⁻⁷ saniyədə öz-özünə təsadüfi kollaps olur.",
  });
  const cv = h("canvas", { style: "height:240px", role: "img", "aria-label": "Qutu, atom və pişik" });
  ui.body.append(cv);
  const sT = slider("t / T", { min: 0, max: 3, step: 0.1, value: t, format: (v) => fmt(v, 1) }, (v) => { t = v; close(); });
  const openB = button("Qutunu aç", () => { open ? close() : doOpen(); });
  ui.controls.append(openB, button("Yenidən hazırla", () => { hidden = hiddenDecay(rnd); close(); }));
  ui.more.append(h("div", { class: "controls" }, sT.el));
  const R = { a: stat("Amplituda: diri / ölü", "l", "√(1 − p) və √p"), p: stat("P(ölü) = p(t)", "l", "p(t) = 1 − 2^(−t/T)"), n: stat("Açılışlar: diri / ölü", "b") };
  ui.readout.append(R.p.el, R.n.el);
  ui.more.append(h("div", { class: "readout" }, R.a.el));

  function close() { open = false; res = null; openB.textContent = "Qutunu aç"; draw(); }
  function doOpen() {
    open = true; openB.textContent = "Bağla";
    res = view === "bom" ? (hidden < t ? 1 : 0) : view === "eve" ? 2 : rnd() < pDead(t) ? 1 : 0;
    if (res < 2) tally[res]++;
    draw();
  }
  function cat(g, th, x, y, s, dead, col, alpha = 1) {
    g.globalAlpha = alpha; g.strokeStyle = col; g.lineWidth = 1.5;
    g.beginPath(); g.ellipse(x, y + s * 0.9, s * 0.9, s * 0.6, 0, 0, 7); g.stroke(); // body
    g.beginPath(); g.arc(x, y, s * 0.55, 0, 7); g.stroke(); // head
    g.beginPath(); g.moveTo(x - s * 0.45, y - s * 0.3); g.lineTo(x - s * 0.35, y - s * 0.85); g.lineTo(x - s * 0.1, y - s * 0.52);
    g.moveTo(x + s * 0.45, y - s * 0.3); g.lineTo(x + s * 0.35, y - s * 0.85); g.lineTo(x + s * 0.1, y - s * 0.52); g.stroke();
    for (const dx of [-0.2, 0.2]) {
      const ex = x + dx * s, ey = y - s * 0.05, e = s * 0.09;
      if (dead) { g.beginPath(); g.moveTo(ex - e, ey - e); g.lineTo(ex + e, ey + e); g.moveTo(ex + e, ey - e); g.lineTo(ex - e, ey + e); g.stroke(); }
      else { g.fillStyle = col; g.beginPath(); g.arc(ex, ey, e * 0.8, 0, 7); g.fill(); }
    }
    g.globalAlpha = 1;
  }
  function draw() {
    const { g, w, h: H } = fit(cv), th = theme(el), p = pDead(t), s = Math.min(34, H * 0.14, w * 0.07), bx = w * 0.06, bw = w * 0.88, by = 18, bh = H - 36;
    g.clearRect(0, 0, w, H);
    g.strokeStyle = th.ink2; g.lineWidth = open ? 1 : 2; g.setLineDash(open ? [4, 4] : []); g.strokeRect(bx, by, bw, bh); g.setLineDash([]);
    g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3; g.fillText(open ? "qutu açıqdır" : "qutu bağlıdır", bx + 6, by - 5);
    // atom
    g.fillStyle = th.born; g.beginPath(); g.arc(bx + 26, by + bh / 2, 7, 0, 7); g.fill();
    g.fillStyle = th.ink3; g.fillText("atom", bx + 12, by + bh / 2 + 22);
    const mid = bx + bw * 0.58, cy = by + bh * 0.38;
    if (!open || view === "eve") {
      const shown = open && view === "eve";
      const alive = Math.sqrt(1 - p), dead = Math.sqrt(p);
      if (view === "bom" || view === "grw") { // already definite inside; we just don't look
        cat(g, th, mid, cy, s, view === "bom" ? hidden < t : false, th.ink3, 0.35);
        g.fillStyle = th.ink2; g.textAlign = "center"; g.font = `500 20px ${th.display}`; g.fillText("?", mid, cy + s * 0.25); g.textAlign = "start";
        g.font = `500 12px ${th.mono}`; g.fillStyle = th.ink3; g.fillText(view === "bom" ? "artıq müəyyəndir, bilinmir" : "artıq kollaps olub", mid - 60, by + bh - 8);
      } else {
        cat(g, th, mid - s * 2.1, cy, s, false, th.laplas, 0.25 + 0.75 * alive * alive);
        cat(g, th, mid + s * 2.1, cy, s, true, th.laplas, 0.25 + 0.75 * dead * dead);
        g.font = `500 12px ${th.mono}`; g.fillStyle = th.laplas; g.textAlign = "center";
        g.fillText(shown ? `budaq ${fmt(1 - p)}` : `${fmt(alive)} · diri`, mid - s * 2.1, by + bh - 8);
        g.fillText(shown ? `budaq ${fmt(p)}` : `${fmt(dead)} · ölü`, mid + s * 2.1, by + bh - 8); g.textAlign = "start";
        if (!shown) { g.fillStyle = th.ink3; g.fillText("+", mid - 3, cy + 4); }
      }
    } else cat(g, th, mid, cy, s * 1.2, res === 1, th.born);
    R.a.set(`${fmt(Math.sqrt(1 - p))} / ${fmt(Math.sqrt(p))}`); R.p.set(fmt(p)); R.n.set(view === "eve" ? "hər ikisi" : `${fmtInt(tally[0])} / ${fmtInt(tally[1])}`);
  }
  hidden = hiddenDecay(rnd);
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
