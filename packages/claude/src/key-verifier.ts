import Anthropic from "@anthropic-ai/sdk";
import type { KeyVerdict, KeyVerifier } from "@lemmanade/domain/account";

export type { KeyVerdict };
/** Checks a key against Anthropic: the domain's KeyVerifier port. */
export type VerifyAnthropicKey = KeyVerifier;

/**
 * Verifies a key with `GET /v1/models` (`models.list`): an authenticated call that uses no
 * tokens, so checking a key costs its owner nothing.
 * - 401 / 403 → "rejected": wrong, revoked, or not allowed to use the API.
 * - anything else (429, 5xx, network, timeout) → "unavailable": we can't tell, so we don't save.
 *
 * `fetch` is injectable so tests can simulate Anthropic's answers offline.
 */
export function anthropicKeyVerifier(options: { fetch?: typeof fetch } = {}): VerifyAnthropicKey {
  return async (key) => {
    // `apiKey` given explicitly: the SDK then ignores ANTHROPIC_* environment credentials.
    const client = new Anthropic({ apiKey: key, maxRetries: 1, timeout: 10_000, ...options });
    try {
      await client.models.list({ limit: 1 });
      return "valid";
    } catch (e) {
      if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return "rejected";
      return "unavailable";
    }
  };
}
