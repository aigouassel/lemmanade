import { createLocalJWKSet, exportJWK, generateKeyPair, SignJWT, type CryptoKey } from "jose";
import { verificateurNeonAuth } from "../src/auth.ts";

/** URL d'auth fictive : les tests n'appellent jamais Neon Auth. */
export const AUTH_URL_TEST = "https://auth.lemmanade.test/lemmanade/auth";
export const ORIGINE_TEST = new URL(AUTH_URL_TEST).origin;

type OptionsJeton = {
  email?: string;
  issuer?: string;
  audience?: string;
  /** Secondes depuis l'epoch ; par défaut maintenant + 15 min, comme Neon Auth. */
  exp?: number;
};

/**
 * Un « Neon Auth de poche » : une paire de clés Ed25519 générée à la volée.
 * `verifier` est le vrai vérificateur de production, branché sur la clé publique locale :
 * on teste donc la vraie logique (algorithme, signature, iss, aud, exp), hors ligne.
 */
export async function creerEmetteurDeTest() {
  const { publicKey, privateKey } = await generateKeyPair("EdDSA", { crv: "Ed25519" });
  const jwk = { ...(await exportJWK(publicKey)), kid: "test", alg: "EdDSA" };
  const jwks = createLocalJWKSet({ keys: [jwk] });

  const signer = (sub: string, options: OptionsJeton = {}, cle: CryptoKey = privateKey) => {
    const maintenant = Math.floor(Date.now() / 1000);
    return new SignJWT(options.email ? { email: options.email } : {})
      .setProtectedHeader({ alg: "EdDSA", kid: "test" })
      .setSubject(sub)
      .setIssuer(options.issuer ?? ORIGINE_TEST)
      .setAudience(options.audience ?? ORIGINE_TEST)
      .setIssuedAt(maintenant)
      .setExpirationTime(options.exp ?? maintenant + 15 * 60)
      .sign(cle);
  };

  return { signer, verifier: verificateurNeonAuth(AUTH_URL_TEST, jwks) };
}
