// Copy runtime libraries and fonts from node_modules into libs/ and fonts/ (committed, offline).
//   cd build && npm run vendor
import { cpSync, mkdirSync, readdirSync, rmSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const nm = join(here, "node_modules");
const root = join(here, "..");

// KaTeX: js, css, woff2 fonts only
const kv = JSON.parse(readFileSync(join(nm, "katex/package.json"))).version;
const kdst = join(root, "libs", `katex-${kv}`);
rmSync(join(root, "libs"), { recursive: true, force: true });
mkdirSync(join(kdst, "fonts"), { recursive: true });
for (const f of ["katex.min.js", "katex.min.css"]) cpSync(join(nm, "katex/dist", f), join(kdst, f));
for (const f of readdirSync(join(nm, "katex/dist/fonts")).filter((f) => f.endsWith(".woff2")))
  cpSync(join(nm, "katex/dist/fonts", f), join(kdst, "fonts", f));
console.log(`libs/katex-${kv}`);

// Fonts: latin + latin-ext subsets (Azerbaijani ə needs latin-ext), variable weight
const FONTS = {
  "@fontsource-variable/fraunces": /^fraunces-latin(-ext)?-full-(normal|italic)\.woff2$/,
  "@fontsource-variable/newsreader": /^newsreader-latin(-ext)?-opsz-(normal|italic)\.woff2$/,
  "@fontsource-variable/jetbrains-mono": /^jetbrains-mono-latin(-ext)?-wght-normal\.woff2$/,
};
rmSync(join(root, "fonts"), { recursive: true, force: true });
mkdirSync(join(root, "fonts"), { recursive: true });
for (const [pkg, re] of Object.entries(FONTS)) {
  const dir = join(nm, pkg, "files");
  const files = readdirSync(dir).filter((f) => re.test(f));
  for (const f of files) cpSync(join(dir, f), join(root, "fonts", f));
  console.log(pkg, files);
}
