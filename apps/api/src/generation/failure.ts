import Anthropic from "@anthropic-ai/sdk";
import type { GenerationFailure } from "@lemmanade/shared";
import { GenerationError } from "./steps.ts";

/**
 * An empty credit balance. Anthropic answers it with a plain 400 `invalid_request_error`
 * ("Your credit balance is too low to access the Anthropic API…"): only the message tells it
 * apart. `billing_error` and 402 are kept in case the API switches to a dedicated type.
 */
function isOutOfCredit(e: InstanceType<typeof Anthropic.APIError>): boolean {
  if (e.type === "billing_error" || e.status === 402) return true;
  return e.status === 400 && /credit balance/i.test(e.apiMessage ?? e.message);
}

/** Maps whatever stopped a generation to the reason stored on the quiz and shown to the user. */
export function classifyFailure(e: unknown): GenerationFailure {
  if (e instanceof GenerationError) return e.failure;
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return "key_rejected";
  if (e instanceof Anthropic.APIError && isOutOfCredit(e)) return "insufficient_credit";
  if (
    e instanceof Anthropic.RateLimitError ||
    e instanceof Anthropic.APIConnectionError ||
    e instanceof Anthropic.InternalServerError
  ) {
    return "unavailable";
  }
  return "internal";
}
