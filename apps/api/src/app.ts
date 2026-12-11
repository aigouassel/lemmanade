import { ANTHROPIC_KEY_ERRORS, AnthropicKeyInput } from "@lemmanade/shared";
import { Hono } from "hono";
import { bodyLimit } from "hono/body-limit";
import { authenticate, UnknownAccountError, type AuthEnv, type VerifyToken } from "./auth.ts";
import type { Keyring } from "./byok/keyring.ts";
import { deleteAnthropicKey, getAnthropicKeyStatus, saveAnthropicKey } from "./byok/repository.ts";
import type { VerifyAnthropicKey } from "./byok/verify-anthropic-key.ts";
import type { Db } from "./db/client.ts";
import { userProfile } from "./db/schema.ts";
import { listRegistry } from "./quiz/repository.ts";

/** SQLSTATE 23503: here, `user_profile.id` missing from `neon_auth.user`. Drizzle wraps the driver error in `cause`. */
function isForeignKeyViolation(e: unknown): boolean {
  const cause = e instanceof Error && "cause" in e ? e.cause : e;
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23503";
}

export type AppDeps = {
  db: Db;
  verifyToken: VerifyToken;
  ping: () => Promise<unknown>;
  keyring: Keyring;
  verifyAnthropicKey: VerifyAnthropicKey;
};

/**
 * Builds the app without side effects (no port, no connection opened here):
 * dependencies are injected, so it can be tested with `app.request(...)`.
 */
export function createApp(deps: AppDeps) {
  const app = new Hono<AuthEnv>().basePath("/api");

  app.get("/health", async (c) => {
    await deps.ping();
    return c.json({ ok: true, db: true });
  });

  const authenticated = authenticate(deps.verifyToken, async (id) => {
    try {
      // Idempotent: a no-op when the profile already exists (one round trip, no lock).
      await deps.db.insert(userProfile).values({ id }).onConflictDoNothing();
    } catch (e) {
      if (isForeignKeyViolation(e)) throw new UnknownAccountError();
      throw e;
    }
  });

  app.get("/quizzes", authenticated, async (c) => c.json(await listRegistry(deps.db, c.get("identity").userId)));

  // BYOK: the key is never sent back, only its status and a masked hint.
  app.get("/anthropic-key", authenticated, async (c) =>
    c.json(await getAnthropicKeyStatus(deps.db, c.get("identity").userId)),
  );

  app.put(
    "/anthropic-key",
    authenticated,
    // An API key is ~100 bytes: refuse anything big before parsing it.
    bodyLimit({ maxSize: 4 * 1024, onError: (c) => c.json({ error: ANTHROPIC_KEY_ERRORS.invalidFormat }, 413) }),
    async (c) => {
      const parsed = AnthropicKeyInput.safeParse(await c.req.json().catch(() => null));
      if (!parsed.success) return c.json({ error: ANTHROPIC_KEY_ERRORS.invalidFormat }, 400);

      // Verify before saving: an unverified key is never stored.
      const verdict = await deps.verifyAnthropicKey(parsed.data.key);
      if (verdict === "rejected") return c.json({ error: ANTHROPIC_KEY_ERRORS.rejected }, 422);
      if (verdict === "unavailable") return c.json({ error: ANTHROPIC_KEY_ERRORS.unavailable }, 503);

      const { userId } = c.get("identity");
      await saveAnthropicKey(deps.db, deps.keyring, userId, parsed.data.key);
      return c.json(await getAnthropicKeyStatus(deps.db, userId));
    },
  );

  app.delete("/anthropic-key", authenticated, async (c) => {
    await deleteAnthropicKey(deps.db, c.get("identity").userId);
    return c.body(null, 204);
  });

  return app;
}
