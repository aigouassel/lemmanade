import type { AnthropicKeyRepository } from "../repositories/anthropic-key-repository.ts";
import type { AnthropicKey } from "../value-objects/anthropic-key.ts";
import type { KeyStatus, KeyVerdict, KeyVerifier } from "../types.ts";

/**
 * Replaces the user's key with a new one, verified first: an unverified key is never
 * stored. The new status, or why the key was refused.
 */
export async function replaceKey(
  keys: AnthropicKeyRepository,
  verify: KeyVerifier,
  userId: string,
  key: AnthropicKey,
): Promise<KeyStatus | Exclude<KeyVerdict, "valid">> {
  const verdict = await verify(key.reveal());
  if (verdict !== "valid") return verdict;
  await keys.save(userId, key);
  return keys.status(userId);
}
