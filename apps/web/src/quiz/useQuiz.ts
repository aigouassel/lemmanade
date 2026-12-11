import { QuizDetail } from "@lemmanade/shared";
import { useCallback, useEffect, useState } from "react";
import { ApiError, apiGet, apiRequest } from "../api.ts";
import { apiErrorMessage } from "../i18n/labels.ts";

export type QuizState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quiz: QuizDetail };

export const quizErrorMessage = (err: unknown) =>
  err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";

/** How often the quiz is reloaded while Claude grades an answer. */
const POLL_INTERVAL_MS = 3_000;

/**
 * A quiz for its page, saving an answer and asking for its correction (the API answers both
 * with the updated quiz). While a correction runs, the quiz reloads itself until it lands.
 */
export function useQuiz(id: string) {
  const [state, setState] = useState<QuizState>({ kind: "loading" });

  const load = useCallback(
    async (signal: AbortSignal) => {
      try {
        setState({ kind: "ok", quiz: QuizDetail.parse(await apiGet(`/quizzes/${id}`, signal)) });
      } catch (err) {
        if (!signal.aborted) setState({ kind: "error", message: quizErrorMessage(err) });
      }
    },
    [id],
  );

  useEffect(() => {
    const controller = new AbortController();
    void load(controller.signal);
    return () => controller.abort();
  }, [load]);

  const grading = state.kind === "ok" && state.quiz.questions.some((q) => q.answer?.gradingStatus === "grading");

  useEffect(() => {
    if (!grading) return;
    const controller = new AbortController();
    const timer = setInterval(() => void load(controller.signal), POLL_INTERVAL_MS);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [grading, load]);

  /** Throws on failure: the caller shows the error next to the answer. */
  const saveAnswer = useCallback(
    async (position: number, content: string) => {
      const data = await apiRequest("PUT", `/quizzes/${id}/answers/${position}`, { body: { content } });
      setState({ kind: "ok", quiz: QuizDetail.parse(data) });
    },
    [id],
  );

  /** Starts Claude's correction of the saved answer; throws on failure, like `saveAnswer`. */
  const requestGrading = useCallback(
    async (position: number) => {
      const data = await apiRequest("POST", `/quizzes/${id}/answers/${position}/grading`);
      setState({ kind: "ok", quiz: QuizDetail.parse(data) });
    },
    [id],
  );

  return { state, saveAnswer, requestGrading };
}
