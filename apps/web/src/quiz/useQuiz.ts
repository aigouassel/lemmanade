import { QuizBySlug, type PublicQuiz, type QuizDetail } from "@terramath/sdk";
import { useQuery } from "@tanstack/react-query";
import { optionalRequest } from "../api.ts";
import { keys } from "@terramath/sdk/cache";
import { pageState } from "../pageState.ts";

export type QuizState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  /** The signed-in owner: statements, solutions, and what the quiz cost. */
  | { kind: "owner"; quiz: QuizDetail }
  /** Anyone else, signed in or not: statements and solutions. */
  | { kind: "public"; quiz: PublicQuiz };

/** A quiz by its slug (its shared URL), as its owner or anyone else reads it. Read only. */
export function useQuiz(slug: string) {
  const query = useQuery({
    queryKey: keys.quiz(slug),
    queryFn: async ({ signal }) => QuizBySlug.parse(await optionalRequest("GET", `/quizzes/by-slug/${slug}`, { signal })),
  });
  const state = pageState(query);
  const quiz: QuizState =
    state.kind === "ok"
      ? state.data.access === "owner"
        ? { kind: "owner", quiz: state.data.quiz }
        : { kind: "public", quiz: state.data.quiz }
      : state.kind === "missing"
        ? { kind: "error", message: "Ce quiz n'existe pas." }
        : state;
  return { state: quiz };
}
