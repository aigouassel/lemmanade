/**
 * Bundles the `bank` function the way the Neon CLI does when it deploys, to check it without
 * deploying: one ESM file for Node 24, every dependency inside.
 *   pnpm --filter @terramath/functions build    (writes dist/bank/index.mjs)
 */
import { build } from "esbuild";

// Some bundled dependencies are CommonJS: in an ES module they still need `require`,
// `__filename` and `__dirname`, which Node only defines for CommonJS.
const commonJsGlobals = [
  'import { createRequire as ___createRequire } from "module";',
  'import { fileURLToPath as ___fileURLToPath } from "url";',
  'import { dirname as ___dirname } from "path";',
  "const require = ___createRequire(import.meta.url);",
  "const __filename = ___fileURLToPath(import.meta.url);",
  "const __dirname = ___dirname(__filename);",
].join("\n");

await build({
  entryPoints: ["src/index.ts"],
  outfile: "dist/bank/index.mjs",
  bundle: true,
  platform: "node",
  target: "node24",
  format: "esm",
  banner: { js: commonJsGlobals },
  logLevel: "info",
});
