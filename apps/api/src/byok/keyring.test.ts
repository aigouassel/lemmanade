import { randomBytes } from "node:crypto";
import { describe, expect, it } from "vitest";
import { createKeyring, parseKeyring } from "./keyring.ts";

const key = () => randomBytes(32).toString("base64");
const SECRET = "sk-ant-api03-test-secret-value";
const ALICE = "51b65d52-9c44-4982-9762-7f3a151f1689";
const BOB = "0c1d2e3f-4a5b-4c6d-8e7f-901a2b3c4d5e";

describe("keyring", () => {
  const keyring = createKeyring(`1:${key()}`);

  it("round-trips a secret for the same context", () => {
    expect(keyring.open(keyring.seal(SECRET, ALICE), ALICE)).toBe(SECRET);
  });

  it("never stores the plaintext and uses a fresh IV each time", () => {
    const a = keyring.seal(SECRET, ALICE);
    const b = keyring.seal(SECRET, ALICE);
    expect(a.ciphertext.toString("utf8")).not.toContain("sk-ant");
    expect(a.iv.equals(b.iv)).toBe(false);
    expect(a.ciphertext.equals(b.ciphertext)).toBe(false);
  });

  it("refuses a ciphertext moved to another user (AAD mismatch)", () => {
    expect(() => keyring.open(keyring.seal(SECRET, ALICE), BOB)).toThrow();
  });

  it("refuses a tampered ciphertext", () => {
    const sealed = keyring.seal(SECRET, ALICE);
    sealed.ciphertext[0]! ^= 0x01;
    expect(() => keyring.open(sealed, ALICE)).toThrow();
  });

  it("refuses a tampered auth tag", () => {
    const sealed = keyring.seal(SECRET, ALICE);
    sealed.authTag[0]! ^= 0x01;
    expect(() => keyring.open(sealed, ALICE)).toThrow();
  });

  it("refuses an unknown key version", () => {
    expect(() => keyring.open({ ...keyring.seal(SECRET, ALICE), keyVersion: 9 }, ALICE)).toThrow(/version 9/);
  });
});

describe("key rotation", () => {
  it("seals with the highest version and still opens older ones", () => {
    const v1 = key();
    const before = createKeyring(`1:${v1}`);
    const sealedWithV1 = before.seal(SECRET, ALICE);

    const after = createKeyring(`1:${v1},2:${key()}`);
    expect(after.currentVersion).toBe(2);
    expect(after.seal(SECRET, ALICE).keyVersion).toBe(2);
    expect(after.open(sealedWithV1, ALICE)).toBe(SECRET);
  });
});

describe("parseKeyring", () => {
  it.each([
    ["an empty spec", ""],
    ["a missing version", key()],
    ["a key that is not 32 bytes", `1:${randomBytes(16).toString("base64")}`],
    ["a version 0", `0:${key()}`],
    ["a duplicated version", `1:${key()},1:${key()}`],
  ])("rejects %s", (_label, spec) => {
    expect(() => parseKeyring(spec)).toThrow();
  });
});
