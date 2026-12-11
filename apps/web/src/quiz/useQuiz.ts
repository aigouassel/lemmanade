import { QuizDetail } from "@lemmanade/shared";
import { useCallback, useEffect, useState } from "react";
import { ApiError, apiGet, apiRequest } from "../api.ts";
import { apiErrorMessage } from "../i18n/labels.ts";

export type QuizState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quiz: QuizDetail };

export const quizErrorMessage = (err: unknown) =>
  err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";

/** A quiz for its page, and saving an answer (the API answers with the updated quiz). */
export function useQuiz(id: string) {
  const [state, setState] = useState<QuizState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    apiGet(`/quizzes/${id}`, controller.signal)
      .then((data) => setState({ kind: "ok", quiz: QuizDetail.parse(data) }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setState({ kind: "error", message: quizErrorMessage(err) });
      });
    return () => controller.abort();
  }, [id]);

  /** Throws on failure: the caller shows the error next to the answer. */
  const saveAnswer = useCallback(
    async (position: number, content: string) => {
      const data = await apiRequest("PUT", `/quizzes/${id}/answers/${position}`, { body: { content } });
      setState({ kind: "ok", quiz: QuizDetail.parse(data) });
    },
    [id],
  );

  return { state, saveAnswer };
}
