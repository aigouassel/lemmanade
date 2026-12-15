import { useAccountCache } from "@terramath/sdk/cache";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { authClient } from "./client.ts";
import { currentUserState, sessionExpired } from "./currentUser.ts";
import { onSessionRefused } from "./sessionRefused.ts";
import { CurrentUserContext, type CurrentUserValue } from "./useCurrentUser.ts";

/**
 * Owns everything the app knows about who is signed in: reads the session (the only place that
 * does), drops the account's cached data when the user changes, and notices a session that
 * expired under the user's feet.
 */
export function CurrentUserProvider({ children }: { children: ReactNode }) {
  const session = authClient.useSession();
  const current = useMemo(
    () => currentUserState({ isPending: session.isPending, data: session.data }),
    [session.isPending, session.data],
  );
  const userId = current.kind === "signedIn" ? current.user.id : null;
  useAccountCache(current.kind === "loading" ? undefined : userId);

  // The API refused the session since the last sign-in.
  const [refused, setRefused] = useState(false);

  // Listeners below are subscribed once: they read the latest values through refs.
  const signedIn = useRef(false);
  const refetch = useRef(session.refetch);
  useEffect(() => {
    signedIn.current = current.kind === "signedIn";
    refetch.current = session.refetch;
  });

  // A refused token: remember it, and read the session again to learn whether it is gone.
  useEffect(
    () =>
      onSessionRefused(() => {
        if (!signedIn.current) return;
        setRefused(true);
        void refetch.current();
      }),
    [],
  );

  // Someone signed in (again): what was refused before no longer counts.
  useEffect(() => {
    if (userId !== null) setRefused(false);
  }, [userId]);

  const signOut = useCallback(async () => {
    setRefused(false);
    await authClient.signOut();
  }, []);

  const value = useMemo<CurrentUserValue>(
    () => ({ current, expired: sessionExpired(refused, current), signOut }),
    [current, refused, signOut],
  );

  return <CurrentUserContext value={value}>{children}</CurrentUserContext>;
}
