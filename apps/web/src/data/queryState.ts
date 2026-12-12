import type { UseQueryResult } from "@tanstack/react-query";
import { ApiError } from "../api.ts";
import { errorMessage } from "../i18n/labels.ts";

export type QueryState<T> =
  | { kind: "loading" }
  | { kind: "missing" }
  | { kind: "error"; message: string }
  | { kind: "ok"; data: T };

/**
 * A query as the pages read it. Data already there wins over a failed background refresh
 * (the page keeps what it shows); a 404 is "missing", its own screen; other failures carry
 * the French message of their error code.
 */
export function queryState<T>(query: Pick<UseQueryResult<T>, "data" | "error" | "status">): QueryState<T> {
  if (query.data !== undefined) return { kind: "ok", data: query.data };
  if (query.status === "pending") return { kind: "loading" };
  if (query.error instanceof ApiError && query.error.status === 404) return { kind: "missing" };
  return { kind: "error", message: errorMessage(query.error) };
}
