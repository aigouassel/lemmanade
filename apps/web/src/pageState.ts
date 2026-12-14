import { queryState, type QueryState } from "@terramath/sdk/cache";
import { errorMessage } from "./i18n/labels.ts";

/** A query as a page reads it: like the SDK's `QueryState`, with a failure as its French message. */
export type PageState<T> = Exclude<QueryState<T>, { kind: "error" }> | { kind: "error"; message: string };

/**
 * `queryState` of the SDK, for the pages: the SDK keeps the error of a failure (it knows no
 * interface text), and the app turns it into a message (the API sends codes, the front translates).
 */
export function pageState<T>(query: Parameters<typeof queryState<T>>[0]): PageState<T> {
  const state = queryState(query);
  return state.kind === "error" ? { kind: "error", message: errorMessage(state.error) } : state;
}
