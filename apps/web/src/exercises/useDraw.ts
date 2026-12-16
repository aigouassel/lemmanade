import { Draw, LatestDraw, NotionDetail } from "@terramath/sdk";
import { keys } from "@terramath/sdk/cache";
import { useQuery, useQueryClient, type QueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest, publicRequest } from "../api.ts";

/** How often a draw is asked about while Claude writes and verifies. */
const POLL_INTERVAL_MS = 3_000;

/**
 * The user's latest draw as the cache holds it. `followed`: this session saw it generating, so
 * its outcome is news to show; a draw that was already over when the page opened is not.
 */
export type Followed = { draw: Draw | null; followed: boolean };

/**
 * The latest draw after a new reading, given what the cache held: followed while it generates,
 * and still followed once over if it is the draw that was being followed. `justEnded`: it ended
 * between the two readings.
 */
export function followDraw(before: Followed | undefined, draw: Draw | null): Followed & { justEnded: boolean } {
  const wasFollowed = before?.followed === true && draw !== null && before.draw?.id === draw.id;
  const generating = draw?.status === "generating";
  return { draw, followed: generating || wasFollowed, justEnded: wasFollowed && !generating && before.draw?.status === "generating" };
}

/**
 * The notion's page lists its exercises from a public resource the browser keeps five minutes:
 * read it again past that cache, so the new exercise is in the list at once.
 */
async function refreshNotion(client: QueryClient, slug: string) {
  const detail = NotionDetail.parse(await publicRequest("GET", `/notions/${encodeURIComponent(slug)}`, { fresh: true }));
  client.setQueryData(keys.notion(slug), detail);
}

/**
 * The signed-in user's latest draw of an exercise, and the action that starts one. While it is
 * generating the draw is asked about every few seconds: the API has no push channel. For a
 * signed-in user only (the route needs a token).
 */
export function useDraw() {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: keys.latestDraw(),
    queryFn: async ({ signal }): Promise<Followed> => {
      const { draw } = LatestDraw.parse(await apiGet("/draws/latest", signal));
      const { justEnded, followed } = followDraw(client.getQueryData<Followed>(keys.latestDraw()), draw);
      // It just ended under our eyes: its exercise joins the notion's list, its cost the usage.
      if (draw && justEnded) {
        void client.invalidateQueries({ queryKey: ["account", "usage"] });
        if (draw.status === "ready") await refreshNotion(client, draw.notion.slug).catch(() => {});
      }
      return { draw, followed };
    },
    refetchInterval: (q) => (q.state.data?.draw?.status === "generating" ? POLL_INTERVAL_MS : false),
  });

  /** Starts a draw on a notion; throws on a refusal (no key, a draw already generating). */
  const start = async (slug: string) => {
    const draw = Draw.parse(await apiRequest("POST", `/notions/${encodeURIComponent(slug)}/draws`));
    client.setQueryData<Followed>(keys.latestDraw(), { draw, followed: true });
  };

  return { draw: query.data?.draw ?? null, followed: query.data?.followed ?? false, start };
}
