import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/*
 * Encryption of user secrets (BYOK Anthropic keys) with AES-256-GCM.
 *
 * - GCM is authenticated encryption: any change to the ciphertext, IV or tag makes
 *   decryption fail instead of returning garbage.
 * - Additional authenticated data (AAD) binds a ciphertext to its owner: a ciphertext
 *   copied to another user's row does not decrypt.
 * - Master keys are versioned. New secrets always use the highest version; older versions
 *   stay readable, so a master key can be rotated without breaking existing rows.
 */

const ALGORITHM = "aes-256-gcm";
const KEY_BYTES = 32;
/** 96-bit IV: the size GCM is designed for. Random per encryption, never reused with a key. */
const IV_BYTES = 12;
const AUTH_TAG_BYTES = 16;

export type SealedSecret = {
  ciphertext: Buffer;
  iv: Buffer;
  authTag: Buffer;
  keyVersion: number;
};

export type Keyring = {
  /** Encrypts `plaintext` with the current master key, bound to `context` (e.g. the user id). */
  seal(plaintext: string, context: string): SealedSecret;
  /** Decrypts a sealed secret. Throws if it was tampered with, bound to another context, or uses an unknown key version. */
  open(sealed: SealedSecret, context: string): string;
  readonly currentVersion: number;
};

/**
 * Parses a keyring spec: comma-separated `version:base64key` entries, e.g. `1:AbC…=,2:XyZ…=`.
 * Each key must decode to exactly 32 bytes (`openssl rand -base64 32`).
 */
export function parseKeyring(spec: string): Map<number, Buffer> {
  const keys = new Map<number, Buffer>();
  for (const entry of spec.split(",").map((e) => e.trim()).filter(Boolean)) {
    const match = /^(\d+):(.+)$/.exec(entry);
    if (!match) throw new Error("Keyring entry must look like `version:base64key`");
    const version = Number(match[1]);
    const key = Buffer.from(match[2]!, "base64");
    if (!Number.isSafeInteger(version) || version < 1) throw new Error("Key version must be a positive integer");
    if (key.length !== KEY_BYTES) throw new Error(`Key version ${version} must decode to ${KEY_BYTES} bytes`);
    if (keys.has(version)) throw new Error(`Key version ${version} is defined twice`);
    keys.set(version, key);
  }
  if (keys.size === 0) throw new Error("Keyring is empty");
  return keys;
}

export function createKeyring(spec: string): Keyring {
  const keys = parseKeyring(spec);
  const currentVersion = Math.max(...keys.keys());
  const currentKey = keys.get(currentVersion)!;

  return {
    currentVersion,

    seal(plaintext, context) {
      const iv = randomBytes(IV_BYTES);
      const cipher = createCipheriv(ALGORITHM, currentKey, iv, { authTagLength: AUTH_TAG_BYTES });
      cipher.setAAD(Buffer.from(context, "utf8"));
      const ciphertext = Buffer.concat([cipher.update(plaintext, "utf8"), cipher.final()]);
      return { ciphertext, iv, authTag: cipher.getAuthTag(), keyVersion: currentVersion };
    },

    open(sealed, context) {
      const key = keys.get(sealed.keyVersion);
      if (!key) throw new Error(`Unknown master key version ${sealed.keyVersion}`);
      const decipher = createDecipheriv(ALGORITHM, key, sealed.iv, { authTagLength: AUTH_TAG_BYTES });
      decipher.setAAD(Buffer.from(context, "utf8"));
      decipher.setAuthTag(sealed.authTag);
      // `final()` throws "Unsupported state or unable to authenticate data" if anything was altered.
      return Buffer.concat([decipher.update(sealed.ciphertext), decipher.final()]).toString("utf8");
    },
  };
}
