# Determinizm və indeterminizm (kvant) — notes for Claude

The owner's master's dissertation, "Kvant fizikası işığında determinizm və indeterminizm: addım-addım fəlsəfi
təhlil" (Azerbaijani), turned into an illustrated, interactive reading site. Public repo
`ilkinrzyv/determinizm-kvant`; GitHub Pages from `main`, folder `/docs`: https://ilkinrzyv.github.io/determinizm-kvant/.
The full text is public by the owner's decision. Same build model as the owner's other books
(`ilkinrzyv/dovlet-qullugu`: markdown → Python build → framework-free JS, offline PWA), but its **own look**: it must
not resemble the Dövlət Qulluğu or QA books.

## Build and check

```bash
pip install -r build/requirements.txt ; cd build && npm ci && cd ..
python build/build_site.py    # book/ → docs/ (whole site + sw.js); must end with "errors 0"
cd build && npm test          # physics checks for every tool (build/test/physics.test.mjs)
python build/icons.py         # only to redraw the app icons (build/icons/)
python build/gen_arqument.py  # only after editing step 8's thesis/claims: copies them into sims/arqument.js
python -m http.server 8765    # from the repo root (launch config "site"): /docs/, /sims/, /design/konsept.html
cd video && npm ci && npm run dev   # Remotion Studio on :3123 (launch config "video"); npm run still / render / lint
```

`build_site.py` also prints counts (citations, terms, cross-refs, tools) and every citation it could not link;
check that list after editing `book/`. When testing in a browser, the service worker serves the previous build until
you press "Yenilə" or unregister it (DevTools → Application, or `navigator.serviceWorker.getRegistrations()`).

## Layout

- `source/*.docx`: the owner's original. Never edit, never read (40k+ tokens): use `book/`.
- `book/NN-*.md`: the text, one file per step (`02-addim1-…` … `09-addim8-…`, appendices, `13-edebiyyat.md`),
  plus ```` ```sim name ```` blocks that place the tools. First made by `build/split_docx.py`; do not rerun it (it
  would overwrite `book/` and drop the tool blocks) unless the owner sends a new docx — then re-add the blocks.
- `book/img/`: the 4 figures from the docx; a tool with `figure: N` takes the place of figure N (caption kept).
- `book/video/`: explainer videos rendered from `video/` (mp4 + jpg poster), placed with ```` ```video name ```` blocks.
- `sims/<name>.js`: one interactive tool per file (contract in `.claude/rules/sims.md`); shared helpers in
  `sims/lib/`, chrome CSS `sims/sim.css`, gallery `sims/index.html` (`?only=chsh`).
- `design/`: `tokens.css` (fonts, colours, base — shared), `stipple-*.svg` (dot tiles), `konsept.html` (old v0
  concept), and `aletler.md` — the list of all ~40
  illustrations/tools with status. Read `aletler.md` to pick the next tool; mark ✓ when one is done.
- `build/`: `build_site.py`, `katex_render.mjs` (math pre-rendered at build time), `app.css` / `app.js` (site look
  and behaviour), `sw.template.js`, `icons.py`, `split_docx.py`, `vendor.mjs`, tests.
- `docs/`: built output (committed for Pages). `libs/`, `fonts/`: vendored by `npm run vendor`.
- `video/`: Remotion project (React + TS, own `package.json`), videos/stills in the book's look. Compositions in
  `src/Root.tsx`; one folder per video (`src/iki-yariq/`: pure `model.ts` tested by `npm test`, scenes as
  components); `npm run render:<name>` writes into `book/video/`, then rebuild the site; `src/fonts.ts` imports the woff2 files from `../fonts`
  (that is why `remotion.config.ts` overrides `assetModuleFilename`). Output goes to `video/out/` (git-ignored).
  Remotion's own guidance: the `remotion:*` skills (markup, interactivity, render).

Details load by themselves when a matching file is opened (`.claude/rules/`): `content.md` (book format, math,
figures, references), `sims.md` (tool contract), `design.md` (look and tokens), `app.md` (site build).

## Saving tokens

- Read one `book/` file (or one `##` section of it) at a time; `12-elave-c.md` and `13-edebiyyat.md` are 35/25 KB:
  Grep them. Find a section with `grep -n '^#' book/*.md`.
- `docs/`, `libs/`, `fonts/`, `build/node_modules/`, `video/node_modules/` are denied in `.claude/settings.json` and skipped by `.ignore`:
  check the built site in the browser or through `build_site.py`'s summary, not by reading `docs/`.
- Keep every JS file small (one tool per file, under ~300 lines); no single giant `app.js`.
- Do searches yourself; no subagents unless the owner asks.

## Rules

- Reader-facing text is Azerbaijani (Latin script); keep the owner's wording. Change the dissertation's text only when
  the owner asks; typo fixes are fine but list them. (Display only: "Addım 3.1." headings show as "3.1".)
- Physics must be right: a tool must reproduce the numbers the text states (CHSH S ≤ 2 and 2√2 ≈ 2,83, Born |α|²,
  Δx·Δp ≥ ħ/2, experiment years). Never invent references; cite only `13-edebiyyat.md`.
- Offline-first: no CDN at runtime; libraries and fonts are vendored.
- Never edit `docs/` by hand: change the sources, rebuild, commit `docs/` with the source change.
- Windows: use `python`, not `python3`; scripts reconfigure stdout to UTF-8.
- Commit and push finished work to `main` (the owner's standing preference on their other books); say what was not
  verified.
