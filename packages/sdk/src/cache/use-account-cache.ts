import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { keys } from "./keys.ts";

/**
 * Drops the account's cached data whenever the signed-in user changes: sign-out, a session
 * that expires, or someone else signing in on the same browser. Public data stays.
 * `userId` is `undefined` while the session is still being read: nothing changes then.
 */
export function useAccountCache(userId: string | null | undefined) {
  const client = useQueryClient();
  const previous = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    if (userId === undefined) return;
    if (previous.current !== undefined && previous.current !== userId) client.removeQueries({ queryKey: keys.account });
    previous.current = userId;
  }, [client, userId]);
}
