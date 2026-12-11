import { DiscoveryQuiz, Reveal } from "@lemmanade/shared";
import { useCallback, useEffect, useState } from "react";
import { publicRequest } from "../api.ts";
import { quizErrorMessage } from "./useQuiz.ts";

export type DiscoveryState = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quiz: DiscoveryQuiz };

/**
 * A discovery quiz, drawn at random from the bank by the public API: no account, nothing
 * stored. `redraw` draws another one.
 */
export function useDiscovery() {
  const [state, setState] = useState<DiscoveryState>({ kind: "loading" });

  const draw = useCallback(async (signal?: AbortSignal) => {
    setState({ kind: "loading" });
    try {
      const quiz = DiscoveryQuiz.parse(await publicRequest("GET", "/discovery", signal ? { signal } : {}));
      setState({ kind: "ok", quiz });
    } catch (err) {
      if (!signal?.aborted) setState({ kind: "error", message: quizErrorMessage(err) });
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void draw(controller.signal);
    return () => controller.abort();
  }, [draw]);

  return { state, redraw: () => void draw() };
}

/** The solution of a discovery question; the answer is sent (the API requires one) but never stored. */
export async function revealDiscovery(questionId: string, content: string): Promise<Reveal> {
  return Reveal.parse(await publicRequest("POST", `/discovery/questions/${questionId}/reveal`, { body: { content } }));
}
