import { describe, expect, it } from "vitest";
import { Question } from "../entities/question.ts";
import type { BankEntry, BankRepository } from "../repositories/bank-repository.ts";
import type { QuestionStatus } from "../types.ts";
import { listExercises, readExercise } from "../usecases/read-exercise.ts";

const question = Question.restore({
  id: "q",
  domain: "series",
  level: "L1-L2",
  statement: "La série harmonique converge-t-elle ?",
  solution: "Non.",
  explanation: "Par comparaison avec une intégrale.",
  references: [],
});

/** A bank of one question, in memory. */
const bankWith = (status: QuestionStatus): BankRepository => {
  const entry: BankEntry = { question, status, notions: [{ slug: "harmonic-series", domain: "series", level: "L1-L2", title: "Série harmonique" }] };
  const { id, domain, level, statement } = question.format();
  return {
    find: async (questionId) => (questionId === "q" ? entry : null),
    list: async (wanted) => (wanted === status ? [{ id, domain, level, statement }] : []),
  };
};

describe("readExercise", () => {
  it("shows a verified question whole: statement, solution and notions", async () => {
    expect(await readExercise(bankWith("verified"), "q")).toEqual({
      ...question.format(),
      notions: [{ slug: "harmonic-series", domain: "series", level: "L1-L2", title: "Série harmonique" }],
    });
  });

  it("shows neither a pending nor a refused question, nor an unknown one", async () => {
    expect(await readExercise(bankWith("pending"), "q")).toBeNull();
    expect(await readExercise(bankWith("refused"), "q")).toBeNull();
    expect(await readExercise(bankWith("verified"), "other")).toBeNull();
  });
});

describe("listExercises", () => {
  it("lists the verified questions, and no other", async () => {
    expect(await listExercises(bankWith("verified"))).toEqual([{ id: "q", domain: "series", level: "L1-L2", statement: "La série harmonique converge-t-elle ?" }]);
    expect(await listExercises(bankWith("pending"))).toEqual([]);
  });
});
