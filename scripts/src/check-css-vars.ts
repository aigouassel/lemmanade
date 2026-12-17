/*
 * Fails when a CSS custom property is used but defined nowhere.
 *
 * CSS never reports an unknown variable: `font-size: var(--text-tittle)` is silently dropped
 * and the element falls back to an inherited value. Neither tsc nor the tests see it, so this
 * script does.
 *
 *   Defined:  `--name:` in any CSS file (tokens.css, or a local property of a CSS Module).
 *   Used:     `var(--name)` in CSS, TS and TSX, and the string literals "--name" of TS/TSX
 *             (the foundations stories name tokens that way, for TokenValue), which may
 *             also be a prefix completed in code ("--color-warn" → --color-warn-bg).
 *   Skipped:  `var(--name, fallback)`: a fallback makes the variable optional on purpose.
 *
 * Run: pnpm check:css-vars (Node runs the TypeScript directly).
 */
import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = join(import.meta.dirname, "../..");
const SOURCES = ["packages/ui/src", "apps/web/src"];

/** `var(--name)`: must be defined. A string literal may also be a prefix the code completes. */
type Use = { name: string; file: string; line: number; prefixAllowed: boolean };

function listFiles(dir: string): string[] {
  return readdirSync(join(ROOT, dir), { recursive: true, encoding: "utf8" })
    .filter((path) => /\.(css|tsx?)$/.test(path))
    .map((path) => join(dir, path));
}

function lineOf(text: string, index: number): number {
  let line = 1;
  for (let i = 0; i < index; i++) if (text.charCodeAt(i) === 10) line++;
  return line;
}

const defined = new Set<string>();
const used: Use[] = [];

for (const file of SOURCES.flatMap(listFiles)) {
  const text = readFileSync(join(ROOT, file), "utf8");
  const isCss = file.endsWith(".css");

  if (isCss) {
    for (const match of text.matchAll(/(--[a-z0-9-]+)\s*:/g)) defined.add(match[1]!);
  }

  // A `var(` not followed by a fallback comma. `\s*\)` keeps `var(--a , b)` out as well.
  for (const match of text.matchAll(/var\(\s*(--[a-z0-9-]+)\s*\)/g)) {
    used.push({ name: match[1]!, file, line: lineOf(text, match.index), prefixAllowed: false });
  }

  if (!isCss) {
    for (const match of text.matchAll(/["'`](--[a-z0-9-]+)["'`]/g)) {
      used.push({ name: match[1]!, file, line: lineOf(text, match.index), prefixAllowed: true });
    }
  }
}

// "--color-warn" in Colors.stories.tsx is completed into `var(${prefix}-bg)`: a string is valid
// as a prefix when some token starts with `<name>-`. A misspelt prefix still matches nothing.
const isPrefix = (name: string) => [...defined].some((token) => token.startsWith(`${name}-`));
const missing = used.filter((use) => !defined.has(use.name) && !(use.prefixAllowed && isPrefix(use.name)));

if (missing.length > 0) {
  console.error(`${missing.length} CSS variable(s) used but never defined:\n`);
  for (const { name, file, line } of missing) console.error(`  ${relative(ROOT, join(ROOT, file))}:${line}  ${name}`);
  console.error("\nDefine the token in packages/ui/src/styles/tokens.css, or fix the name.");
  process.exit(1);
}

console.log(`CSS variables: ${used.length} uses, ${defined.size} definitions, none missing.`);
