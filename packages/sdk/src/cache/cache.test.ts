import { focusManager, QueryObserver } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { ApiError } from "../api-error.ts";
import { keys } from "./keys.ts";
import { createQueryClient, shouldRetry } from "./query-client.ts";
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

describe("createQueryClient", () => {
  it("reads the account's data again when the window regains focus, and leaves fresh public data alone", async () => {
    const client = createQueryClient();
    client.mount();
    const reads = { account: 0, public: 0 };
    const account = new QueryObserver(client, { queryKey: keys.anthropicKey(), queryFn: async () => ++reads.account });
    const publicData = new QueryObserver(client, { queryKey: keys.notionGraph(), queryFn: async () => ++reads.public });
    const stop = [account.subscribe(() => {}), publicData.subscribe(() => {})];
    try {
      await vi.waitFor(() => expect(reads).toEqual({ account: 1, public: 1 }));

      // The student leaves for the settings tab, adds a key, and comes back.
      focusManager.setFocused(false);
      focusManager.setFocused(true);

      await vi.waitFor(() => expect(reads.account).toBe(2));
      expect(reads.public).toBe(1);
    } finally {
      stop.forEach((unsubscribe) => unsubscribe());
      focusManager.setFocused(undefined);
      client.unmount();
    }
  });
});
