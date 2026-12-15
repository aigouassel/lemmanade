import type { CheckUrl } from "@terramath/domain/quiz";

/**
 * A reference URL loads when it answers 200 over https, redirects followed: the same rule as
 * `db:seed-bank`. The product never shows a link that does not work.
 */
export const urlLoads: CheckUrl = async (url) => {
  if (!url.startsWith("https://")) return false;
  try {
    const response = await fetch(url, {
      redirect: "follow",
      headers: { "user-agent": "terramath-bank-check/1.0" },
      signal: AbortSignal.timeout(10_000),
    });
    await response.body?.cancel();
    return response.ok;
  } catch {
    return false;
  }
};
