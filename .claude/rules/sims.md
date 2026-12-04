---
paths: ["sims/**"]
---
# sims/ contract

- One tool per file `sims/<name>.js`, ES module, no dependencies: `export default function mount(el, opts)`
  draws into `el` and returns `{ destroy() }`. `opts` = the `key: value` lines of the ```` ```sim <name> ```` block.
- Canvas 2D or inline SVG. Respect `devicePixelRatio`, resize with `ResizeObserver`, pause `requestAnimationFrame`
  when off-screen (`IntersectionObserver`) and under `prefers-reduced-motion` (show the end state + a play button).
- Colours only from CSS variables (`getComputedStyle(el).getPropertyValue('--laplas')` etc.) so light/dark work.
- Visual grammar: deterministic quantities (ψ, trajectories, laws) are thin `--laplas` lines; outcomes of
  measurements / chance are `--born` dots. A tool shows both layers when the physics has both.
- Labels and numbers in `--font-mono`; Azerbaijani labels; decimal comma (2,83).
- Randomness through a small seeded PRNG (mulberry32) so tests are reproducible; a "yenidən" button reseeds.
- Every tool must reproduce the numbers its section states; note the check in a comment at the top.
- Build with `sims/lib/core.js` (`mulberry32`, `fmt`/`fmtInt`, `theme`, `fit`, `h`, `lifecycle`, `rk4`) and
  `sims/lib/ui.js` (`frame`, `button`, `segmented`, `slider`, `stat`); also `lib/quad.js` (2×2 maps) and `lib/proj3d.js`
  (3D camera, `stroke3d`, drag to turn); do not re-implement them. No DOM access at
  import time: export the model (pure functions) so `build/test/physics.test.mjs` can import it in Node.
- Add a test for the section's numbers, register the tool in `sims/index.html` (`SIMS`), mark it ✓ in
  `design/aletler.md`; check it in the gallery (light, dark, 375 px wide: no horizontal scroll).
