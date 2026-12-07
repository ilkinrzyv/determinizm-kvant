// Home: the eight steps as one route. The law line runs through all steps; from step 3 on a growing cloud of
// probability dots surrounds it ("deterministic core, probabilistic shell"). opts: {links:[8 urls], titles:[8]}.
import { mulberry32 } from "./lib/core.js";

const NS = "http://www.w3.org/2000/svg";
const DEFAULT = ["Anlayışlar", "Tarix", "Formalizm", "Ölçmə problemi", "Bell teoremi", "İnterpretasiyalar", "Fəlsəfi nəticələr", "Müzakirə"];

export default function mount(el, opts = {}) {
  const titles = opts.titles || DEFAULT;
  const links = opts.links || [];
  const wrap = document.createElement("div");
  wrap.style.cssText = "overflow-x:auto;-webkit-overflow-scrolling:touch";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 1000 230");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Səkkiz addımın marşrutu");
  svg.style.cssText = "width:100%;min-width:760px;height:auto;display:block;overflow:visible";
  wrap.append(svg);
  el.replaceChildren(wrap);
  const X = (i) => 60 + i * (880 / 7), Y = (i) => 112 + Math.sin(i * 0.9) * 28;
  const at = (t) => { const i = Math.min(6.999, t * 7), k = Math.floor(i), f = i - k, s = f * f * (3 - 2 * f); return [X(k) + (X(k + 1) - X(k)) * f, Y(k) + (Y(k + 1) - Y(k)) * s]; };
  let d = "";
  for (let t = 0; t <= 1.0001; t += 0.004) { const [x, y] = at(t); d += (d ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
  const rnd = mulberry32(3);
  let dots = "";
  for (let n = 0; n < 900; n++) {
    const t = 2 / 7 + rnd() * (5 / 7), spread = 4 + (t - 2 / 7) * 70, [x, y] = at(t), u = (rnd() + rnd() + rnd() - 1.5) / 1.5;
    dots += `<circle cx="${x.toFixed(1)}" cy="${(y + u * spread).toFixed(1)}" r="1.1" opacity="${(0.25 + 0.5 * rnd()).toFixed(2)}"/>`;
  }
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const nodes = titles.map((s, i) => {
    const inner = `<circle cx="${X(i)}" cy="${Y(i)}" r="7" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.2"/>
      <text x="${X(i)}" y="${Y(i) - 44}" text-anchor="middle" font-family="var(--font-label)" font-size="11" fill="var(--ink-3)" letter-spacing=".06em">${String(i + 1).padStart(2, "0")}</text>
      <text x="${X(i)}" y="${Y(i) + (i % 2 ? -22 : 34)}" text-anchor="middle" font-family="var(--font-display)" font-size="15" fill="var(--ink)">${esc(s)}</text>`;
    return links[i] ? `<a href="${links[i]}" class="route-node">${inner}</a>` : `<g>${inner}</g>`;
  }).join("");
  svg.innerHTML = `<style>.route-node:hover circle,.route-node:focus circle{fill:var(--ink)}</style>
    <path d="${d}" fill="none" stroke="var(--laplas)" stroke-width="1.4"/><g fill="var(--born)">${dots}</g>${nodes}`;
  const note = document.createElement("div");
  note.className = "k";
  note.style.cssText = "display:flex;justify-content:space-between;flex-wrap:wrap;gap:.3rem;margin-top:.4rem";
  note.innerHTML = "<span>Xətt: qanunlar</span><span>Nöqtələr: ehtimal · 3-cü addımdan sonra ikisi birlikdə</span>";
  el.append(note);
  return { destroy() {} };
}
