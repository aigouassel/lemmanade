import { Hono } from "hono";
import { authentification, CompteInconnu, type AuthEnv, type VerifierToken } from "./auth.ts";
import type { Db } from "./db/client.ts";
import { utilisateur } from "./db/schema.ts";
import { listerRegistre } from "./quiz/repository.ts";

/** SQLSTATE 23503 : ici, `utilisateur.id` absent de `neon_auth.user`. Drizzle enveloppe l'erreur du driver dans `cause`. */
function violationCleEtrangere(e: unknown): boolean {
  const cause = e instanceof Error && "cause" in e ? e.cause : e;
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23503";
}

/**
 * Construit l'application sans effet de bord (ni port, ni connexion ouverte ici) :
 * les dépendances sont injectées, ce qui permet de la tester avec `app.request(...)`.
 */
export function creerApp(deps: { db: Db; verifierToken: VerifierToken; ping: () => Promise<unknown> }) {
  const app = new Hono<AuthEnv>().basePath("/api");

  app.get("/health", async (c) => {
    await deps.ping();
    return c.json({ ok: true, db: true });
  });

  const authentifie = authentification(deps.verifierToken, async (id) => {
    try {
      // Idempotent : no-op si le profil existe déjà (un aller-retour, sans verrou).
      await deps.db.insert(utilisateur).values({ id }).onConflictDoNothing();
    } catch (e) {
      if (violationCleEtrangere(e)) throw new CompteInconnu();
      throw e;
    }
  });

  app.get("/quizzes", authentifie, async (c) => c.json(await listerRegistre(deps.db, c.get("identite").utilisateurId)));

  return app;
}
