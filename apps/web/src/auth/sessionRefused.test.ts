import { describe, expect, it, vi } from "vitest";
import { isSessionRefusal, onSessionRefused, reportSessionRefused } from "./sessionRefused.ts";

describe("isSessionRefusal", () => {
  it("recognises a missing or invalid token", () => {
    expect(isSessionRefusal(401, "authentication_required")).toBe(true);
    expect(isSessionRefusal(401, "invalid_token")).toBe(true);
  });

  it("ignores every other failure", () => {
    expect(isSessionRefusal(401, "unknown_account")).toBe(false);
    expect(isSessionRefusal(401, undefined)).toBe(false);
    expect(isSessionRefusal(403, "invalid_token")).toBe(false);
  });
});

describe("onSessionRefused", () => {
  it("tells its listeners of each refusal, until they unsubscribe", () => {
    const listener = vi.fn();
    const unsubscribe = onSessionRefused(listener);
    reportSessionRefused();
    expect(listener).toHaveBeenCalledTimes(1);
    unsubscribe();
    reportSessionRefused();
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
