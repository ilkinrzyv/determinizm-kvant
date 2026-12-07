// 4.3 — Maudlin's trilemma (replaces figure 2). Text from book/05-addim4-olcme.md §4.3.
// Check: rejecting A → de Broglie–Bohm (deterministic), B → GRW/CSL (indeterministic), C → Everett (globally
// deterministic): two of three exits are deterministic, as the figure caption states.
import { h, theme, lifecycle } from "./lib/core.js";
import { frame, button } from "./lib/ui.js";

export const CLAIMS = {
  A: ["Tamlıq", "dalğa funksiyası sistemin bütün fiziki xassələrini təsvir edir"],
  B: ["Xəttilik", "dalğa funksiyası həmişə xətti Şrödinger tənliyi ilə təkamül edir"],
  C: ["Müəyyənlik", "ölçmələrin həmişə tək, müəyyən nəticəsi olur"],
};
export const EXITS = {
  A: { theory: "De Broyl–Bom nəzəriyyəsi", det: "Deterministik", tone: "l",
    text: "Dalğa funksiyasına əlavə dəyişənlər — məsələn, hissəciklərin dəqiq mövqeləri — qəbul olunur. Nəticə de Broyl–Bom nəzəriyyəsidir və o, deterministikdir." },
  B: { theory: "GRW və CSL", det: "İndeterministik", tone: "b",
    text: "Şrödinger tənliyinə real, təsadüfi kollaps mexanizmi əlavə olunur. Nəticə GRW və CSL nəzəriyyələridir və onlar indeterministikdir." },
  C: { theory: "Everett interpretasiyası", det: "Qlobal deterministik", tone: "l",
    text: "Bütün nəticələr reallaşır, dünya budaqlanır. Nəticə Everett interpretasiyasıdır və o, qlobal səviyyədə deterministikdir." },
  K: { theory: "Kopenhagen interpretasiyası", det: "Trilemmanı kənara qoyur", tone: "",
    text: "Kopenhagen interpretasiyası trilemmanı “ölçmə” anlayışını ilkin, təhlil olunmayan anlayış kimi qəbul etməklə kənara qoyur. Con Bell (1990) bunu tənqid edərək “ölçmə” sözünün fundamental fizikanın dilindən çıxarılmasını tələb edirdi: fundamental nəzəriyyə ölçmənin nə olduğunu özü izah etməlidir." },
};

const NS = "http://www.w3.org/2000/svg";
const s = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

export default function mount(el) {
  let pick = null;
  const ui = frame(el, {
    title: "Modlinin trilemması: hansından imtina edirsiniz?",
    tag: "Alət 4.3 · Şəkil 2",
    question: "Modlinin trilemması (4.3): üç iddia — A (tamlıq), B (xəttilik), C (müəyyənlik) — birlikdə doğru ola bilməz, ona görə ölçmə probleminin hər həlli onlardan birini rədd edir. Alət hansı imtinanın hansı nəzəriyyəyə apardığını və o nəzəriyyənin deterministik olub-olmadığını göstərir.",
    ask: [
      ["Üç iddia nədir?", "Tim Modlin (Tim Maudlin, 1995) ölçmə problemini üç iddianın uyğunsuzluğu kimi formalaşdırmışdır", "4.3"],
      ["Determinizm nədən asılıdır?", "Hər ardıcıl interpretasiya onlardan birini rədd etməlidir və determinizm sualının cavabı məhz hansının rədd edildiyindən asılıdır.", "4.3"],
      ["Bell nə tələb edirdi?", "fundamental nəzəriyyə ölçmənin nə olduğunu özü izah etməlidir.", "4.3"],
    ],
    view: {
      options: [
        ["0", "Üç iddia", "Üç iddia birlikdə doğru ola bilməz: hər ardıcıl interpretasiya onlardan birini rədd etməlidir. Üçbucağın küncünə toxunaraq da seçə bilərsiniz."],
        ["A", "A-dan imtina", "Tamlıqdan imtina: dalğa funksiyasına əlavə dəyişənlər, məsələn hissəciklərin dəqiq mövqeləri, qəbul olunur. Nəticə de Broyl–Bom nəzəriyyəsidir və o, deterministikdir."],
        ["B", "B-dən imtina", "Xəttilikdən imtina: Şrödinger tənliyinə real, təsadüfi kollaps mexanizmi əlavə olunur. Nəticə GRW və CSL nəzəriyyələridir və onlar indeterministikdir."],
        ["C", "C-dən imtina", "Müəyyənlikdən imtina: bütün nəticələr reallaşır, dünya budaqlanır. Nəticə Everett interpretasiyasıdır və o, qlobal səviyyədə deterministikdir."],
        ["K", "Kopenhagen", "Kopenhagen trilemmanı “ölçmə” anlayışını ilkin, təhlil olunmayan anlayış kimi qəbul etməklə kənara qoyur."],
      ],
      value: "0", story: 7,
      onchange: (v) => set(v === "0" ? null : v),
    },
    legend: [
      ["l", "deterministik nəzəriyyə"],
      ["b", "indeterministik nəzəriyyə"],
    ],
    result: "A-dan imtina de Broyl–Bom nəzəriyyəsinə (deterministik), B-dən imtina GRW və CSL-ə (indeterministik), C-dən imtina Everett interpretasiyasına (qlobal deterministik) aparır: üç çıxışdan ikisi deterministikdir. Determinizmin taleyi məhz hansı fərziyyədən imtina edildiyindən asılıdır.",
  });
  const svg = s("svg", { viewBox: "0 0 600 420", role: "img", "aria-label": "Üç iddianın üçbucağı" });
  ui.body.append(svg);

  const P = { A: [300, 100], B: [92, 336], C: [508, 336] };
  function set(k) { pick = k; draw(); }

  function draw() {
    const t = theme(el);
    svg.replaceChildren();
    const edge = (a, b) => {
      const kept = pick && pick !== "K" && a !== pick && b !== pick;
      svg.append(s("line", { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], stroke: kept ? t.laplas : t.rule,
        "stroke-width": kept ? 2.5 : 1.2, "stroke-dasharray": pick === "K" ? "4 5" : "" }));
    };
    edge("A", "B"); edge("B", "C"); edge("A", "C");
    svg.append(s("text", { x: 300, y: 262, "text-anchor": "middle", fill: t.ink2, "font-family": t.display, "font-size": 21, "font-style": "italic" },
      pick && pick !== "K" ? "qalan iki iddia saxlanır" : "üçü birlikdə doğru ola bilməz"));
    for (const k of ["A", "B", "C"]) {
      const [x, y] = P[k], off = pick === k, ex = EXITS[k];
      const g = s("g", { tabindex: 0, role: "button", "aria-pressed": String(off), "aria-label": `${CLAIMS[k][0]} iddiasından imtina et`, style: "cursor:pointer" });
      g.addEventListener("click", () => ui.view.set(pick === k ? "0" : k));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ui.view.set(pick === k ? "0" : k); } });
      g.append(s("circle", { cx: x, cy: y, r: 34, fill: off ? t.paper : t.paper2, stroke: off ? t.born : t.ink, "stroke-width": off ? 2 : 1.2 }));
      g.append(s("text", { x, y: y + 7, "text-anchor": "middle", fill: off ? t.born : t.ink, "font-family": t.display, "font-size": 28 }, k));
      if (off) g.append(s("path", { d: `M${x - 20} ${y - 20}L${x + 20} ${y + 20}`, stroke: t.born, "stroke-width": 2 }));
      const ly = k === "A" ? y - 44 : y + 50, ty = k === "A" ? ly - 20 : ly + 18;
      g.append(s("text", { x, y: ly, "text-anchor": "middle", fill: t.ink, "font-family": t.mono, "font-size": 18, "letter-spacing": "1" }, CLAIMS[k][0].toLocaleUpperCase("az")));
      if (pick === k) g.append(s("text", { x: k === "B" ? x - 40 : k === "C" ? x + 40 : x, y: ty, "text-anchor": k === "B" ? "start" : k === "C" ? "end" : "middle", fill: ex.tone === "b" ? t.born : t.laplas, "font-family": t.mono, "font-size": 16 }, "→ " + ex.theory));
      svg.append(g);
    }
  }
  const life = lifecycle(el, draw);
  draw();
  return { destroy: () => life.stop() };
}
