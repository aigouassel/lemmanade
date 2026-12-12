import { describe, expect, it } from "vitest";
import { ApiError } from "../api.ts";
import { shouldRetry } from "./queryClient.ts";
import { queryState } from "./queryState.ts";

describe("queryState", () => {
  it("shows data, even when a background refresh failed", () => {
    expect(queryState({ status: "success", data: 1, error: null })).toEqual({ kind: "ok", data: 1 });
    expect(queryState({ status: "error", data: 1, error: new Error("offline") })).toEqual({ kind: "ok", data: 1 });
  });

  it("is loading until the first answer", () => {
    expect(queryState({ status: "pending", data: undefined, error: null })).toEqual({ kind: "loading" });
  });

  it("tells a missing resource from a failure", () => {
    expect(queryState({ status: "error", data: undefined, error: new ApiError(404, "sheet_not_found") })).toEqual({ kind: "missing" });
    expect(queryState({ status: "error", data: undefined, error: new ApiError(500, undefined) })).toEqual({
      kind: "error",
      message: "Erreur inattendue (HTTP 500).",
    });
  });
});

describe("shouldRetry", () => {
  it("retries a server or network failure once, never a 4xx", () => {
    expect(shouldRetry(0, new ApiError(503, undefined))).toBe(true);
    expect(shouldRetry(0, new TypeError("Failed to fetch"))).toBe(true);
    expect(shouldRetry(1, new ApiError(503, undefined))).toBe(false);
    expect(shouldRetry(0, new ApiError(404, "notion_not_found"))).toBe(false);
    expect(shouldRetry(0, new ApiError(401, "invalid_token"))).toBe(false);
  });
});
