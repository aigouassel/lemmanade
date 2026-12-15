import { describe, expect, it } from "vitest";
import { ApiError } from "../api-error.ts";
import { shouldRetry } from "./query-client.ts";
import { queryState } from "./query-state.ts";
import { accountChanged } from "./use-account-cache.ts";

describe("queryState", () => {
  it("shows data, even when a background refresh failed", () => {
    expect(queryState({ status: "success", data: 1, error: null })).toEqual({ kind: "ok", data: 1 });
    expect(queryState({ status: "error", data: 1, error: new Error("offline") })).toEqual({ kind: "ok", data: 1 });
  });

  it("is loading until the first answer", () => {
    expect(queryState({ status: "pending", data: undefined, error: null })).toEqual({ kind: "loading" });
  });

  it("tells a missing resource from a failure, and keeps the error of a failure", () => {
    expect(queryState({ status: "error", data: undefined, error: new ApiError(404, "sheet_not_found") })).toEqual({ kind: "missing" });
    const failure = new ApiError(500, undefined);
    expect(queryState({ status: "error", data: undefined, error: failure })).toEqual({ kind: "error", error: failure });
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

describe("accountChanged", () => {
  it("drops the account's data at sign-out, on an expired session, and for another user", () => {
    expect(accountChanged("u1", null)).toBe(true);
    expect(accountChanged("u1", "u2")).toBe(true);
    expect(accountChanged(null, "u1")).toBe(true);
  });

  it("keeps it while the same user stays, and for a visitor who stays one", () => {
    expect(accountChanged("u1", "u1")).toBe(false);
    expect(accountChanged(null, null)).toBe(false);
  });

  it("changes nothing on the first read of the session, nor while it is being read", () => {
    expect(accountChanged(undefined, "u1")).toBe(false);
    expect(accountChanged(undefined, null)).toBe(false);
    expect(accountChanged("u1", undefined)).toBe(false);
  });
});
