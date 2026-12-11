import { createMiddleware } from "hono/factory";
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";
import type { Db } from "./db/client.ts";
import { utilisateur } from "./db/schema.ts";

/** Ce que l'API retient d'un token valide. */
export type Identite = { utilisateurId: string; email: string | undefined };

/** Vérifie un token et renvoie l'identité, ou lève une erreur. Injectable pour les tests. */
export type VerifierToken = (token: string) => Promise<Identite>;

export type AuthEnv = { Variables: { identite: Identite } };

/**
 * Vérificateur des JWT émis par Neon Auth (Managed Better Auth) :
 * signature EdDSA contrôlée avec les clés publiques du JWKS (mises en cache par jose),
 * `iss` et `aud` égaux à l'origine de l'URL d'auth, expiration (15 min) vérifiée.
 */
export function verificateurNeonAuth(neonAuthUrl: string, jwks?: JWTVerifyGetKey): VerifierToken {
  const origine = new URL(neonAuthUrl).origin;
  const cles = jwks ?? createRemoteJWKSet(new URL(`${neonAuthUrl}/.well-known/jwks.json`));

  return async (token) => {
    const { payload } = await jwtVerify(token, cles, {
      algorithms: ["EdDSA"],
      issuer: origine,
      audience: origine,
    });
    if (!payload.sub) throw new Error("Token sans sub");
    return { utilisateurId: payload.sub, email: typeof payload.email === "string" ? payload.email : undefined };
  };
}

/**
 * Exige un `Authorization: Bearer <jwt>` valide, puis garantit l'existence du profil
 * applicatif (`utilisateur`) : créé à la première requête authentifiée.
 */
export function authentification(db: Db, verifier: VerifierToken) {
  return createMiddleware<AuthEnv>(async (c, next) => {
    const entete = c.req.header("Authorization");
    const token = entete?.startsWith("Bearer ") ? entete.slice("Bearer ".length) : undefined;
    if (!token) return c.json({ erreur: "Authentification requise" }, 401);

    let identite: Identite;
    try {
      identite = await verifier(token);
    } catch {
      // Pas de détail au client : signature, expiration ou émetteur, c'est un 401 dans tous les cas.
      return c.json({ erreur: "Token invalide ou expiré" }, 401);
    }

    // Idempotent : no-op si le profil existe déjà (un aller-retour, sans verrou).
    await db.insert(utilisateur).values({ id: identite.utilisateurId }).onConflictDoNothing();

    c.set("identite", identite);
    await next();
  });
}
