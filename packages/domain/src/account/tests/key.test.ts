import { describe, expect, it, vi } from "vitest";
import type { AnthropicKeyRepository } from "../repositories/anthropic-key-repository.ts";
import { replaceKey } from "../usecases/replace-key.ts";
import { AnthropicKey, InvalidAnthropicKeyError } from "../value-objects/anthropic-key.ts";
import type { KeyStatus } from "../types.ts";

const KEY = "sk-ant-api03-abcdefghijklmnopqrstuvwxyz-abcd";
const OLD = "sk-ant-api03-zyxwvutsrqponmlkjihgfedcba-old1";

/** An in-memory key store. */
class InMemoryKeyRepository implements AnthropicKeyRepository {
  readonly stored = new Map<string, AnthropicKey>();
  readonly save = vi.fn(async (userId: string, key: AnthropicKey) => {
    this.stored.set(userId, key);
  });

  async status(userId: string): Promise<KeyStatus> {
    const key = this.stored.get(userId);
    return key ? { present: true, lastFour: key.lastFour, verifiedAt: new Date(0) } : { present: false };
  }

  async remove(userId: string): Promise<void> {
    this.stored.delete(userId);
  }

  async load(userId: string): Promise<AnthropicKey | undefined> {
    return this.stored.get(userId);
  }
}

describe("AnthropicKey", () => {
  it("refuses a string that is not shaped like a key", () => {
    expect(() => AnthropicKey.create("sk-proj-123")).toThrow(InvalidAnthropicKeyError);
  });

  it("never shows its secret, except through reveal", () => {
    const key = AnthropicKey.create(KEY);
    expect(JSON.stringify({ key })).toBe('{"key":"sk-ant-…abcd"}');
    expect(`${key}`).toBe("sk-ant-…abcd");
    expect(key.reveal()).toBe(KEY);
  });
});

describe("replaceKey", () => {
  it("stores a valid key and returns its status", async () => {
    const keys = new InMemoryKeyRepository();

    const result = await replaceKey(keys, async () => "valid", "u", AnthropicKey.create(KEY));

    expect(result).toEqual({ present: true, lastFour: "abcd", verifiedAt: new Date(0) });
  });

  it.each(["rejected", "unavailable"] as const)("never stores a key Anthropic answers %s for", async (verdict) => {
    const keys = new InMemoryKeyRepository();
    keys.stored.set("u", AnthropicKey.create(OLD));

    expect(await replaceKey(keys, async () => verdict, "u", AnthropicKey.create(KEY))).toBe(verdict);
    expect(keys.save).not.toHaveBeenCalled();
    expect((await keys.load("u"))?.reveal()).toBe(OLD);
  });
});
