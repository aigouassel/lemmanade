import type { CheckUrl } from "@terramath/domain/quiz";

/** How long one attempt may take: a PDF on a slow university server needs more than a page. */
const ATTEMPT_TIMEOUT_MS = 15_000;
/** The pause before the second attempt. */
const RETRY_DELAY_MS = 1_000;

/** What an attempt gives: the HTTP status, or no answer at all (network failure, timeout). */
type Attempt = number | "no_answer";

/** Whether an attempt is worth trying again: no answer, a server error, or too many requests. */
const transient = (attempt: Attempt) => attempt === "no_answer" || attempt === 429 || attempt >= 500;

/**
 * A reference URL loads when it answers 2xx over https, redirects followed. An answer that may
 * pass (no answer, 5xx, 429) gets a second attempt before the link is called dead; any other
 * answer, a 404 first of all, is final. The rule of the bank function and of `db:seed-bank`: the
 * product never shows a link that does not work.
 *
 * @param deps injectable for tests: `fetch`, and the pause between the two attempts
 */
export function urlLoadsWith(deps: { fetch: typeof fetch; sleep: (ms: number) => Promise<void> }): CheckUrl {
  const attempt = async (url: string): Promise<Attempt> => {
    try {
      const response = await deps.fetch(url, {
        redirect: "follow",
        headers: { "user-agent": "terramath-bank-check/1.0" },
        signal: AbortSignal.timeout(ATTEMPT_TIMEOUT_MS),
      });
      await response.body?.cancel();
      return response.status;
    } catch {
      return "no_answer";
    }
  };

  return async (url) => {
    if (!url.startsWith("https://")) return false;
    let result = await attempt(url);
    if (transient(result)) {
      await deps.sleep(RETRY_DELAY_MS);
      result = await attempt(url);
    }
    return result !== "no_answer" && result >= 200 && result < 300;
  };
}

/** The check against the real network. */
export const urlLoads: CheckUrl = urlLoadsWith({
  fetch: (input, init) => fetch(input, init),
  sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
});
