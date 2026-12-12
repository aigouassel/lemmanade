import { LEVELS, type Domain, type Level } from "../curriculum.ts";
import { chooseBankSlots, positionOf, type BankCandidate } from "./composition.ts";
import type { Reference } from "./generation.ts";

/*
 * Discovery mode, for visitors without an account: read-only. No quiz, answer or "seen"
 * question is ever stored (there is nobody to attach them to), and Claude is never called.
 * Product rules: docs/discovery-mode.md.
 */

/** A bank question as a visitor sees it, before revealing its solution. */
export type DiscoveryQuestion = { id: string; position: number; domain: Domain; level: Level; statement: string };

/** What a bank question's solution unlocks. */
export type Solution = { solution: string; explanation: string; references: Reference[] };

/** The shared bank, read-only. */
export interface BankRepository {
  /** One random question per level and domain, whoever has seen it. */
  candidates(): Promise<BankCandidate[]>;
  /** These questions' statements, in any order. */
  statements(ids: string[]): Promise<Omit<DiscoveryQuestion, "position">[]>;
  /** A question's solution, explanation and references; `null`: no such question. */
  solution(questionId: string): Promise<Solution | null>;
}

/**
 * A quiz drawn at random from the whole bank: one question per level, three different
 * domains, as for a signed-in user but without any memory of what was already seen. Fewer
 * than three questions when the bank has no question for a level.
 */
export async function drawDiscoveryQuiz(bank: BankRepository, random: () => number = Math.random): Promise<DiscoveryQuestion[]> {
  const picks = [...chooseBankSlots(await bank.candidates(), random).values()];
  if (picks.length === 0) return [];
  const rows = await bank.statements(picks.map((p) => p.id));
  return rows
    .map((q) => ({ ...q, position: positionOf(q.level) }))
    .sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level));
}
