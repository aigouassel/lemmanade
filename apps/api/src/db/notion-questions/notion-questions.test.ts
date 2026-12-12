import { describe, expect, it } from "vitest";
import { BANK_QUESTIONS } from "../bank-questions.ts";
import { NOTIONS } from "../notions/index.ts";
import { NOTION_QUESTIONS } from "./index.ts";
import type { NotionQuestion } from "./define.ts";
import { validateNotionQuestions } from "./validate.ts";

const known = new Set(NOTIONS.map((n) => n.slug));

const sample = (over: Partial<NotionQuestion> = {}): NotionQuestion => ({
  level: "L1-L2",
  domain: "real-analysis",
  statement: "Énoncé $x$.",
  solution: "Oui.",
  explanation: "Parce que $x = x$.",
  notions: ["intermediate-value-theorem"],
  ...over,
});

describe("validateNotionQuestions", () => {
  it("accepts a well-formed question", () => {
    expect(validateNotionQuestions([sample()], known)).toEqual([]);
  });

  it("refuses an unknown notion, an open formula and a repeated statement", () => {
    const errors = validateNotionQuestions(
      [sample({ notions: ["no-such-notion"] }), sample({ statement: "Ouvert $x." }), sample()],
      known,
    );
    expect(errors.some((e) => e.includes('unknown notion "no-such-notion"'))).toBe(true);
    expect(errors.some((e) => e.includes("not closed"))).toBe(true);
    expect(errors.some((e) => e.includes("the same statement twice"))).toBe(true);
  });
});

describe("the hand-written notion questions", () => {
  it("are valid, and none repeats a question of bank-questions.ts", () => {
    expect(validateNotionQuestions(NOTION_QUESTIONS, known)).toEqual([]);
    const bank = new Set(BANK_QUESTIONS.map((q) => q.statement));
    expect(NOTION_QUESTIONS.filter((q) => bank.has(q.statement)).map((q) => q.statement)).toEqual([]);
  });
});
