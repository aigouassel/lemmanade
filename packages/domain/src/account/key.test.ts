import { describe, expect, it, vi } from "vitest";
import { replaceKey, type AnthropicKeyRepository, type KeyStatus } from "./key.ts";

/** An in-memory key store. */
function memoryKeys(): AnthropicKeyRepository & { stored: Map<string, string> } {
  const stored = new Map<string, string>();
  return {
    stored,
    status: async (userId): Promise<KeyStatus> => {
      const key = stored.get(userId);
      return key ? { present: true, lastFour: key.slice(-4), verifiedAt: new Date(0) } : { present: false };
    },
    save: vi.fn(async (userId, key) => {
      stored.set(userId, key);
    }),
    remove: async (userId) => {
      stored.delete(userId);
    },
    load: async (userId) => stored.get(userId),
  };
}

describe("replaceKey", () => {
  it("stores a valid key and returns its status", async () => {
    const keys = memoryKeys();

    const result = await replaceKey(keys, async () => "valid", "u", "sk-ant-api03-abcd");

    expect(result).toEqual({ present: true, lastFour: "abcd", verifiedAt: new Date(0) });
  });

  it.each(["rejected", "unavailable"] as const)("never stores a key Anthropic answers %s for", async (verdict) => {
    const keys = memoryKeys();
    keys.stored.set("u", "sk-ant-api03-old1");

    expect(await replaceKey(keys, async () => verdict, "u", "sk-ant-api03-new2")).toBe(verdict);
    expect(keys.save).not.toHaveBeenCalled();
    expect(await keys.load("u")).toBe("sk-ant-api03-old1");
  });
});
