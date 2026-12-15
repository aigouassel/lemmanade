/**
 * Deploys the `bank` function to a Neon branch with the Neon CLI, which bundles the source.
 *   pnpm --filter @terramath/functions deploy:dev     (reads .env.dev)
 *   pnpm --filter @terramath/functions deploy:main    (reads .env.main)
 * The variables of the deployment come from that file: they are never written in the repository.
 */
import { spawnSync } from "node:child_process";

const PROJECT_ID = "silent-moon-78621261";
const VARIABLES = ["DATABASE_URL", "WRITER_KEY", "VERIFIER_KEY", "TICKET_SECRET"];

const branch = process.argv[2];
if (branch !== "dev" && branch !== "main") {
  console.error("Usage: node scripts/deploy.mjs <dev|main>");
  process.exit(1);
}

try {
  process.loadEnvFile(`.env.${branch}`);
} catch {
  console.error(`Missing apps/functions/.env.${branch} (see .env.example).`);
  process.exit(1);
}
const missing = VARIABLES.filter((name) => !process.env[name]);
if (missing.length > 0) {
  console.error(`Missing in .env.${branch}: ${missing.join(", ")}`);
  process.exit(1);
}

const { status, error } = spawnSync(
  "neon",
  [
    "functions",
    "deploy",
    "bank",
    "--src",
    "bank/index.ts",
    "--project-id",
    PROJECT_ID,
    "--branch",
    branch,
    ...VARIABLES.flatMap((name) => ["--env", `${name}=${process.env[name]}`]),
  ],
  { stdio: "inherit" },
);
if (error) console.error(`Could not run the Neon CLI (\`brew install neonctl\`, then \`neon auth\`): ${error.message}`);
process.exit(status ?? 1);
