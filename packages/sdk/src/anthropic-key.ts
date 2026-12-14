import { ANTHROPIC_KEY_PATTERN } from "@terramath/domain/account";
import { z } from "zod";

/*
 * BYOK contract: the user brings their own Anthropic API key.
 * The API never sends the key back, not even to its owner: only a masked hint.
 */

/** Body of `PUT /api/anthropic-key`. Format check only; validity is checked against Anthropic. */
export const AnthropicKeyInput = z.object({
  key: z
    .string()
    .trim()
    .regex(ANTHROPIC_KEY_PATTERN),
});
export type AnthropicKeyInput = z.infer<typeof AnthropicKeyInput>;

/** Response of `GET`/`PUT /api/anthropic-key`. */
export const AnthropicKeyStatus = z.discriminatedUnion("present", [
  z.object({ present: z.literal(false) }),
  z.object({
    present: z.literal(true),
    /** Masked key, e.g. `sk-ant-…a1b2`. */
    hint: z.string(),
    verifiedAt: z.iso.datetime({ offset: true }),
  }),
]);
export type AnthropicKeyStatus = z.infer<typeof AnthropicKeyStatus>;

/** Error codes of the Anthropic key routes, in `{ error }` bodies. */
export const ANTHROPIC_KEY_ERRORS = {
  /** 400: not shaped like an Anthropic API key. */
  invalidFormat: "invalid_key_format",
  /** 422: Anthropic refused the key (revoked, wrong, or without access). */
  rejected: "key_rejected",
  /** 503: Anthropic could not be reached or answered with an error; nothing was saved. */
  unavailable: "verification_unavailable",
} as const;

export function maskAnthropicKey(lastFour: string): string {
  return `sk-ant-…${lastFour}`;
}
