# Determinizm və indeterminizm (kvant) — notes for Claude

The owner's master's dissertation, "Kvant fizikası işığında determinizm və indeterminizm: addım-addım fəlsəfi
təhlil" (Azerbaijani), turned into an illustrated, interactive reading site. Public repo
`ilkinrzyv/determinizm-kvant`; GitHub Pages from `main`, folder `/docs` (planned). The full text is public by the
owner's decision. Same build model as the owner's other books (`ilkinrzyv/dovlet-qullugu`: markdown → Python build →
framework-free JS, offline PWA), but its **own look**: it must not resemble the Dövlət Qulluğu or QA books.

## Layout

- `source/*.docx`: the owner's original. Never edit, never read (40k+ tokens): use `book/`.
- `book/NN-*.md`: the text, one file per step (`02-addim1-…` … `09-addim8-…`, appendices, `13-edebiyyat.md`).
  Made once by `python build/split_docx.py` (rerun only for a new docx: it overwrites `book/`).
- `book/img/`: the 4 figures from the docx; each is to be replaced by an interactive version in `sims/`.
- `sims/<name>.js`: one interactive tool per file (contract in `.claude/rules/sims.md`); shared helpers in
  `sims/lib/` (`core.js`: PRNG, number format, canvas, lifecycle, RK4; `ui.js`: figure chrome), chrome CSS
  `sims/sim.css`. `sims/index.html` is the gallery (`?only=chsh` for one tool).
- `design/`: `tokens.css` (fonts, colours, base — shared), `konsept.html`, and `aletler.md` — the list of all ~40
  illustrations/tools with status. Read `aletler.md` to pick the next tool; mark ✓ when one is done.
- `build/`: scripts and `package.json` (KaTeX, fonts via npm). `libs/`, `fonts/`, `docs/`: vendored or built.

## Check

```bash
cd build && npm test          # physics checks for every tool (build/test/physics.test.mjs)
python -m http.server 8765    # from the repo root; then /sims/ and /design/konsept.html (launch config "site")
```

Details load by themselves when a matching file is opened (`.claude/rules/`): `content.md` (book format, math,
figures, references), `sims.md` (tool contract), `design.md` (look and tokens).

## Saving tokens

- Read one `book/` file (or one `##` section of it) at a time; `12-elave-c.md` and `13-edebiyyat.md` are 35/25 KB:
  Grep them. Find a section with `grep -n '^#' book/*.md`.
- `docs/`, `libs/`, `fonts/`, `build/node_modules/` are denied in `.claude/settings.json` and skipped by `.ignore`.
- Keep every JS file small (one tool per file, under ~300 lines); no single giant `app.js`.
- Reuse the owner's PWA pieces from `../Dövlət Qulluğu/build/` (`pwa.js`, `sw.template.js`, `build_pwa.py`) instead of
  rewriting them; read only the part you adapt.
- Do searches yourself; no subagents unless the owner asks.

## Rules

- Reader-facing text is Azerbaijani (Latin script); keep the owner's wording. Change the dissertation's text only when
  the owner asks; typo fixes are fine but list them.
- Physics must be right: a tool must reproduce the numbers the text states (CHSH S ≤ 2 and 2√2 ≈ 2,83, Born |α|²,
  Δx·Δp ≥ ħ/2, experiment years). Never invent references; cite only `13-edebiyyat.md`.
- Offline-first: no CDN at runtime; libraries and fonts are vendored.
- Windows: use `python`, not `python3`; scripts reconfigure stdout to UTF-8.
- Commit and push finished work to `main` (the owner's standing preference on their other books); say what was not
  verified.
