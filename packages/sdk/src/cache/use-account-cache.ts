import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { keys } from "./keys.ts";

/** Who is signed in: an id, `null` for nobody, `undefined` while the session is still being read. */
export type AccountId = string | null | undefined;

/**
 * Whether the account's cached data now belongs to someone else: sign-out, a session that
 * expires, or another user signing in on the same browser. Nothing changes while the session is
 * being read, and the first answer is not a change (the cache holds nobody's data yet).
 */
export function accountChanged(previous: AccountId, next: AccountId): boolean {
  if (previous === undefined || next === undefined) return false;
  return previous !== next;
}

/**
 * Drops the account's cached data whenever the signed-in user changes (see `accountChanged`).
 * Public data stays.
 */
export function useAccountCache(userId: AccountId) {
  const client = useQueryClient();
  const previous = useRef<AccountId>(undefined);
  useEffect(() => {
    if (userId === undefined) return;
    if (accountChanged(previous.current, userId)) client.removeQueries({ queryKey: keys.account });
    previous.current = userId;
  }, [client, userId]);
}
