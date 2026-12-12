import type { AnthropicKeyRepository } from "@lemmanade/domain/account";
import { eq, sql } from "drizzle-orm";
import type { Keyring } from "../../byok/keyring.ts";
import type { Db } from "../../db/client.ts";
import { anthropicKey } from "../../db/schema.ts";

/**
 * The users' Anthropic keys in Postgres, sealed with the keyring (AES-256-GCM, the user id as
 * additional data: a sealed key copied onto another user's row does not open).
 */
export function drizzleAnthropicKeyRepository(db: Db, keyring: Keyring): AnthropicKeyRepository {
  return {
    async status(userId) {
      const [row] = await db
        .select({ lastFour: anthropicKey.lastFour, verifiedAt: anthropicKey.verifiedAt })
        .from(anthropicKey)
        .where(eq(anthropicKey.userId, userId));
      return row ? { present: true, ...row } : { present: false };
    },

    async save(userId, key) {
      const sealed = keyring.seal(key, userId);
      const values = { ...sealed, lastFour: key.slice(-4), verifiedAt: new Date() };
      await db
        .insert(anthropicKey)
        .values({ userId, ...values })
        .onConflictDoUpdate({ target: anthropicKey.userId, set: { ...values, updatedAt: sql`now()` } });
    },

    async remove(userId) {
      await db.delete(anthropicKey).where(eq(anthropicKey.userId, userId));
    },

    async load(userId) {
      const [row] = await db.select().from(anthropicKey).where(eq(anthropicKey.userId, userId));
      return row ? keyring.open(row, userId) : undefined;
    },
  };
}
