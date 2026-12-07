---
paths: ["design/**", "build/*.css", "build/app.js", "sims/**"]
---
# Look: "the plate" (v1, 2026-12-07; replaced concept v0 `design/konsept.html`, whose fonts are no longer vendored)

Idea: a scientific plate of Laplace's time. The thesis ("deterministic core, probabilistic shell") is drawn with the two
techniques such plates used: the engraved line and stipple.
- **Laplas** = solid thin lines in `--laplas` (Prussian blue `#1E4A86`): laws, ψ, trajectories; on the page, sources
  (citations, cross-refs; reference notes hang on a solid line). **Born** = dots in `--born` (carmine `#B3173F`):
  measurement outcomes, chance; on the page, terms (dotted underline, dotted margin rule). The step map shows a clean
  line for steps 1–2 and line + growing dot cloud from 3 on.
- Colour belongs to those two layers only. Everything else is ink (`--ink`, iron-gall black) on plate paper
  (`--paper` `#F8F8F5`: neutral, never cream). Dark mode is an inked plate (`#15181D`), light-blue lines, pink dots.
- Type: Libre Bodoni (display; the Didone of Laplace's era. Bodoni Moda was tried and lacks ə/Ə) + Literata (text,
  optical sizing). Labels and tool numbers use the text face (`--font-label`): italic, sentence case, lining figures.
  No monospace, no tracked capitals, no pills (radius 3px), no gradients, no "→" on buttons, no eyebrow labels over
  headings. All fonts vendored in `fonts/` via `npm run vendor`.
- Stipple (`.stip` in `build/app.css`): an outline in `--laplas` + a carmine copy masked by dot tiles
  `design/stipple-{a,b,c}.svg` (seeded jittered grids, 36/44/52 px). Density `d0` (solid line only) … `d3`. Chapter
  numerals: steps 1–2 `d0`, 3–4 `d1`, 5–6 `d2`, 7–8 `d3`, appendices `d1` (`chapter_page` in `build_site.py`). The cover
  is a plain title page: "Determinizm" roman, a small italic "və", "indeterminizm" in Bodoni italic, all in ink (owner's
  decision 2026-12-07: no stipple word, no two-slit plate on the cover).
- A reader's aid (the «Düsturu izah et» panel and its button) sits on its own surface, `--aid` (pale blue-grey; dark
  `#232E3D`), never the page's colour, so it cannot be read as the dissertation's text; its formula sits on `--paper`.
- A tool is a plate (`figure.sim`): a `--paper-2` field inside a plate mark (`--plate-edge` line, `--plate-hi` bevel).
- Layout: one text column (`--measure` 38rem) + a margin column (15rem) for sidenotes; tools and videos span both.
- Not like the owner's other books: no app shell, no sidebar of cards, no quiz look.
- `video/` uses the same fonts and palette; `book/video/*.mp4` still show v0 until re-rendered.
- Planned: defence mode (`P`: each `##` section becomes a slide with its tool), position chooser.
