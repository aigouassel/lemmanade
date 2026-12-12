import { AnthropicKeyStatus } from "@lemmanade/shared";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiGet, apiRequest } from "../api.ts";
import { keys } from "../data/keys.ts";
import { queryState } from "../data/queryState.ts";

export type AnthropicKeyState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; status: AnthropicKeyStatus };

/**
 * The signed-in user's Anthropic key status, plus save/remove actions, shared by every page
 * through the cache (the registry and the settings read the same entry).
 * `save` and `remove` throw on failure, so the form can show the error next to the input.
 */
export function useAnthropicKey() {
  const client = useQueryClient();
  const query = useQuery({
    queryKey: keys.anthropicKey(),
    queryFn: async ({ signal }) => AnthropicKeyStatus.parse(await apiGet("/anthropic-key", signal)),
  });
  const state = queryState(query);
  const key: AnthropicKeyState =
    state.kind === "ok" ? { kind: "ready", status: state.data } : state.kind === "missing" ? { kind: "error", message: "Statut de la clé introuvable." } : state;

  const save = async (value: string) => {
    const status = AnthropicKeyStatus.parse(await apiRequest("PUT", "/anthropic-key", { body: { key: value } }));
    client.setQueryData(keys.anthropicKey(), status);
  };

  const remove = async () => {
    await apiRequest("DELETE", "/anthropic-key");
    client.setQueryData<AnthropicKeyStatus>(keys.anthropicKey(), { present: false });
  };

  return { state: key, save, remove };
}
