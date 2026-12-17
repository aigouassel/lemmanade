import type { ReactNode } from "react";
import { useCurrentUser } from "./useCurrentUser.ts";

export type ByAccountProps = {
  /** What a visitor sees: nobody is signed in. */
  visitor: ReactNode;
  /** What a signed-in user sees. */
  signedIn: ReactNode;
};

/**
 * The one place a page forks on who is using it: each side holds all the logic of its own
 * profile, so nothing under it asks again. Nothing while the session is being read.
 */
export function ByAccount({ visitor, signedIn }: ByAccountProps) {
  const { current } = useCurrentUser();
  if (current.kind === "loading") return null;
  return current.kind === "signedIn" ? signedIn : visitor;
}
