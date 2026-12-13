import { vi } from "vitest";
import { MODEL } from "../src/anthropic/sdk-gateway.ts";

/*
 * A fake Anthropic for unit tests: a `fetch` that plays scripted responses and records the
 * requests. No network, no real key: what is tested is our use of the SDK.
 */

export type Scripted = { status?: number; body: unknown };

export function scriptedFetch(...responses: Scripted[]) {
  const requests: Record<string, unknown>[] = [];
  const fetch = vi.fn(async (_url: string | URL | Request, init?: RequestInit) => {
    requests.push(JSON.parse(String(init?.body)));
    const next = responses.shift();
    if (!next) throw new Error("No scripted response left");
    return new Response(JSON.stringify(next.body), {
      status: next.status ?? 200,
      headers: { "content-type": "application/json" },
    });
  });
  return { fetch: fetch as unknown as typeof globalThis.fetch, requests };
}

/** A message from Claude, billed 100 input / 1,000 output tokens. */
export const message = (content: unknown[], stop_reason = "end_turn"): Scripted => ({
  body: {
    id: "msg_test",
    type: "message",
    role: "assistant",
    model: MODEL,
    content,
    stop_reason,
    stop_sequence: null,
    usage: { input_tokens: 100, output_tokens: 1_000, server_tool_use: null },
  },
});

/** A structured output: the JSON text Claude returns with `output_config.format`. */
export const json = (value: unknown) => message([{ type: "text", text: JSON.stringify(value) }]);

export const apiError = (status: number, type: string, message: string = type): Scripted => ({
  status,
  body: { type: "error", error: { type, message } },
});
