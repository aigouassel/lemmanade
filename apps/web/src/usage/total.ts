import { addUsage, type UsageAmount, type UsageSplit } from "@terramath/sdk";

/** Everything a split cost: generation and tutoring together. */
export function totalOf({ generation, tutoring }: UsageSplit): UsageAmount {
  return addUsage(generation, tutoring);
}
