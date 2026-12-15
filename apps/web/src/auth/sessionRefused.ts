/*
 * The link between the API calls (plain functions, outside React) and the current user (a React
 * context): `api.ts` reports that the API refused the session, `CurrentUserProvider` listens.
 */
type Listener = () => void;

const listeners = new Set<Listener>();

/** The API codes that mean "no valid session", as opposed to any other 401. */
const REFUSAL_CODES = new Set(["authentication_required", "invalid_token"]);

export function isSessionRefusal(status: number, code: string | undefined): boolean {
  return status === 401 && code !== undefined && REFUSAL_CODES.has(code);
}

/** Called by the API layer when a call that carried (or needed) a session was refused. */
export function reportSessionRefused(): void {
  for (const listener of listeners) listener();
}

/** Subscribes to refusals; returns the function that unsubscribes. */
export function onSessionRefused(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
