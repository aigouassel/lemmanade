import { describe, expect, it, vi } from "vitest";
import { verifyAnthropicKey } from "./key-verifier.ts";

/*
 * The real verifier and the real SDK, with `fetch` replaced: we simulate Anthropic's answers,
 * so no network and no real key are needed.
 */

const KEY = "sk-ant-api03-not-a-real-key-0000";

function respond(status: number, body: unknown = {}) {
  return vi.fn(async () => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } }));
}

const MODELS_PAGE = { data: [{ id: "claude-opus-5-5", type: "model" }], has_more: false, first_id: null, last_id: null };
const ERROR = (type: string) => ({ type: "error", error: { type, message: "simulated" } });

describe("verifyAnthropicKey", () => {
  it("accepts a key Anthropic authenticates, with a single models.list call carrying the key", async () => {
    const fetch = respond(200, MODELS_PAGE);
    await expect(verifyAnthropicKey(KEY, { fetch })).resolves.toBe("valid");

    expect(fetch).toHaveBeenCalledOnce();
    const [url, init] = fetch.mock.calls[0] as unknown as [string, RequestInit];
    expect(new URL(url).pathname).toBe("/v1/models");
    // The user's key, and nothing else, authenticates the call (SDK 1.x sends it as a Bearer token).
    const headers = new Headers(init.headers);
    const sentKey = headers.get("x-api-key") ?? headers.get("authorization")?.replace(/^Bearer /, "");
    expect(sentKey).toBe(KEY);
  });

  it("rejects a key Anthropic refuses (401)", async () => {
    await expect(verifyAnthropicKey(KEY, { fetch: respond(401, ERROR("authentication_error")) })).resolves.toBe(
      "rejected",
    );
  });

  it("rejects a key without API access (403)", async () => {
    await expect(verifyAnthropicKey(KEY, { fetch: respond(403, ERROR("permission_error")) })).resolves.toBe(
      "rejected",
    );
  });

  it("reports unavailable on a server error, after one retry", async () => {
    const fetch = respond(500, ERROR("api_error"));
    await expect(verifyAnthropicKey(KEY, { fetch })).resolves.toBe("unavailable");
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("reports unavailable when Anthropic cannot be reached", async () => {
    const fetch = vi.fn(async () => {
      throw new TypeError("fetch failed");
    });
    await expect(verifyAnthropicKey(KEY, { fetch })).resolves.toBe("unavailable");
  });
});
