/*
 * A library build of @terramath/ui, made only for /design-sync: the app consumes the package as
 * TypeScript sources, without a build. Writes packages/ui/dist (git-ignored): index.js, styles.css,
 * then the .d.ts tree. Run from the repo root: node .design-sync/build-lib.mjs
 */
import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const ui = resolve(here, "../packages/ui");
// vite and its React plugin are the design system's own dev dependencies: resolve them from there.
const require = createRequire(resolve(ui, "package.json"));
const load = async (name) => import(pathToFileURL(require.resolve(name)).href);
const { build } = await load("vite");
const react = (await load("@vitejs/plugin-react")).default;

// KaTeX's stylesheet lists each font in three formats and Vite inlines all of them. Only woff2 is
// ever used (every browser a design runs in reads it): keep that one, in a copy next to the entry.
const katexCss = resolve(ui, "node_modules/katex/dist/katex.min.css");
const trimmed = readFileSync(katexCss, "utf8").replace(
  /url\(fonts\/([^)]+\.woff2)\) format\("woff2"\),url\(fonts\/[^)]+\.woff\) format\("woff"\),url\(fonts\/[^)]+\.ttf\) format\("truetype"\)/g,
  'url(../../packages/ui/node_modules/katex/dist/fonts/$1) format("woff2")',
);
mkdirSync(resolve(here, ".cache"), { recursive: true });
writeFileSync(resolve(here, ".cache/katex.css"), trimmed);

await build({
  root: ui,
  configFile: false,
  plugins: [react()],
  build: {
    outDir: resolve(ui, "dist"),
    emptyOutDir: true,
    minify: false,
    lib: { entry: { index: resolve(here, "lib-entry.ts") }, formats: ["es"], cssFileName: "styles" },
    rollupOptions: { external: ["react", "react-dom", "react-dom/client", "react/jsx-runtime"] },
  },
});

// The types, next to the bundle: the converter reads each component's props from them.
execFileSync(resolve(ui, "node_modules/.bin/tsc"), ["-p", resolve(here, "tsconfig.dts.json")], { stdio: "inherit" });

// The sources import each other with their .ts/.tsx extension (allowImportingTsExtensions), and
// tsc keeps it in the declarations. A reader of the built tree needs the emitted name instead.
for (const entry of readdirSync(resolve(ui, "dist"), { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !entry.name.endsWith(".d.ts")) continue;
  const file = resolve(entry.parentPath, entry.name);
  const text = readFileSync(file, "utf8");
  const fixed = text.replace(/(from\s+["'])(\.{1,2}\/[^"']+?)\.tsx?(["'])/g, "$1$2.js$3");
  if (fixed !== text) writeFileSync(file, fixed);
}
