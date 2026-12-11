import { Hono } from "hono";
import { authentification, type AuthEnv, type VerifierToken } from "./auth.ts";
import type { Db } from "./db/client.ts";
import { listerRegistre } from "./quiz/repository.ts";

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

  const authentifie = authentification(deps.db, deps.verifierToken);

  app.get("/quizzes", authentifie, async (c) => c.json(await listerRegistre(deps.db, c.get("identite").utilisateurId)));

  return app;
}
