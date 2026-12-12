import { NotionDetail } from "@lemmanade/shared";
import { useEffect, useState } from "react";
import { ApiError, publicRequest } from "../api.ts";
import { quizErrorMessage } from "../quiz/useQuiz.ts";

export type NotionState =
  | { kind: "loading" }
  | { kind: "missing" }
  | { kind: "error"; message: string }
  | { kind: "ok"; detail: NotionDetail };

/** A notion and its neighbours, from the public API (no account needed). */
export function useNotion(slug: string): NotionState {
  const [state, setState] = useState<NotionState>({ kind: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    setState({ kind: "loading" });
    publicRequest("GET", `/notions/${encodeURIComponent(slug)}`, { signal: controller.signal })
      .then((body) => setState({ kind: "ok", detail: NotionDetail.parse(body) }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        if (err instanceof ApiError && err.status === 404) setState({ kind: "missing" });
        else setState({ kind: "error", message: quizErrorMessage(err) });
      });
    return () => controller.abort();
  }, [slug]);
  return state;
}
