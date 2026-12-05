---
paths: ["build/build_site.py", "build/app.*", "build/sw.template.js", "build/katex_render.mjs"]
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
- Notes are floats in the right margin (Tufte-style) above 1100 px; below that they are hidden and open with
  `:target` when the term or citation is tapped.
- Pages: `index.html` (cover plate `sims/lovhe.js`, route `sims/marsrut.js`, full TOC), one page per book file,
  slugs in `PAGES`. `app.js`: theme (localStorage `dikv-theme`), TOC drawer, progress bar, resume (`dikv-last`),
  lazy tool mounting, service worker + "Yeni versiya" notice. `sw.js` precaches every file in `docs/` (videos too)
  and answers `<video>` byte-range requests from the cache with 206 (`partial()`).
