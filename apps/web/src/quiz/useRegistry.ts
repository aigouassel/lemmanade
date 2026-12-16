import { QuizSummary, type QuizInput } from "@terramath/sdk";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest } from "../api.ts";
import { keys } from "@terramath/sdk/cache";
import { pageState } from "../pageState.ts";

export type RegistryState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ok"; quizzes: QuizSummary[] };

/** How often the registry is reloaded while Claude prepares a quiz. */
const POLL_INTERVAL_MS = 5_000;

const isGenerating = (quizzes: QuizSummary[] | undefined) => quizzes?.some((q) => q.status === "generating") ?? false;

/**
 * The user's registry. While a quiz is generating, it reloads itself every few seconds until
 * the quiz turns ready or failed: the API has no push channel, so the page asks.
 */
export function useRegistry() {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: keys.registry(),
    // Validate the response with the shared schema: if the API drifts, it shows up here.
    queryFn: async ({ signal }) => QuizSummary.array().parse(await apiGet("/quizzes", signal)),
    refetchInterval: (q) => (isGenerating(q.state.data) ? POLL_INTERVAL_MS : false),
  });
  const state = pageState(query);
  const registry: RegistryState =
    state.kind === "ok" ? { kind: "ok", quizzes: state.data } : state.kind === "missing" ? { kind: "error", message: "Quiz introuvables." } : state;

  /** Asks for a new quiz on these criteria; throws on failure. It appears as "generating", then the registry polls. */
  const startQuiz = async (criteria: QuizInput) => {
    await apiRequest("POST", "/quizzes", { body: criteria });
    await client.invalidateQueries({ queryKey: keys.registry() });
  };

  /** Removes a failed quiz; throws on failure. Its usage line stays, so usage is not touched. */
  const removeQuiz = async (id: string) => {
    await apiRequest("DELETE", `/quizzes/${id}`);
    await client.invalidateQueries({ queryKey: keys.registry(), exact: true });
  };

  return { state: registry, generating: isGenerating(query.data), startQuiz, removeQuiz };
}
