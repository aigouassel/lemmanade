import { UnknownAccountError } from "@terramath/domain/account";
import { createMiddleware } from "hono/factory";
import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";

/** What the API keeps from a valid token. */
export type Identity = { userId: string; email: string | undefined };

/** Verifies a token and returns the identity, or throws. Injectable for tests. */
export type VerifyToken = (token: string) => Promise<Identity>;

export type AuthEnv = { Variables: { identity: Identity } };

/** Error codes returned in `{ error }` bodies; the web app maps them to French messages. */
export const AUTH_ERRORS = {
  missing: "authentication_required",
  invalid: "invalid_token",
  unknownAccount: "unknown_account",
} as const;

/**
 * Verifier for JWTs issued by Neon Auth (Managed Better Auth):
 * EdDSA signature checked against the JWKS public keys (cached by jose),
 * `iss` and `aud` equal to the auth URL origin, expiry (15 min) enforced.
 */
export function neonAuthVerifier(neonAuthUrl: string, jwks?: JWTVerifyGetKey): VerifyToken {
  const origin = new URL(neonAuthUrl).origin;
  const keys = jwks ?? createRemoteJWKSet(new URL(`${neonAuthUrl}/.well-known/jwks.json`));

  return async (token) => {
    const { payload } = await jwtVerify(token, keys, {
      algorithms: ["EdDSA"],
      issuer: origin,
      audience: origin,
    });
    if (!payload.sub) throw new Error("Token without sub");
    return { userId: payload.sub, email: typeof payload.email === "string" ? payload.email : undefined };
  };
}

/** The token is valid but the Neon Auth account no longer exists (deleted in the meantime). */
export { UnknownAccountError };

/**
 * Makes sure the app-side profile of a user exists. Injectable for tests.
 * Throws `UnknownAccountError` if the Neon Auth account does not exist.
 */
export type EnsureProfile = (userId: string) => Promise<void>;

/**
 * Requires a valid `Authorization: Bearer <jwt>`, then makes sure the app-side profile
 * (`user_profile`) exists: it is created on the first authenticated request.
 */
export function authenticate(verify: VerifyToken, ensureProfile: EnsureProfile) {
  return createMiddleware<AuthEnv>(async (c, next) => {
    const header = c.req.header("Authorization");
    const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : undefined;
    if (!token) return c.json({ error: AUTH_ERRORS.missing }, 401);

    let identity: Identity;
    try {
      identity = await verify(token);
    } catch {
      // No detail for the client: signature, expiry or issuer, it is a 401 either way.
      return c.json({ error: AUTH_ERRORS.invalid }, 401);
    }

    try {
      await ensureProfile(identity.userId);
    } catch (e) {
      if (e instanceof UnknownAccountError) return c.json({ error: AUTH_ERRORS.unknownAccount }, 401);
      throw e;
    }

    c.set("identity", identity);
    await next();
  });
}

export type OptionalAuthEnv = { Variables: { viewerId: string | null } };

/**
 * For public routes that show more to the right person: reads `Authorization: Bearer <jwt>`
 * when there is one and sets `viewerId`, `null` otherwise. A missing or invalid token is not
 * an error here: the route is public, the request is then simply anonymous.
 */
export function identify(verify: VerifyToken) {
  return createMiddleware<OptionalAuthEnv>(async (c, next) => {
    const header = c.req.header("Authorization");
    const token = header?.startsWith("Bearer ") ? header.slice("Bearer ".length) : undefined;
    let viewerId: string | null = null;
    if (token) viewerId = await verify(token).then((identity) => identity.userId, () => null);
    c.set("viewerId", viewerId);
    await next();
  });
}
