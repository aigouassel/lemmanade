/*
 * Where to go once signed in. The sign-in page receives the page that was asked for in its
 * address (`/connexion?retour=/parametres`), not in the router's state: signing in with Google
 * leaves the app and comes back, and only an address survives that trip.
 */
const SIGN_IN = "/connexion";
const PARAM = "retour";
// `/connexion?inscription`: the same page under the title "Créer un compte".
const SIGN_UP = "inscription";
const HOME = "/";

// Any origin will do: it only serves to tell a path of this app from an address elsewhere.
const BASE = "https://app.invalid";

/**
 * The address of the sign-in page that leads back to `from` (a path of this app, with its
 * query). `signUp` opens it as "Créer un compte".
 */
export function signInPath(from: string, { signUp = false }: { signUp?: boolean } = {}): string {
  const back = internalPath(from);
  const query = [signUp ? SIGN_UP : "", back === HOME ? "" : new URLSearchParams({ [PARAM]: back }).toString()].filter(Boolean);
  return query.length > 0 ? `${SIGN_IN}?${query.join("&")}` : SIGN_IN;
}

/** The page to open after signing in: the one asked for, or home. */
export function returnPath(params: URLSearchParams): string {
  return internalPath(params.get(PARAM));
}

/**
 * `value` if it is a path of this app, home otherwise. The parameter comes from the address
 * bar, so anyone can write it: an address that leads elsewhere (`https://…`, `//host`, `/\host`)
 * must never be followed, and the sign-in page is no place to come back to.
 */
function internalPath(value: string | null): string {
  if (!value || !value.startsWith("/")) return HOME;
  let url: URL;
  try {
    url = new URL(value, BASE);
  } catch {
    return HOME;
  }
  if (url.origin !== BASE) return HOME;
  if (url.pathname === SIGN_IN) return HOME;
  return `${url.pathname}${url.search}${url.hash}`;
}
