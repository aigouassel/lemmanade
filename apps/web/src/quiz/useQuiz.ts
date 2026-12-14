import { QuizBySlug, QuizDetail, type PublicQuiz } from "@terramath/shared";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest, optionalRequest } from "../api.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type QuizState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  /** The signed-in owner: answers, corrections, solutions. */
  | { kind: "owner"; quiz: QuizDetail }
  /** Anyone else, signed in or not: the statements only. */
  | { kind: "public"; quiz: PublicQuiz };

/** How often the quiz is reloaded while Claude grades an answer. */
const POLL_INTERVAL_MS = 3_000;

const isGrading = (page: QuizBySlug | undefined) =>
  page?.access === "owner" && page.quiz.questions.some((q) => q.answer?.gradingStatus === "grading");

/**
 * A quiz by its slug (its shared URL). Its owner can save an answer and ask for its correction
 * (the API answers both with the updated quiz, written straight into the cache); while a
 * correction runs, the quiz reloads itself until it lands. Anyone else reads the statements.
 */
export function useQuiz(slug: string) {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: keys.quiz(slug),
    queryFn: async ({ signal }) => QuizBySlug.parse(await optionalRequest("GET", `/quizzes/by-slug/${slug}`, { signal })),
    refetchInterval: (q) => (isGrading(q.state.data) ? POLL_INTERVAL_MS : false),
  });
  const state = queryState(query);
  const quiz: QuizState =
    state.kind === "ok"
      ? state.data.access === "owner"
        ? { kind: "owner", quiz: state.data.quiz }
        : { kind: "public", quiz: state.data.quiz }
      : state.kind === "missing"
        ? { kind: "error", message: "Ce quiz n'existe pas." }
        : state;

  /** Mutations go by id: only the owner has it. */
  const quizId = () => {
    const data = query.data;
    if (data?.access !== "owner") throw new Error("Only the quiz's owner can answer it");
    return data.quiz.id;
  };

  /** The updated quiz goes into the cache; the registry (grades, totals) and usage will reload. */
  const settle = async (data: unknown) => {
    client.setQueryData(keys.quiz(slug), { access: "owner", quiz: QuizDetail.parse(data) } satisfies QuizBySlug);
    await client.invalidateQueries({ queryKey: keys.registry(), exact: true });
  };

  /** Throws on failure: the caller shows the error next to the answer. */
  const saveAnswer = async (position: number, content: string) => {
    await settle(await apiRequest("PUT", `/quizzes/${quizId()}/answers/${position}`, { body: { content } }));
  };

  /** Starts Claude's correction of the saved answer; throws on failure, like `saveAnswer`. */
  const requestGrading = async (position: number) => {
    await settle(await apiRequest("POST", `/quizzes/${quizId()}/answers/${position}/grading`));
    // A correction costs: the usage report changes once it lands.
    await client.invalidateQueries({ queryKey: ["account", "usage"] });
  };

  return { state: quiz, saveAnswer, requestGrading };
}
