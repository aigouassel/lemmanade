import { maskAnthropicKey, type AnthropicKeyStatus } from "@lemmanade/shared";
import { eq, sql } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { anthropicKey } from "../db/schema.ts";
import type { Keyring } from "./keyring.ts";

export async function getAnthropicKeyStatus(db: Db, userId: string): Promise<AnthropicKeyStatus> {
  const [row] = await db
    .select({ lastFour: anthropicKey.lastFour, verifiedAt: anthropicKey.verifiedAt })
    .from(anthropicKey)
    .where(eq(anthropicKey.userId, userId));
  if (!row) return { present: false };
  return { present: true, hint: maskAnthropicKey(row.lastFour), verifiedAt: row.verifiedAt.toISOString() };
}

/** Encrypts and stores a verified key, replacing the previous one. The user id is the AAD. */
export async function saveAnthropicKey(db: Db, keyring: Keyring, userId: string, key: string): Promise<void> {
  const sealed = keyring.seal(key, userId);
  const values = { ...sealed, lastFour: key.slice(-4), verifiedAt: new Date() };
  await db
    .insert(anthropicKey)
    .values({ userId, ...values })
    .onConflictDoUpdate({ target: anthropicKey.userId, set: { ...values, updatedAt: sql`now()` } });
}

export async function deleteAnthropicKey(db: Db, userId: string): Promise<void> {
  await db.delete(anthropicKey).where(eq(anthropicKey.userId, userId));
}

/** Decrypts a user's key, for calls to Anthropic on their behalf. `undefined` if none is saved. */
export async function loadAnthropicKey(db: Db, keyring: Keyring, userId: string): Promise<string | undefined> {
  const [row] = await db.select().from(anthropicKey).where(eq(anthropicKey.userId, userId));
  return row ? keyring.open(row, userId) : undefined;
}
