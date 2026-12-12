import { DiscoveryQuiz, Reveal } from "@lemmanade/shared";
import { useQuery } from "@tanstack/react-query";
import { publicRequest } from "../api.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type DiscoveryState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quiz: DiscoveryQuiz };

/**
 * A discovery quiz, drawn at random from the bank by the public API: no account, nothing
 * stored. The draw is kept until `redraw` (never stale): leaving the page and coming back
 * finds the same questions.
 */
export function useDiscovery() {
  const query = useQuery({
    queryKey: keys.discovery(),
    queryFn: async ({ signal }) => DiscoveryQuiz.parse(await publicRequest("GET", "/discovery", { signal })),
    staleTime: Infinity,
    refetchOnWindowFocus: false,
  });
  const state = queryState(query);
  const discovery: DiscoveryState =
    // A redraw shows the loading state, not the previous questions.
    query.isFetching ? { kind: "loading" } : state.kind === "ok" ? { kind: "ok", quiz: state.data } : state.kind === "missing" ? { kind: "error", message: "Aucune question à tirer." } : state;
  return { state: discovery, redraw: () => void query.refetch() };
}

/** The solution of a discovery question; the answer is sent (the API requires one) but never stored. */
export async function revealDiscovery(questionId: string, content: string): Promise<Reveal> {
  return Reveal.parse(await publicRequest("POST", `/discovery/questions/${questionId}/reveal`, { body: { content } }));
}
