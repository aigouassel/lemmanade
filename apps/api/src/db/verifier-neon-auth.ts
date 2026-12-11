/**
 * Prérequis de `pnpm db:migrate` : Neon Auth doit être activé sur la branche visée.
 * La migration 0002 pose une clé étrangère vers `neon_auth.user`, schéma créé par Neon
 * à l'activation de l'auth. Sans lui, la migration échouerait avec une erreur SQL obscure :
 * on vérifie avant, avec un message qui dit quoi faire.
 */
import postgres from "postgres";

const url = process.env.DATABASE_URL;
if (!url) {
  console.error("DATABASE_URL manquant (voir apps/api/.env.example)");
  process.exit(1);
}

const sql = postgres(url, { max: 1 });
try {
  const [ligne] = await sql<{ present: boolean }[]>`select to_regclass('neon_auth."user"') is not null as present`;
  if (!ligne?.present) {
    const { hostname, pathname } = new URL(url);
    console.error(
      [
        `✗ Neon Auth n'est pas activé sur la base visée (${hostname}${pathname}).`,
        "  La migration 0002 référence neon_auth.user : active d'abord l'auth sur cette branche",
        "  (Console Neon → Auth → Enable, ou outil MCP provision_neon_auth), puis relance db:migrate.",
      ].join("\n"),
    );
    process.exitCode = 1;
  } else {
    console.log("✓ Neon Auth présent sur la branche : migrations autorisées.");
  }
} finally {
  await sql.end();
}
