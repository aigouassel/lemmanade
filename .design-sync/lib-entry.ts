// Entry of the library build made for /design-sync: tokens and base styles, then every export.
// The fonts are left out on purpose: they ship as files through cfg.extraFonts.
import "../packages/ui/src/styles/tokens.css";
import "../packages/ui/src/styles/base.css";
// Not part of the DS (which does not load KaTeX): the stories of the quiz composites render formulas
// with it, and a preview page loads only the bundle's stylesheet. Without these rules every
// formula shows twice (the HTML and its hidden MathML twin).
import "./.cache/katex.css"; // written by build-lib.mjs: katex.min.css with woff2 fonts only

export * from "../packages/ui/src/index.ts";
