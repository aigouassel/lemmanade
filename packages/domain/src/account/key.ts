/*
 * The user's own Anthropic key (BYOK). The domain never sees it encrypted: sealing and
 * opening it is the repository's job, so the encryption scheme stays an infrastructure choice.
 */

/** The shape of an Anthropic API key. Its validity is only known by asking Anthropic. */
export const ANTHROPIC_KEY_PATTERN = /^sk-ant-[A-Za-z0-9_-]{20,200}$/;

/** A string that is not shaped like an Anthropic API key. */
export class InvalidAnthropicKeyError extends Error {
  constructor() {
    super("Not an Anthropic API key");
    this.name = "InvalidAnthropicKeyError";
  }
}

/**
 * A user's Anthropic key. It never shows itself: logged, serialised or interpolated, it reads
 * as its masked form. Only `reveal` gives the secret, for the calls made on the user's behalf.
 */
export class AnthropicKey {
  readonly #secret: string;

  private constructor(secret: string) {
    this.#secret = secret;
  }

  /** A key the user just gave, checked against the shape of a key. */
  static create(value: string): AnthropicKey {
    const trimmed = value.trim();
    if (!ANTHROPIC_KEY_PATTERN.test(trimmed)) throw new InvalidAnthropicKeyError();
    return new AnthropicKey(trimmed);
  }

  /** A key read (decrypted) from storage, where it was checked when saved. */
  static restore(secret: string): AnthropicKey {
    return new AnthropicKey(secret);
  }

  /** What the user may be shown of it. */
  get lastFour(): string {
    return this.#secret.slice(-4);
  }

  /** The key in clear, for a call to Anthropic on its owner's behalf, and nothing else. */
  reveal(): string {
    return this.#secret;
  }

  toString(): string {
    return `sk-ant-…${this.lastFour}`;
  }

  toJSON(): string {
    return this.toString();
  }
}

/** What the user may see of their key (a read projection): never the key, only its last four characters. */
export type KeyStatus = { present: false } | { present: true; lastFour: string; verifiedAt: Date };

/** What Anthropic says of a key, asked without spending tokens. */
export type KeyVerdict = "valid" | "rejected" | "unavailable";

/** Checks a key against Anthropic (an adapter: `@lemmanade/claude` in production). */
export type KeyVerifier = (key: string) => Promise<KeyVerdict>;

/** The users' keys, stored encrypted. */
export interface AnthropicKeyRepository {
  status(userId: string): Promise<KeyStatus>;
  /** Stores the key, replacing the previous one, as verified now. */
  save(userId: string, key: AnthropicKey): Promise<void>;
  remove(userId: string): Promise<void>;
  /** The user's key, for calls to Anthropic on their behalf. `undefined` if none is saved. */
  load(userId: string): Promise<AnthropicKey | undefined>;
}

/**
 * Replaces the user's key with a new one, verified first: an unverified key is never
 * stored. The new status, or why the key was refused.
 */
export async function replaceKey(
  keys: AnthropicKeyRepository,
  verify: KeyVerifier,
  userId: string,
  key: AnthropicKey,
): Promise<KeyStatus | Exclude<KeyVerdict, "valid">> {
  const verdict = await verify(key.reveal());
  if (verdict !== "valid") return verdict;
  await keys.save(userId, key);
  return keys.status(userId);
}
