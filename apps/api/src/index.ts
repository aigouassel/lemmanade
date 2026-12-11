import { serve } from "@hono/node-server";
import { createApp } from "./app.ts";
import { neonAuthVerifier } from "./auth.ts";
import { createKeyring } from "./byok/keyring.ts";
import { anthropicKeyVerifier } from "./byok/verify-anthropic-key.ts";
import { db, sqlClient } from "./db/client.ts";
import { env } from "./env.ts";

const app = createApp({
  db,
  verifyToken: neonAuthVerifier(env.NEON_AUTH_URL),
  ping: () => sqlClient`select 1`,
  keyring: createKeyring(env.BYOK_MASTER_KEYS),
  verifyAnthropicKey: anthropicKeyVerifier(),
});

const server = serve({ fetch: app.fetch, port: env.PORT }, (info) => {
  console.log(`lemmanade api → http://localhost:${info.port}/api`);
});

// Close the Postgres pool cleanly (useful with `tsx watch`, which restarts often).
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, () => {
    server.close();
    void sqlClient.end({ timeout: 5 }).finally(() => process.exit(0));
  });
}
