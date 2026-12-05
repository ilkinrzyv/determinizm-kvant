// The book's own fonts (vendored in ../fonts by `npm run vendor` in build/), bundled straight from there:
// same families, subsets and unicode ranges as design/tokens.css, so Azerbaijani letters (ə, ı, İ, ş, ğ) render.
import { loadFont } from "@remotion/fonts";
import frauncesLatin from "../../fonts/fraunces-latin-full-normal.woff2";
import frauncesExt from "../../fonts/fraunces-latin-ext-full-normal.woff2";
import newsLatin from "../../fonts/newsreader-latin-opsz-normal.woff2";
import newsExt from "../../fonts/newsreader-latin-ext-opsz-normal.woff2";
import newsLatinItalic from "../../fonts/newsreader-latin-opsz-italic.woff2";
import newsExtItalic from "../../fonts/newsreader-latin-ext-opsz-italic.woff2";
import monoLatin from "../../fonts/jetbrains-mono-latin-wght-normal.woff2";
import monoExt from "../../fonts/jetbrains-mono-latin-ext-wght-normal.woff2";
// Greek (ψ) is not in the vendored subsets: take it from KaTeX's math italic, as the book's formulas do.
import katexMath from "../../libs/katex-0.16.22/fonts/KaTeX_Math-Italic.woff2";

const LATIN =
  "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const EXT =
  "U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

// loadFont() holds the render (delayRender) until each face is ready.
loadFont({ family: "Fraunces", url: frauncesLatin, weight: "100 900", unicodeRange: LATIN });
loadFont({ family: "Fraunces", url: frauncesExt, weight: "100 900", unicodeRange: EXT });
loadFont({ family: "Newsreader", url: newsLatin, weight: "200 800", unicodeRange: LATIN });
loadFont({ family: "Newsreader", url: newsExt, weight: "200 800", unicodeRange: EXT });
loadFont({ family: "Newsreader", url: newsLatinItalic, weight: "200 800", style: "italic", unicodeRange: LATIN });
loadFont({ family: "Newsreader", url: newsExtItalic, weight: "200 800", style: "italic", unicodeRange: EXT });
loadFont({ family: "JetBrains Mono", url: monoLatin, weight: "100 800", unicodeRange: LATIN });
loadFont({ family: "JetBrains Mono", url: monoExt, weight: "100 800", unicodeRange: EXT });
loadFont({ family: "KaTeX_Math", url: katexMath, style: "normal", unicodeRange: "U+0370-03FF" });

/** Font stacks: the book's family, then KaTeX for ψ. */
export const SERIF = '"Newsreader", "KaTeX_Math", Georgia, serif';
export const DISPLAY = '"Fraunces", "KaTeX_Math", Georgia, serif';
export const MONO = '"JetBrains Mono", "KaTeX_Math", monospace';
