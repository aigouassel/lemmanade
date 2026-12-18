import type { Relevelling } from "@terramath/domain/quiz";

/** How often the API moves the questions refused for their level: the catch-up is not urgent. */
export const RELEVEL_EVERY_MS = 5 * 60 * 1000;

/**
 * Runs the catch-up of questions refused for their level (`relevelQuestions`) at start, then every
 * `everyMs`, inside the API process: it only runs while the service is awake, which is enough,
 * since a question that waits is not lost. A run never overlaps the previous one, and a failure is
 * logged, never thrown: the next run tries again. Returns a function that stops the job.
 */
export function startRelevelJob(
  relevel: () => Promise<Relevelling[]>,
  { everyMs = RELEVEL_EVERY_MS, log = console }: { everyMs?: number; log?: Pick<Console, "log" | "error"> } = {},
): () => void {
  let running = false;
  const run = async () => {
    if (running) return;
    running = true;
    try {
      for (const r of await relevel()) {
        log.log(`[relevel] question ${r.id}: ${r.outcome} (${r.from} → ${r.to ?? "?"})`);
      }
    } catch (e: unknown) {
      log.error("[relevel] run failed:", e);
    } finally {
      running = false;
    }
  };
  void run();
  const timer = setInterval(() => void run(), everyMs);
  // The job never keeps the process alive on its own.
  timer.unref();
  return () => clearInterval(timer);
}
