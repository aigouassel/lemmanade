import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT, type CryptoKey } from "jose";
import { neonAuthVerifier } from "../src/auth.ts";

/** Fake auth URL: tests never call Neon Auth. */
export const TEST_AUTH_URL = "https://auth.lemmanade.test/lemmanade/auth";
export const TEST_ORIGIN = new URL(TEST_AUTH_URL).origin;

type TokenOptions = {
  email?: string;
  issuer?: string;
  audience?: string;
  /** Seconds since the epoch; defaults to now + 15 min, like Neon Auth. */
  exp?: number;
};

/**
 * A "pocket Neon Auth": an Ed25519 key pair generated on the fly.
 * `verify` is the real production verifier, wired to the local public key: the tests
 * exercise the real logic (algorithm, signature, iss, aud, exp), offline.
 */
export async function createTestIssuer() {
  const { publicKey, privateKey } = await generateKeyPair("EdDSA", { crv: "Ed25519" });
  const jwk = { ...(await exportJWK(publicKey)), kid: "test", alg: "EdDSA" };
  const jwks = createLocalJWKSet({ keys: [jwk] });

  const sign = (sub: string, options: TokenOptions = {}, key: CryptoKey = privateKey) => {
    const now = Math.floor(Date.now() / 1000);
    return new SignJWT(options.email ? { email: options.email } : {})
      .setProtectedHeader({ alg: "EdDSA", kid: "test" })
      .setSubject(sub)
      .setIssuer(options.issuer ?? TEST_ORIGIN)
      .setAudience(options.audience ?? TEST_ORIGIN)
      .setIssuedAt(now)
      .setExpirationTime(options.exp ?? now + 15 * 60)
      .sign(key);
  };

  return { sign, verify: neonAuthVerifier(TEST_AUTH_URL, jwks) };
}
