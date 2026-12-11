import { serve } from "@hono/node-server";
import { creerApp } from "./app.ts";
import { verificateurNeonAuth } from "./auth.ts";
import { db, sqlClient } from "./db/client.ts";
import { env } from "./env.ts";

const app = creerApp({
  db,
  verifierToken: verificateurNeonAuth(env.NEON_AUTH_URL),
  ping: () => sqlClient`select 1`,
});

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
