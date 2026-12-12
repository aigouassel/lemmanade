import { useEffect, useState } from "react";
import { ApiError, publicRequest } from "./api.ts";
import { quizErrorMessage } from "./quiz/useQuiz.ts";

export type PublicResource<T> =
  | { kind: "loading" }
  | { kind: "missing" }
  | { kind: "error"; message: string }
  | { kind: "ok"; data: T };

/** A resource of the public API (no account needed), read again when `path` changes; a 404 is "missing". */
export function usePublicResource<T>(path: string, parse: (body: unknown) => T): PublicResource<T> {
  const [state, setState] = useState<PublicResource<T>>({ kind: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    publicRequest("GET", path, { signal: controller.signal })
      .then((body) => setState({ kind: "ok", data: parse(body) }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (err instanceof ApiError && err.status === 404) setState({ kind: "missing" });
        else setState({ kind: "error", message: quizErrorMessage(err) });
      });
    return () => controller.abort();
    // `parse` is left out on purpose: a new closure each render, the same schema every time.
  }, [path]);
  return state;
}
