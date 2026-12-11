import { QuizSummary } from "@lemmanade/shared";
import { useCallback, useEffect, useState } from "react";
import { ApiError, apiGet } from "../api.ts";
import { apiErrorMessage } from "../i18n/labels.ts";

export type RegistryState =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ok"; quizzes: QuizSummary[] };

/** How often the registry is reloaded while Claude prepares a quiz. */
const POLL_INTERVAL_MS = 5_000;

/**
 * The user's registry. While a quiz is generating, it reloads itself every few seconds until
 * the quiz turns ready or failed: the API has no push channel, so the page asks.
 */
export function useRegistry() {
  const [state, setState] = useState<RegistryState>({ kind: "loading" });

  const refresh = useCallback(async (signal?: AbortSignal) => {
    try {
      const data = await apiGet("/quizzes", signal);
      // Validate the response with the shared schema: if the API drifts, it shows up here.
      setState({ kind: "ok", quizzes: QuizSummary.array().parse(data) });
    } catch (err) {
      if (signal?.aborted) return;
      const message =
        err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";
      setState({ kind: "error", message });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void refresh(controller.signal);
    return () => controller.abort();
  }, [refresh]);

  const generating = state.kind === "ok" && state.quizzes.some((q) => q.status === "generating");

  useEffect(() => {
    if (!generating) return;
    const controller = new AbortController();
    const timer = setInterval(() => void refresh(controller.signal), POLL_INTERVAL_MS);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, [generating, refresh]);

  return { state, refresh, generating };
}
