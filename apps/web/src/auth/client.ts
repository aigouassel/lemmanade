/*
 * Neon Auth adapter layer: the only file of the app that knows about @neon/neon-js.
 * The session is read in one place, `CurrentUserProvider`: pages ask `useCurrentUser()`. The
 * rest of the app only uses `sendCode`, `signInWithCode`, `signInWithGoogle` and `apiToken`.
 */
import { createAuthClient } from "@neon/neon-js/auth";
import { BetterAuthReactAdapter } from "@neon/neon-js/auth/react/adapters";
// Type-only imports (erased at compile time): no extra Better Auth code in the bundle.
import type { emailOTPClient } from "better-auth/client/plugins";
import type { createAuthClient as creerClientBetterAuthReact } from "better-auth/react";

const url = import.meta.env.VITE_NEON_AUTH_URL;
if (!url) throw new Error("Missing VITE_NEON_AUTH_URL (see apps/web/.env.example)");

/*
 * The type @neon/auth should have produced.
 * The SDK does load the email-otp plugin at runtime, but declares its plugins as an array
 * (`Plugin[]`): Better Auth can only merge plugin methods from a tuple, so `emailOtp.*` and
 * `signIn.emailOtp` vanish from the types.
 * We rebuild the type with a tuple, from Better Auth's own types.
 * TODO: remove this workaround once Neon fixes its types (issue to report to them).
 */
type ClientNeonAuth = ReturnType<typeof creerClientBetterAuthReact<{ plugins: [ReturnType<typeof emailOTPClient>] }>>;

/*
 * Neon Auth client (Managed Better Auth), React adapter to get useSession().
 * Auth lives on *.neon.tech and the app on localhost: `credentials: "include"` makes the
 * browser send the session cookie on these cross-origin requests.
 */
const client = createAuthClient(url, {
  adapter: BetterAuthReactAdapter({ fetchOptions: { credentials: "include" } }),
});

// The cast below relies on a single assumption: the plugin is loaded. Check it at startup.
const otp = (client as Partial<ClientNeonAuth>).emailOtp;
if (typeof otp?.sendVerificationOtp !== "function") {
  throw new Error("email-otp plugin missing from the Neon Auth client: check the @neon/neon-js version.");
}

export const authClient = client as unknown as ClientNeonAuth;

export function sendCode(email: string) {
  return authClient.emailOtp.sendVerificationOtp({ email, type: "sign-in" });
}

export function signInWithCode(email: string, code: string) {
  return authClient.signIn.emailOtp({ email, otp: code });
}

/** Leaves for Google, which sends the browser back to `path` (a path of this app) once signed in. */
export function signInWithGoogle(path: string) {
  return authClient.signIn.social({ provider: "google", callbackURL: `${window.location.origin}${path}` });
}

/**
 * JWT of the current session (15 min, renewed by the SDK), to send to our API.
 * Neon-specific: its adapter puts the JWT (read from the `set-auth-jwt` header) in
 * `session.token`, where plain Better Auth would put the opaque session token.
 */
export async function apiToken(): Promise<string | undefined> {
  const { data } = await authClient.getSession();
  return data?.session.token;
}
