import { QuizDetail } from "@lemmanade/shared";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest } from "../api.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type QuizState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quiz: QuizDetail };

/** How often the quiz is reloaded while Claude grades an answer. */
const POLL_INTERVAL_MS = 3_000;

const isGrading = (quiz: QuizDetail | undefined) => quiz?.questions.some((q) => q.answer?.gradingStatus === "grading") ?? false;

/**
 * A quiz for its page, saving an answer and asking for its correction (the API answers both
 * with the updated quiz, written straight into the cache). While a correction runs, the quiz
 * reloads itself until it lands.
 */
export function useQuiz(id: string) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: keys.quiz(id),
    queryFn: async ({ signal }) => QuizDetail.parse(await apiGet(`/quizzes/${id}`, signal)),
    refetchInterval: (q) => (isGrading(q.state.data) ? POLL_INTERVAL_MS : false),
  });
  const state = queryState(query);
  const quiz: QuizState =
    state.kind === "ok" ? { kind: "ok", quiz: state.data } : state.kind === "missing" ? { kind: "error", message: "Ce quiz n'existe plus." } : state;

  /** The updated quiz goes into the cache; the registry (grades, totals) and usage will reload. */
  const settle = async (data: unknown) => {
    client.setQueryData(keys.quiz(id), QuizDetail.parse(data));
    await client.invalidateQueries({ queryKey: keys.registry(), exact: true });
  };

  /** Throws on failure: the caller shows the error next to the answer. */
  const saveAnswer = async (position: number, content: string) => {
    await settle(await apiRequest("PUT", `/quizzes/${id}/answers/${position}`, { body: { content } }));
  };

  /** Starts Claude's correction of the saved answer; throws on failure, like `saveAnswer`. */
  const requestGrading = async (position: number) => {
    await settle(await apiRequest("POST", `/quizzes/${id}/answers/${position}/grading`));
    // A correction costs: the usage report changes once it lands.
    await client.invalidateQueries({ queryKey: ["account", "usage"] });
  };

  return { state: quiz, saveAnswer, requestGrading };
}
