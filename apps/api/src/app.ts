import { Hono } from "hono";
import { authenticate, UnknownAccountError, type AuthEnv, type VerifyToken } from "./auth.ts";
import type { Db } from "./db/client.ts";
import { userProfile } from "./db/schema.ts";
import { listRegistry } from "./quiz/repository.ts";

/** SQLSTATE 23503: here, `user_profile.id` missing from `neon_auth.user`. Drizzle wraps the driver error in `cause`. */
function isForeignKeyViolation(e: unknown): boolean {
  const cause = e instanceof Error && "cause" in e ? e.cause : e;
  return typeof cause === "object" && cause !== null && "code" in cause && cause.code === "23503";
}

/**
 * Builds the app without side effects (no port, no connection opened here):
 * dependencies are injected, so it can be tested with `app.request(...)`.
 */
export function createApp(deps: { db: Db; verifyToken: VerifyToken; ping: () => Promise<unknown> }) {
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

  return app;
}
