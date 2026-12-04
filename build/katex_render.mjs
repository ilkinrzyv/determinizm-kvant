// Pre-render math at build time: reads [{tex, display}] JSON from argv[2], writes [html] JSON to argv[3].
// Called by build_site.py; the site then needs only KaTeX's CSS and fonts, no runtime JS.
import { readFileSync, writeFileSync } from "node:fs";
import katex from "katex";

const items = JSON.parse(readFileSync(process.argv[2], "utf8"));
let errors = 0;
const out = items.map(({ tex, display }) => {
  try {
    return katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: "ignore" });
  } catch (e) {
    errors++;
    console.error("KaTeX:", e.message, "\n  in:", tex.slice(0, 120));
    return katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: "ignore" });
  }
});
writeFileSync(process.argv[3], JSON.stringify(out));
console.log(`katex ${items.length} formulas, errors ${errors}`);
