import { NotionGraph } from "@lemmanade/shared";
import { useEffect, useState } from "react";
import { publicRequest } from "../api.ts";
import { quizErrorMessage } from "../quiz/useQuiz.ts";

export type NotionGraphState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; graph: NotionGraph };

/** The whole notion graph, from the public API (no account needed). */
export function useNotionGraph(): NotionGraphState {
  const [state, setState] = useState<NotionGraphState>({ kind: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    publicRequest("GET", "/notions", { signal: controller.signal })
      .then((body) => setState({ kind: "ok", graph: NotionGraph.parse(body) }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setState({ kind: "error", message: quizErrorMessage(err) });
      });
    return () => controller.abort();
  }, []);
  return state;
}
