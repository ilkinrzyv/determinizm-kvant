---
paths: ["build/build_site.py", "build/app.*", "build/bilik.js", "build/sw.template.js", "build/katex_render.mjs"]
---
# Site build (book/ → docs/)

- `build_site.py`: pandoc (`--katex`) per book file → BeautifulSoup. Two passes: collect section ids (`s-3-4`,
  `s-C-1`, `s-A`) for all pages, then enrich each page: math (one Node call for all formulas), figures, tool slots
  (`<figure class="sim-slot" data-sim data-opts>`), videos (`figure.vid`, files copied from `book/video/`),
  citations, glossary terms, cross-refs, bibliography ids.
- Citations: `Name (YYYY)` or `(Latin Name, YYYY)` → the `13-edebiyyat.md` entry with that year, preferring entries
  whose "→ Mətndə:" lists the current section, then name similarity (Azerbaijani transliteration, `norm()`). The
  first mention per page gets a margin note (`aside.side.ref`), later ones link to `edebiyyat.html#ref-N`.
- Glossary: Əlavə A table; first mention per page → `a.term` + `aside.side.term`. Stems drop a final possessive
  (-sı/-si) so inflected forms match.
- Bələdçi (guide, `build/bilik.js`, loaded on first use: «Axtar» in the top bar, the cover's «Sual ver», or `/`):
  offline search that shows only the owner's text. The build gives every paragraph, list item and table row an id
  (`b1`, `b2`, … per page) and writes `docs/bilik.json` (blocks with their section, Əlavə C questions and question
  titles, step 8's seven claims, the glossary); results link to the paragraph, which `:target` highlights. Ranking:
  BM25 over folded word prefixes (ə→e, ö→o, …: works without Azerbaijani letters); "5.3" / "C.2" jump to the section.
  Tests: `build/test/bilik.test.mjs` (needs a build). Never add generated answers: quote the text, link the place.
- Notes are floats in the right margin (Tufte-style) above 1100 px; below that they are hidden. A tap on a term or
  citation never moves the page (app.js prevents the jump to `#n-…`): wide screens light up the margin note, narrow
  ones open a copy of it in a bottom sheet (`.note-sheet`). `:target` still opens a note reached by a direct link.
- Pages: `index.html` (cover plate `sims/lovhe.js`, route `sims/marsrut.js`, full TOC), one page per book file,
  slugs in `PAGES`. `app.js`: theme (localStorage `dikv-theme`), TOC drawer, progress bar, resume (`dikv-last`),
  lazy tool mounting, service worker + "Yeni versiya" notice. `sw.js` precaches every file in `docs/` (videos too)
  except `img/`, and answers `<video>` byte-range requests from the cache with 206 (`partial()`).
- «Düsturu izah et» (`izah_boxes`, content.md): under the formula only a small control; `app.js` opens the
  explanation in its own panel (`.izah-panel`: right on wide screens, bottom sheet ≤ 640 px) with the formula cloned
  on top, so it never runs into the text. Without JS the `<details>` opens in place on a plate.
- Figures 1–4: a tool with `figure: N` takes the figure's place on screen; the docx PNG stays after it as
  `figure.print-only` (lazy, hidden on screen, not precached), so print shows the picture instead of the tool card.
