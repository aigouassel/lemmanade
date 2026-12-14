// Entry of the library build made for /design-sync: tokens and base styles, then every export.
// The fonts are left out on purpose: they ship as files through cfg.extraFonts.
import "../packages/ui/src/styles/tokens.css";
import "../packages/ui/src/styles/base.css";

export * from "../packages/ui/src/index.ts";
