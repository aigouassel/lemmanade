import { AnthropicKey, type AnthropicKeyRepository, type KeyStatus } from "@terramath/domain/account";
import { eq, sql } from "drizzle-orm";
import type { Keyring } from "../../byok/keyring.ts";
import type { Db } from "../../db/client.ts";
import { anthropicKey } from "../../db/schema.ts";

/**
 * The users' Anthropic keys in Postgres, sealed with the keyring (AES-256-GCM, the user id as
 * additional data: a sealed key copied onto another user's row does not open).
 */
export class DrizzleAnthropicKeyRepository implements AnthropicKeyRepository {
  constructor(
    private readonly db: Db,
    private readonly keyring: Keyring,
  ) {}

  async status(userId: string): Promise<KeyStatus> {
    const [row] = await this.db
      .select({ lastFour: anthropicKey.lastFour, verifiedAt: anthropicKey.verifiedAt })
      .from(anthropicKey)
      .where(eq(anthropicKey.userId, userId));
    return row ? { present: true, ...row } : { present: false };
  }

  async save(userId: string, key: AnthropicKey): Promise<void> {
    const sealed = this.keyring.seal(key.reveal(), userId);
    const values = { ...sealed, lastFour: key.lastFour, verifiedAt: new Date() };
    await this.db
      .insert(anthropicKey)
      .values({ userId, ...values })
      .onConflictDoUpdate({ target: anthropicKey.userId, set: { ...values, updatedAt: sql`now()` } });
  }

  async remove(userId: string): Promise<void> {
    await this.db.delete(anthropicKey).where(eq(anthropicKey.userId, userId));
  }

  async load(userId: string): Promise<AnthropicKey | undefined> {
    const [row] = await this.db.select().from(anthropicKey).where(eq(anthropicKey.userId, userId));
    return row ? AnthropicKey.restore(this.keyring.open(row, userId)) : undefined;
  }
}
