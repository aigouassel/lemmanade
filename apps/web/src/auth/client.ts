import { createAuthClient } from "@neon/neon-js/auth";
import { BetterAuthReactAdapter } from "@neon/neon-js/auth/react/adapters";

const url = import.meta.env.VITE_NEON_AUTH_URL;
if (!url) throw new Error("VITE_NEON_AUTH_URL manquant (voir apps/web/.env.example)");

/*
 * Client Neon Auth (Managed Better Auth), adaptateur React pour disposer de useSession().
 * L'auth vit sur *.neon.tech, l'app sur localhost : `credentials: "include"` fait
 * envoyer le cookie de session sur ces requêtes cross-origin.
 */
export const authClient = createAuthClient(url, {
  adapter: BetterAuthReactAdapter({ fetchOptions: { credentials: "include" } }),
});

type ErreurAuth = { message?: string; code?: string } | null;

/*
 * Façade typée pour l'OTP par email. Le plugin `email-otp` est bien chargé à l'exécution
 * par @neon/auth, mais ses types se perdent : la liste des plugins y est déclarée comme un
 * tableau (`Plugin[]`) et non un tuple, et Better Auth ne sait inférer les méthodes des
 * plugins qu'à partir d'un tuple. On ne type donc que les deux appels utilisés.
 */
type ApiOtp = {
  emailOtp: {
    sendVerificationOtp(args: { email: string; type: "sign-in" }): Promise<{ error: ErreurAuth }>;
  };
  signIn: {
    emailOtp(args: { email: string; otp: string }): Promise<{ error: ErreurAuth }>;
  };
};
const otp = authClient as unknown as ApiOtp;

export function envoyerCode(email: string) {
  return otp.emailOtp.sendVerificationOtp({ email, type: "sign-in" });
}

export function seConnecterAvecCode(email: string, code: string) {
  return otp.signIn.emailOtp({ email, otp: code });
}

/** JWT de la session courante (15 min, renouvelé par le SDK), à envoyer à notre API. */
export async function jetonApi(): Promise<string | undefined> {
  const { data } = await authClient.getSession();
  return data?.session.token;
}
