import Anthropic from "@anthropic-ai/sdk";
import type { BetaMessage, MessageCreateParamsBase } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import type { UsageMeter } from "@lemmanade/domain/account";
import { GenerationError } from "@lemmanade/domain/quiz";
import { priceCall } from "./pricing.ts";

export const MODEL = "claude-opus-5-5";

/*
 * Settings shared by every call. Thinking is always on with Opus 5.5 (adaptive): `effort`
 * sets its depth. The server-side fallback re-runs a request on another model if Opus
 * declines it for safety reasons, instead of failing the quiz.
 */
export const COMMON = {
  model: MODEL,
  max_tokens: 16_000,
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
} satisfies Partial<MessageCreateParamsBase>;

/** Claude declined (safety): the quiz fails with a clear reason rather than a parse error. */
export function assertNotRefused(message: BetaMessage): void {
  if (message.stop_reason === "refusal") throw new GenerationError("refused");
}

/** Options every adapter takes: `fetch` (and `maxRetries`) are injectable so tests play Anthropic's answers offline. */
export type ClientOptions = { fetch?: typeof fetch; maxRetries?: number };

/** A client on the user's own key: `apiKey` given explicitly, so the SDK ignores ANTHROPIC_* credentials. */
export function createClient(apiKey: string, options: ClientOptions = {}): Anthropic {
  return new Anthropic({ apiKey, maxRetries: 2, timeout: 10 * 60_000, ...options });
}

/**
 * Every response is billed, refusals included: priced and recorded on the task's meter
 * before anything looks at it.
 */
export function billed<M extends BetaMessage>(meter: UsageMeter, message: M): M {
  meter.record(priceCall(message));
  return message;
}
