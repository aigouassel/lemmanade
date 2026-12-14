import type { AnthropicKey } from "../value-objects/anthropic-key.ts";
import type { KeyStatus } from "../types.ts";

/** The users' keys, stored encrypted. */
export interface AnthropicKeyRepository {
  status(userId: string): Promise<KeyStatus>;
  /** Stores the key, replacing the previous one, as verified now. */
  save(userId: string, key: AnthropicKey): Promise<void>;
  remove(userId: string): Promise<void>;
  /** The user's key, for calls to Anthropic on their behalf. `undefined` if none is saved. */
  load(userId: string): Promise<AnthropicKey | undefined>;
}
