import { defineConfig } from "drizzle-kit";

// One .env for the database: the API's (see apps/api/.env.example).
process.loadEnvFile("../../apps/api/.env");

// `DB_TARGET=main` (as in `pnpm db:migrate:main`) aims at the main branch instead of dev.
const variable = process.env.DB_TARGET === "main" ? "MAIN_DATABASE_URL" : "DATABASE_URL";
const url = process.env[variable];
if (!url) throw new Error(`Missing ${variable} (see apps/api/.env.example)`);

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
  strict: true,
  verbose: true,
});
