import { addUsage, type UsageAmount, type UsageSplit } from "@terramath/sdk";

/** Everything a split cost: generation, grading and tutoring together. */
export function totalOf({ generation, grading, tutoring }: UsageSplit): UsageAmount {
  return addUsage(addUsage(generation, grading), tutoring);
}
