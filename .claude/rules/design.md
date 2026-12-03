---
paths: ["design/**", "build/*.css", "build/app.js", "sims/**"]
---
# Look (concept v0, `design/konsept.html`, awaiting the owner's approval)

Idea: the thesis itself — "deterministic core, probabilistic shell" — is the visual grammar.
- Two layers everywhere: **Laplas** = thin lines in `--laplas` (laws, ψ, trajectories); **Born** = dots in `--born`
  (measurement outcomes, chance). The step map shows a clean line for steps 1–2 and line + growing dot cloud from 3 on.
- Paper-and-ink scholarly page (warm `--paper`, `--ink`); dark mode is a "night lab" (`#0E1013`), not an inverted page.
- Type: Fraunces (display; `"SOFT" 100, "WONK" 1` at large sizes), Newsreader (text, optical sizing), JetBrains Mono
  (labels, numbers, controls: uppercase, tracked). All vendored in `fonts/` via `npm run vendor`.
- Layout: one text column (`--measure` 38rem) + a margin column (15rem) for sidenotes (terms, references, "bax: 6.2"
  previews); below 980px the notes go inline. Figures/tools may span both (`.wide`).
- Chapter opener: a large Fraunces numeral filled half `--laplas`, half `--born`.
- Not like the owner's other books: no app shell, no sidebar of cards, no quiz look.
- Planned: defence mode (`P`: each `##` section becomes a slide with its tool), argument map for step 8, position
  chooser, offline PWA.
