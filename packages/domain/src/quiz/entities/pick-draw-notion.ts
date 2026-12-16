import type { DrawCandidate } from "../types.ts";

/**
 * The notion a draw from a domain's page works on: one of those of the programme that have the
 * fewest exercises, at random among them, so the bank fills evenly. `null`: the programme is empty.
 */
export function pickDrawNotion(candidates: readonly DrawCandidate[], random: () => number): DrawCandidate | null {
  if (candidates.length === 0) return null;
  const fewest = Math.min(...candidates.map((c) => c.exercises));
  const least = candidates.filter((c) => c.exercises === fewest);
  return least[Math.floor(random() * least.length)] ?? null;
}
