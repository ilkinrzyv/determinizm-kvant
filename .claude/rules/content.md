---
paths: ["book/**", "build/split_docx.py"]
---
# book/ format

- Pandoc Markdown from `build/split_docx.py`. One `#` per file (the step), `##` = numbered section (`## 3.4. …` or
  `## Addım 3.4. …` as in the docx). Keep section numbers: the text cross-references them ("bax: 6.2").
- Math: `$…$` inline, `$$…$$` display, rendered with KaTeX (`\hslash`, `\left\langle … \middle| … \right\rangle`
  work). Plain Unicode (ψ, ħ, ↑) in running text stays as the owner wrote it.
- Tables: pipe tables. Figures: `::::: figure` div with `![caption](img/fig-….png)` and a `::: caption` div.
- Interactive tool in the text: a fenced block on its own line, ```` ```sim chsh ```` with optional `key: value`
  lines (see `sims.md`). Place it right after the paragraph it illustrates; never replace the owner's text with it.
- Explainer video: ```` ```video iki-yariq ```` with `caption:` and `label:` lines → `book/video/iki-yariq.mp4` +
  `.jpg` poster, rendered from `video/` (Remotion: `cd video && npm run render:iki-yariq && npm run poster:iki-yariq`).
  It goes before the tool it introduces.
- References: author–year in the text, full entries in `13-edebiyyat.md` (grouped by `##`). The app links
  "Bell (1964)" style mentions to entries; do not add entries that are not in the owner's list.
- Glossary: `11-elaveler.md` → "Əlavə A" pipe table (Azərbaycan — İngilis); the app turns first mentions into
  tooltips.
