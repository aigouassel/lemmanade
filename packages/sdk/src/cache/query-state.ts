import type { UseQueryResult } from "@tanstack/react-query";
import { ApiError } from "../api-error.ts";

export type QueryState<T> =
  | { kind: "loading" }
  | { kind: "missing" }
  | { kind: "error"; error: unknown }
  | { kind: "ok"; data: T };

/**
 * A query as the pages read it. Data already there wins over a failed background refresh
 * (the page keeps what it shows); a 404 is "missing", its own screen; other failures carry
 * their error, which the app turns into a message (the API sends codes, the front translates).
 */
export function queryState<T>(query: Pick<UseQueryResult<T>, "data" | "error" | "status">): QueryState<T> {
  if (query.data !== undefined) return { kind: "ok", data: query.data };
  if (query.status === "pending") return { kind: "loading" };
  if (query.error instanceof ApiError && query.error.status === 404) return { kind: "missing" };
  return { kind: "error", error: query.error };
}
