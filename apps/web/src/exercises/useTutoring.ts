import { TutoringState, type TutoringSession } from "@terramath/sdk";
import { keys } from "@terramath/sdk/cache";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest } from "../api.ts";

/** How often the session is asked about while the tutor writes its reply. */
const POLL_INTERVAL_MS = 3_000;

/** Whether the last message still waits for its reply. */
export function isReplying(session: TutoringSession | null | undefined): boolean {
  return session?.exchanges.at(-1)?.reply.status === "pending";
}

/**
 * The signed-in student's most recent tutoring session on an exercise, and its actions. While a
 * reply is being written the session is asked about every few seconds: the API has no push
 * channel. Every action answers with the session as it now stands. For a signed-in user only.
 */
export function useTutoring(questionId: string) {
  const client = useQueryClient();
  const key = keys.tutoring(questionId);
  const base = `/exercises/${encodeURIComponent(questionId)}/tutoring`;

  const query = useQuery({
    queryKey: key,
    queryFn: async ({ signal }) => {
      const { session } = TutoringState.parse(await apiGet(base, signal));
      // A reply just landed under our eyes: its cost joins the usage.
      if (isReplying(client.getQueryData<TutoringSession | null>(key)) && !isReplying(session)) {
        void client.invalidateQueries({ queryKey: ["account", "usage"] });
      }
      return session;
    },
    refetchInterval: (q) => (isReplying(q.state.data) ? POLL_INTERVAL_MS : false),
  });

  /** Stores what an action answered: the session as it now stands. Throws on a refusal. */
  const act = async (path: string, body?: unknown) => {
    const { session } = TutoringState.parse(await apiRequest("POST", `${base}${path}`, body === undefined ? {} : { body }));
    client.setQueryData(key, session);
  };

  return {
    state: query.isPending ? ({ kind: "loading" } as const) : query.isError ? ({ kind: "error", error: query.error } as const) : ({ kind: "ready", session: query.data ?? null } as const),
    send: (message: string) => act("/messages", { message }),
    retry: () => act("/retry"),
    restart: () => act("/restart"),
  };
}
