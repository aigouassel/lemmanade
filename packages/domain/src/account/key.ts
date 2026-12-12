/*
 * The user's own Anthropic key (BYOK). The domain never sees it encrypted: sealing and
 * opening it is the repository's job, so the encryption scheme stays an infrastructure choice.
 */

/** What the user may see of their key: never the key itself, only its last four characters. */
export type KeyStatus = { present: false } | { present: true; lastFour: string; verifiedAt: Date };

/** What Anthropic says of a key, asked without spending tokens. */
export type KeyVerdict = "valid" | "rejected" | "unavailable";

/** Checks a key against Anthropic (an adapter: `@lemmanade/claude` in production). */
export type KeyVerifier = (key: string) => Promise<KeyVerdict>;

/** The users' keys, stored encrypted. */
export interface AnthropicKeyRepository {
  status(userId: string): Promise<KeyStatus>;
  /** Stores the key, replacing the previous one, as verified now. */
  save(userId: string, key: string): Promise<void>;
  remove(userId: string): Promise<void>;
  /** The key in clear, for calls to Anthropic on the user's behalf. `undefined` if none is saved. */
  load(userId: string): Promise<string | undefined>;
}

/**
 * Replaces the user's key with a new one, verified first: an unverified key is never
 * stored. The new status, or why the key was refused.
 */
export async function replaceKey(
  keys: AnthropicKeyRepository,
  verify: KeyVerifier,
  userId: string,
  key: string,
): Promise<KeyStatus | Exclude<KeyVerdict, "valid">> {
  const verdict = await verify(key);
  if (verdict !== "valid") return verdict;
  await keys.save(userId, key);
  return keys.status(userId);
}
