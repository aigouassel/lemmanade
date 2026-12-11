/**
 * Prerequisite of `pnpm db:migrate`: Neon Auth must be enabled on the target branch.
 * Migration 0002 adds a foreign key to `neon_auth.user`, a schema Neon creates when auth is
 * enabled. Without it the migration would fail with an obscure SQL error: check first, with
 * a message that says what to do.
 */
import postgres from "postgres";

// Same target as drizzle.config.ts: `DB_TARGET=main` aims at the main branch.
const variable = process.env.DB_TARGET === "main" ? "MAIN_DATABASE_URL" : "DATABASE_URL";
const url = process.env[variable];
if (!url) {
  console.error(`Missing ${variable} (see apps/api/.env.example)`);
  process.exit(1);
}

const sql = postgres(url, { max: 1 });
try {
  const [row] = await sql<{ present: boolean }[]>`select to_regclass('neon_auth."user"') is not null as present`;
  if (!row?.present) {
    const { hostname, pathname } = new URL(url);
    console.error(
      [
        `✗ Neon Auth is not enabled on the target database (${hostname}${pathname}).`,
        "  Migration 0002 references neon_auth.user: enable auth on this branch first",
        "  (Neon Console → Auth → Enable, or the provision_neon_auth MCP tool), then run db:migrate again.",
      ].join("\n"),
    );
    process.exitCode = 1;
  } else {
    console.log("✓ Neon Auth found on the branch: migrations allowed.");
  }
} finally {
  await sql.end();
}
