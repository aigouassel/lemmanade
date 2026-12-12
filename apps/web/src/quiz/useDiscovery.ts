import { DiscoveryDraw, DiscoveryQuiz, Reveal } from "@lemmanade/shared";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "../api.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type DiscoveryState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quiz: DiscoveryQuiz };

/**
 * A quiz for discovery mode, read by its slug: an existing quiz, someone's, statements only.
 * A quiz doesn't change once ready: kept for good.
 */
export function useDiscoveryQuiz(slug: string) {
  const query = useQuery({
    queryKey: keys.discoveryQuiz(slug),
    queryFn: async ({ signal }) => DiscoveryQuiz.parse(await publicRequest("GET", `/discovery/${slug}`, { signal })),
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
  const state = queryState(query);
  const discovery: DiscoveryState =
    state.kind === "ok" ? { kind: "ok", quiz: state.data } : state.kind === "missing" ? { kind: "error", message: "Ce quiz n’existe pas." } : state;
  return discovery;
}

/** The slug of a ready quiz drawn at random; throws when there is none yet (404). */
export async function drawDiscoveryQuiz(): Promise<string> {
  return DiscoveryDraw.parse(await publicRequest("GET", "/discovery")).slug;
}

/** The solution of a discovery question; the answer is sent (the API requires one) but never stored. */
export async function revealDiscovery(questionId: string, content: string): Promise<Reveal> {
  return Reveal.parse(await publicRequest("POST", `/discovery/questions/${questionId}/reveal`, { body: { content } }));
}
