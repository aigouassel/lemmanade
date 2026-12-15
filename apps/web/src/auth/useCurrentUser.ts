import { createContext, useContext } from "react";
import type { CurrentUser } from "./currentUser.ts";

export type CurrentUserValue = {
  /** Who is using the app: `loading`, `visitor` or `signedIn` with the session user. */
  current: CurrentUser;
  /** The session ended without the user asking (the API refused it): offer to sign in again. */
  expired: boolean;
  /** Ends the session. The account's cached data goes with it. */
  signOut: () => Promise<void>;
};

export const CurrentUserContext = createContext<CurrentUserValue | null>(null);

/**
 * The only way a page learns who is signed in. Nothing outside `auth/` reads the auth client's
 * session.
 */
export function useCurrentUser(): CurrentUserValue {
  const value = useContext(CurrentUserContext);
  if (!value) throw new Error("useCurrentUser must be used inside <CurrentUserProvider>");
  return value;
}
