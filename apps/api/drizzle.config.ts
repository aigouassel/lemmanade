import { defineConfig } from "drizzle-kit";

process.loadEnvFile(".env");

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Missing DATABASE_URL (see apps/api/.env.example)");

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
  strict: true,
  verbose: true,
});
