import { AnthropicKeyStatus } from "@lemmanade/shared";
import { useCallback, useEffect, useState } from "react";
import { ApiError, apiGet, apiRequest } from "../api.ts";
import { apiErrorMessage } from "../i18n/labels.ts";

export type AnthropicKeyState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; status: AnthropicKeyStatus };

export function errorMessage(err: unknown): string {
  return err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";
}

/**
 * The signed-in user's Anthropic key status, plus save/remove actions.
 * `save` and `remove` throw on failure, so the form can show the error next to the input.
 */
export function useAnthropicKey() {
  const [state, setState] = useState<AnthropicKeyState>({ kind: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    apiGet("/anthropic-key", controller.signal)
      .then((data) => setState({ kind: "ready", status: AnthropicKeyStatus.parse(data) }))
      .catch((err: unknown) => {
        if (!controller.signal.aborted) setState({ kind: "error", message: errorMessage(err) });
      });
    return () => controller.abort();
  }, []);

  const save = useCallback(async (key: string) => {
    const status = AnthropicKeyStatus.parse(await apiRequest("PUT", "/anthropic-key", { body: { key } }));
    setState({ kind: "ready", status });
  }, []);

  const remove = useCallback(async () => {
    await apiRequest("DELETE", "/anthropic-key");
    setState({ kind: "ready", status: { present: false } });
  }, []);

  return { state, save, remove };
}
