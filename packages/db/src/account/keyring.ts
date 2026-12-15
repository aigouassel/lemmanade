/** A secret as it is stored: AES-256-GCM output, and the version of the master key that sealed it. */
export type SealedSecret = {
  ciphertext: Buffer;
  iv: Buffer;
  authTag: Buffer;
  keyVersion: number;
};

/** What seals and opens the users' secrets. The application builds it from its master keys. */
export type Keyring = {
  /** Encrypts `plaintext` with the current master key, bound to `context` (e.g. the user id). */
  seal(plaintext: string, context: string): SealedSecret;
  /** Decrypts a sealed secret. Throws if it was tampered with, bound to another context, or uses an unknown key version. */
  open(sealed: SealedSecret, context: string): string;
  readonly currentVersion: number;
};
