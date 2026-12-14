import { ValueObject } from "@terramath/kernel";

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

/** What an Anthropic key is made of: the secret, in clear. */
export type AnthropicKeyProperties = { secret: string };

/**
 * A user's Anthropic key, a value: two keys with the same secret are the same key. It never
 * shows itself: logged, serialised or interpolated, it reads as its masked form (`format()`).
 * Only `reveal` gives the secret, for the calls made on the user's behalf.
 */
export class AnthropicKey extends ValueObject<AnthropicKeyProperties, string> {
  private constructor(props: AnthropicKeyProperties) {
    super(props);
  }

  /** A key the user just gave, checked against the shape of a key. */
  static create(value: string): AnthropicKey {
    const trimmed = value.trim();
    if (!ANTHROPIC_KEY_PATTERN.test(trimmed)) throw new InvalidAnthropicKeyError();
    return new AnthropicKey({ secret: trimmed });
  }

  /** A key read (decrypted) from storage, where it was checked when saved. */
  static restore(secret: string): AnthropicKey {
    return new AnthropicKey({ secret });
  }

  /** What the user may be shown of it. */
  get lastFour(): string {
    return this.props.secret.slice(-4);
  }

  /** The key in clear, for a call to Anthropic on its owner's behalf, and nothing else. */
  reveal(): string {
    return this.props.secret;
  }

  /** The key as it shows itself: masked. */
  format(): string {
    return `sk-ant-…${this.lastFour}`;
  }

  toString(): string {
    return this.format();
  }

  toJSON(): string {
    return this.format();
  }
}
