import { describe, expect, it } from "vitest";
import { quizCost } from "./formatUsage.ts";

/** Intl writes French amounts with narrow no-break spaces: compare them as plain spaces. */
const plain = (cost: ReturnType<typeof quizCost>) =>
  cost && { amount: cost.amount.replace(/\s/g, " "), detail: cost.detail.replace(/\s/g, " ") };

const usage = { costUsd: 0.42, inputTokens: 1_000, outputTokens: 2_000, webSearches: 0 };

describe("quizCost", () => {
  it("shows what Claude cost for a generated quiz", () => {
    expect(plain(quizCost(usage, 0))).toEqual({
      amount: "0,42 $US",
      detail: "Coût Claude, facturé sur ta clé : 1 000 tokens en entrée · 2 000 en sortie (réflexion comprise)",
    });
  });

  it("shows 0 for a quiz taken entirely from the bank", () => {
    expect(plain(quizCost(null, 3))).toEqual({
      amount: "0,00 $US",
      detail: "Quiz issu de la banque de questions : rien à générer, rien à payer",
    });
  });

  it("says how many questions of a mixed quiz came free from the bank", () => {
    expect(plain(quizCost(usage, 1))?.detail).toMatch(/· 1 question issue de la banque, sans coût$/);
    expect(plain(quizCost(usage, 2))?.detail).toMatch(/· 2 questions issues de la banque, sans coût$/);
  });

  it("shows nothing when no cost is known", () => {
    expect(quizCost(null, 0)).toBeNull();
  });
});
