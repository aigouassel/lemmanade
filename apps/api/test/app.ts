import { randomBytes } from "node:crypto";
import { createApp, type AppDeps } from "../src/app.ts";
import { createKeyring } from "../src/byok/keyring.ts";
import type { Db } from "../src/db/client.ts";
import type { createTestIssuer } from "./jwt.ts";

/** A throwaway master key: tests never touch the real BYOK_MASTER_KEYS. */
export const testKeyring = createKeyring(`1:${randomBytes(32).toString("base64")}`);

/**
 * The real app wired for tests: a transaction as database, locally signed JWTs, and a fake
 * Anthropic verifier (no network, no real key). Override any dependency per test.
 */
export function createTestApp(
  tx: Db,
  issuer: Awaited<ReturnType<typeof createTestIssuer>>,
  overrides: Partial<AppDeps> = {},
) {
  return createApp({
    db: tx,
    verifyToken: issuer.verify,
    ping: async () => {},
    keyring: testKeyring,
    verifyAnthropicKey: async () => "valid",
    ...overrides,
  });
}
