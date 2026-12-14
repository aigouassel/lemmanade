import { NotionGraph } from "@terramath/sdk";
import { usePublicResource } from "../usePublicResource.ts";
import { keys } from "@terramath/sdk/cache";

export type NotionGraphState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; graph: NotionGraph };

/** The whole notion graph, from the public API (no account needed). */
export function useNotionGraph(): NotionGraphState {
  const state = usePublicResource(keys.notionGraph(), "/notions", (body) => NotionGraph.parse(body));
  if (state.kind === "ok") return { kind: "ok", graph: state.data };
  if (state.kind === "missing") return { kind: "error", message: "La carte est introuvable." };
  return state;
}
