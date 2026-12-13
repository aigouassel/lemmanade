import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { MessageCreateParamsBase } from "@anthropic-ai/sdk/resources/beta/messages/messages";
import type { UsageMeter } from "@lemmanade/domain/account";
import type { z } from "zod";
import type { AnthropicGateway, ClaudeMessage, ClaudeRequest, Parsed } from "./gateway.ts";
import { priceCall } from "./pricing.ts";

export const MODEL = "claude-opus-5-5";

/*
 * Settings shared by every call. Thinking is always on with Opus 5.5 (adaptive): `effort`
 * sets its depth. The server-side fallback re-runs a request on another model if Opus
 * declines it for safety reasons, instead of failing the task.
 */
const COMMON = {
  model: MODEL,
  max_tokens: 16_000,
  betas: ["server-side-fallback-2026-07-01"],
  fallbacks: "default",
} satisfies Partial<MessageCreateParamsBase>;

/** Options a gateway takes: `fetch` (and `maxRetries`) are injectable so tests play Anthropic's answers offline. */
export type ClientOptions = { fetch?: typeof fetch; maxRetries?: number };

/**
 * The gateway on the Anthropic SDK, on the user's own key (`apiKey` given explicitly, so the
 * SDK ignores ANTHROPIC_* credentials). Every response is priced and recorded on `meter`
 * before anything looks at it.
 */
export class SdkAnthropicGateway implements AnthropicGateway {
  private readonly client: Anthropic;

  constructor(
    apiKey: string,
    private readonly meter: UsageMeter,
    options: ClientOptions = {},
  ) {
    this.client = new Anthropic({ apiKey, maxRetries: 2, timeout: 10 * 60_000, ...options });
  }

  async create({ system, messages, effort, tools }: ClaudeRequest, signal?: AbortSignal): Promise<ClaudeMessage> {
    const message = await this.client.beta.messages.create(
      { ...COMMON, output_config: { effort }, system, messages, ...(tools && { tools }) },
      { signal },
    );
    return this.billed(message);
  }

  async parse<T>(
    { system, messages, effort, tools, schema }: ClaudeRequest & { schema: z.ZodType<T> },
    signal?: AbortSignal,
  ): Promise<Parsed<T>> {
    const message = await this.client.beta.messages.parse(
      {
        ...COMMON,
        output_config: { effort, format: betaZodOutputFormat(schema) },
        system,
        messages,
        ...(tools && { tools }),
      },
      { signal },
    );
    this.billed(message);
    return { message, output: (message.parsed_output as T | null) ?? null };
  }

  private billed(message: ClaudeMessage): ClaudeMessage {
    this.meter.record(priceCall(message));
    return message;
  }
}
