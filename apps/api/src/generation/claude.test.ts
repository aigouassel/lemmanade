import { describe, expect, it, vi } from "vitest";
import { UsageMeter } from "../usage/meter.ts";
import { claudeSteps, MODEL } from "./claude.ts";
import { classifyFailure } from "./failure.ts";
import { GenerationError, type Draft, type Slot } from "./steps.ts";

/*
 * claude.ts against a fake Anthropic: a `fetch` that plays scripted responses and records
 * the requests. No network, no real key: what is tested is our use of the SDK.
 */

type Scripted = { status?: number; body: unknown };

function fakeAnthropic(...responses: Scripted[]) {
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
  const meter = new UsageMeter();
  const steps = claudeSteps("sk-ant-test", meter, { fetch: fetch as unknown as typeof globalThis.fetch, maxRetries: 0 });
  return { steps, requests, meter };
}

const message = (content: unknown[], stop_reason = "end_turn"): Scripted => ({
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

const json = (value: unknown) => message([{ type: "text", text: JSON.stringify(value) }]);

const apiError = (status: number, type: string, message: string = type): Scripted => ({
  status,
  body: { type: "error", error: { type, message } },
});

const SLOT: Slot = { domain: "series", level: "L1-L2" };
const DRAFT: Draft = {
  statement: "La série $\\sum 1/n^2$ converge-t-elle ?",
  solution: "SECRET-ANSWER : oui.",
  explanation: "SECRET-PROOF : série de Riemann.",
};
const signal = () => new AbortController().signal;

describe("write", () => {
  it("asks Opus 5.5 at high effort, with the safety fallback, and returns the parsed draft", async () => {
    const { steps, requests } = fakeAnthropic(json(DRAFT));

    expect(await steps.write(SLOT, [], [], signal())).toEqual(DRAFT);
    expect(requests[0]).toMatchObject({ model: "claude-opus-5-5", fallbacks: "default", output_config: { effort: "high" } });
  });

  it("fails as \"refused\" when Claude declines, and still records the billed call", async () => {
    const { steps, meter } = fakeAnthropic(message([], "refusal"));

    await expect(steps.write(SLOT, [], [], signal())).rejects.toEqual(new GenerationError("refused"));
    expect(meter.totals).toMatchObject({ calls: 1, inputTokens: 100, outputTokens: 1_000 });
  });
});

describe("check", () => {
  it("solves blind first: the answer is only revealed in the second request", async () => {
    const solved = [{ type: "text", text: "Oui, c'est une série de Riemann convergente." }];
    const { steps, requests } = fakeAnthropic(message(solved), json({ verdict: "agree", issue: "" }));

    expect(await steps.check(SLOT, DRAFT, signal())).toEqual({ agrees: true });

    const [blind, compare] = requests.map((r) => JSON.stringify(r));
    expect(blind).toContain("converge-t-elle");
    expect(blind).not.toContain("SECRET-ANSWER");
    expect(blind).not.toContain("SECRET-PROOF");
    expect(compare).toContain("SECRET-ANSWER");
    // The checker's own solution is sent back unchanged before the comparison.
    expect(requests[1]!.messages).toMatchObject([{ role: "user" }, { role: "assistant", content: solved }, { role: "user" }]);
  });

  it("reports the issue when the checker disagrees", async () => {
    const { steps, meter } = fakeAnthropic(
      message([{ type: "text", text: "…" }]),
      json({ verdict: "disagree", issue: "Diverge." }),
    );

    expect(await steps.check(SLOT, DRAFT, signal())).toEqual({ agrees: false, issue: "Diverge." });
    // Both turns of the check are billed.
    expect(meter.totals).toMatchObject({ calls: 2, inputTokens: 200, outputTokens: 2_000 });
  });
});

describe("findReferences", () => {
  it("resumes a paused search and keeps only the URLs Anthropic actually returned", async () => {
    const seenUrl = "https://fr.wikipedia.org/wiki/Série_de_Riemann";
    const { steps, requests } = fakeAnthropic(
      message(
        [
          { type: "server_tool_use", id: "srvtoolu_1", name: "web_fetch", input: { url: seenUrl } },
          {
            type: "web_fetch_tool_result",
            tool_use_id: "srvtoolu_1",
            content: { type: "web_fetch_result", url: seenUrl, retrieved_at: null, content: {} },
          },
        ],
        "pause_turn",
      ),
      message(
        [
          {
            type: "tool_use",
            id: "toolu_1",
            name: "submit_references",
            input: {
              references: [
                { title: "Série de Riemann", url: seenUrl, source: "Wikipédia", scope: "topic", note: "Le cours." },
                { title: "Inventée", url: "https://invented.example/x", source: "?", scope: "question", note: "?" },
              ],
            },
          },
        ],
        "tool_use",
      ),
    );

    const references = await steps.findReferences(SLOT, DRAFT, signal());

    expect(references.map((r) => r.url)).toEqual([seenUrl]);
    // The paused turn was sent back as is for the server to continue.
    expect(requests[1]!.messages).toMatchObject([{ role: "user" }, { role: "assistant" }]);
  });
});

describe("classifyFailure, on errors raised by the SDK", () => {
  it.each([
    [apiError(401, "authentication_error"), "key_rejected"],
    // What Anthropic actually answers for an account without credit (seen in dev, 2026-12-11).
    [
      apiError(
        400,
        "invalid_request_error",
        "Your credit balance is too low to access the Anthropic API. Please go to Plans & Billing to upgrade or purchase credits.",
      ),
      "insufficient_credit",
    ],
    [apiError(400, "billing_error"), "insufficient_credit"],
    [apiError(429, "rate_limit_error"), "unavailable"],
    [apiError(529, "overloaded_error"), "unavailable"],
    [apiError(400, "invalid_request_error"), "internal"],
  ] as const)("%o → %s", async (response, failure) => {
    const { steps } = fakeAnthropic(response);

    const error = await steps.write(SLOT, [], [], signal()).catch((e: unknown) => e);

    expect(classifyFailure(error)).toBe(failure);
  });
});
