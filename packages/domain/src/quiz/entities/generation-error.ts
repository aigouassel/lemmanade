import type { GenerationFailure } from "../types.ts";

/** A generation that failed for a known reason, stored on the quiz as `failure`. */
export class GenerationError extends Error {
  constructor(readonly failure: GenerationFailure) {
    super(`Generation failed: ${failure}`);
    this.name = "GenerationError";
  }
}
