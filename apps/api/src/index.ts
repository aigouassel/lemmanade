import { serve } from "@hono/node-server";
import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { createMiddleware } from "hono/factory";
import { db, sqlClient } from "./db/client.ts";
import { utilisateur } from "./db/schema.ts";
import { env } from "./env.ts";
import { listerRegistre } from "./quiz/repository.ts";

type AppEnv = { Variables: { utilisateurId: string } };

/**
 * TEMPORAIRE — en attendant l'authentification : toutes les requêtes agissent au nom de
 * l'utilisateur de dev (DEV_UTILISATEUR_EMAIL). Sera remplacé par la session réelle.
 */
const utilisateurDeDev = createMiddleware<AppEnv>(async (c, next) => {
  const [u] = await db.select({ id: utilisateur.id }).from(utilisateur).where(eq(utilisateur.email, env.DEV_UTILISATEUR_EMAIL));
  if (!u) return c.json({ erreur: `Utilisateur ${env.DEV_UTILISATEUR_EMAIL} introuvable : lancer pnpm db:seed` }, 500);
  c.set("utilisateurId", u.id);
  await next();
});

const app = new Hono<AppEnv>().basePath("/api");

app.get("/health", async (c) => {
  await sqlClient`select 1`;
  return c.json({ ok: true, db: true });
});

app.get("/quizzes", utilisateurDeDev, async (c) => c.json(await listerRegistre(db, c.get("utilisateurId"))));

const server = serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`lemmanade api → http://localhost:${info.port}/api`);
});

// Ferme proprement le pool Postgres (utile avec `tsx watch` qui redémarre souvent).
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close();
    void sqlClient.end({ timeout: 5 }).finally(() => process.exit(0));
  });
}
