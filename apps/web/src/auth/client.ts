/*
 * Couche d'adaptation Neon Auth : seul fichier de l'app qui connaît @neon/neon-js.
 * Le reste du front n'utilise que `authClient`, `envoyerCode`, `seConnecterAvecCode`, `jetonApi`.
 */
import { createAuthClient } from "@neon/neon-js/auth";
import { BetterAuthReactAdapter } from "@neon/neon-js/auth/react/adapters";
// Imports de types uniquement (effacés à la compilation) : aucun code Better Auth en plus dans le bundle.
import type { emailOTPClient } from "better-auth/client/plugins";
import type { createAuthClient as creerClientBetterAuthReact } from "better-auth/react";

const url = import.meta.env.VITE_NEON_AUTH_URL;
if (!url) throw new Error("VITE_NEON_AUTH_URL manquant (voir apps/web/.env.example)");

/*
 * Le type qu'aurait dû produire @neon/auth.
 * Le SDK charge bien le plugin email-otp à l'exécution, mais déclare ses plugins comme un
 * tableau (`Plugin[]`) : Better Auth ne sait fusionner les méthodes des plugins qu'à partir
 * d'un tuple, donc `emailOtp.*` et `signIn.emailOtp` disparaissent des types.
 * On reconstruit le type avec un tuple, à partir des types officiels de Better Auth.
 * TODO : supprimer ce contournement quand Neon aura corrigé ses types (problème à leur signaler).
 */
type ClientNeonAuth = ReturnType<typeof creerClientBetterAuthReact<{ plugins: [ReturnType<typeof emailOTPClient>] }>>;

/*
 * Client Neon Auth (Managed Better Auth), adaptateur React pour disposer de useSession().
 * L'auth vit sur *.neon.tech, l'app sur localhost : `credentials: "include"` fait
 * envoyer le cookie de session sur ces requêtes cross-origin.
 */
const client = createAuthClient(url, {
  adapter: BetterAuthReactAdapter({ fetchOptions: { credentials: "include" } }),
});

// Le cast ci-dessous repose sur une seule hypothèse : le plugin est chargé. On la vérifie dès le démarrage.
const otp = (client as Partial<ClientNeonAuth>).emailOtp;
if (typeof otp?.sendVerificationOtp !== "function") {
  throw new Error("Plugin email-otp absent du client Neon Auth : vérifier la version de @neon/neon-js.");
}

export const authClient = client as unknown as ClientNeonAuth;

export function envoyerCode(email: string) {
  return authClient.emailOtp.sendVerificationOtp({ email, type: "sign-in" });
}

export function seConnecterAvecCode(email: string, code: string) {
  return authClient.signIn.emailOtp({ email, otp: code });
}

/**
 * JWT de la session courante (15 min, renouvelé par le SDK), à envoyer à notre API.
 * Spécificité Neon : son adaptateur place le JWT (lu dans l'en-tête `set-auth-jwt`) dans
 * `session.token`, là où Better Auth seul mettrait le jeton de session opaque.
 */
export async function jetonApi(): Promise<string | undefined> {
  const { data } = await authClient.getSession();
  return data?.session.token;
}
