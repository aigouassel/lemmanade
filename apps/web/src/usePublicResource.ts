import { useQuery, type QueryKey } from "@tanstack/react-query";
import { publicRequest } from "./api.ts";
import { queryState, type QueryState } from "./data/queryState.ts";

export type PublicResource<T> = QueryState<T>;

/**
 * A resource of the public API (no account needed), through the shared cache: shown at once
 * when already loaded, refreshed after five minutes. A 404 is "missing".
 */
export function usePublicResource<T>(key: QueryKey, path: string, parse: (body: unknown) => T): PublicResource<T> {
  const query = useQuery({
    queryKey: key,
    queryFn: async ({ signal }) => parse(await publicRequest("GET", path, { signal })),
  });
  return queryState(query);
}
