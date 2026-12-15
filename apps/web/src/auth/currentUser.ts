/** What the app keeps of the signed-in user's session. The student (level, domains) is `useStudent`. */
export type SessionUser = { id: string; email: string };

/**
 * Who is using the app, as every page reads it:
 *   loading   the session is still being read: show nothing that depends on it
 *   visitor   nobody is signed in
 *   signedIn  someone is, with their session user
 */
export type CurrentUser = { kind: "loading" } | { kind: "visitor" } | { kind: "signedIn"; user: SessionUser };

/** The part of the auth client's session this app reads. */
export type SessionRead = {
  isPending: boolean;
  data: { user: { id: string; email: string } } | null | undefined;
};

/**
 * The current user from the auth client's session. A session already known wins over a read in
 * progress, so re-reading it never flashes the interface back to "loading".
 */
export function currentUserState(session: SessionRead): CurrentUser {
  if (session.data) {
    const { id, email } = session.data.user;
    return { kind: "signedIn", user: { id, email } };
  }
  return session.isPending ? { kind: "loading" } : { kind: "visitor" };
}

/**
 * Whether the session ended without the user asking: the API refused their token, and reading
 * the session again found nobody. A refusal alone is not enough (the session may still be
 * valid), nor is a visitor alone (they may have signed out).
 */
export function sessionExpired(refused: boolean, current: CurrentUser): boolean {
  return refused && current.kind === "visitor";
}
