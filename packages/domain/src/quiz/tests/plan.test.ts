import { describe, expect, it } from "vitest";
import { DOMAINS, LEVELS } from "../../curriculum.ts";
import type { Domain, Level } from "../../curriculum.ts";
import { planQuiz, QUIZ_SIZE, type QuizPlan } from "../entities/plan-quiz.ts";
import type { BankCandidate } from "../types.ts";
import { InvalidQuizCriteriaError, QuizCriteria } from "../value-objects/quiz-criteria.ts";

let next = 0;
const candidate = (level: Level, domain: Domain): BankCandidate => ({ id: `${level}/${domain}/${next++}`, level, domain });
const criteria = (domains: Domain[], levels: Level[] = [...LEVELS]) => QuizCriteria.create({ domains, levels });

/** The domain and level of each question of a plan, bank first. */
const cells = (plan: QuizPlan) => [...plan.fromBank, ...plan.toGenerate].map(({ domain, level }) => ({ domain, level }));

/** Deterministic "random" numbers, cycling through the given values. */
const sequence = (...values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length]!;
};

describe("QuizCriteria", () => {
  it("needs a domain and a level", () => {
    expect(() => criteria([], ["L3"])).toThrow(InvalidQuizCriteriaError);
    expect(() => criteria(["groups"], [])).toThrow(InvalidQuizCriteriaError);
  });

  it("keeps each domain and level once, in the curriculum's order", () => {
    const chosen = QuizCriteria.create({ domains: ["series", "groups", "series"], levels: ["M1", "L1-L2"] });

    expect(chosen.format()).toEqual({ domains: ["groups", "series"], levels: ["L1-L2", "M1"] });
  });

  describe("fromProfile", () => {
    it("starts from the favourite domains, and the student's level with those below", () => {
      const start = QuizCriteria.fromProfile({ level: "L3", favouriteDomains: ["probability", "groups"] });

      expect(start.format()).toEqual({ domains: ["groups", "probability"], levels: ["L1-L2", "L3"] });
    });

    it("keeps only the student's level when asked", () => {
      const start = QuizCriteria.fromProfile({ level: "M1", favouriteDomains: ["topology"] }, { onlyMyLevel: true });

      expect(start.levels).toEqual(["M1"]);
    });

    it("offers every domain and every level to a student who declared neither", () => {
      const start = QuizCriteria.fromProfile({ level: null, favouriteDomains: [] }, { onlyMyLevel: true });

      expect(start.format()).toEqual({ domains: [...DOMAINS], levels: [...LEVELS] });
    });
  });
});

describe("planQuiz", () => {
  it("generates the whole quiz from an empty bank, within the criteria", () => {
    const plan = planQuiz([], criteria(["groups", "series", "topology", "probability"], ["L3"]));

    expect(plan.fromBank).toEqual([]);
    expect(plan.toGenerate).toHaveLength(QUIZ_SIZE);
    expect(plan.toGenerate.every((s) => s.level === "L3" && ["groups", "series", "topology", "probability"].includes(s.domain))).toBe(true);
    expect(new Set(plan.toGenerate.map((s) => s.domain)).size).toBe(3);
  });

  it("takes the whole quiz from the bank when it can", () => {
    const bank = [candidate("L1-L2", "groups"), candidate("L1-L2", "series"), candidate("M1", "topology")];

    const plan = planQuiz(bank, criteria(["groups", "series", "topology"]));

    expect(plan.fromBank.map((c) => c.id).sort()).toEqual(bank.map((c) => c.id).sort());
    expect(plan.toGenerate).toEqual([]);
  });

  it("ignores bank questions outside the criteria", () => {
    const plan = planQuiz([candidate("M1", "groups"), candidate("L3", "odes")], criteria(["groups", "series", "topology"], ["L3"]));

    expect(plan.fromBank).toEqual([]);
  });

  it("never repeats a domain once three are chosen, and takes as much of the bank as it can", () => {
    // Three groups questions but only one may be used: the rest is generated elsewhere.
    const bank = [candidate("L1-L2", "groups"), candidate("L3", "groups"), candidate("M1", "groups"), candidate("L3", "series")];

    const plan = planQuiz(bank, criteria(["groups", "series", "topology"]));

    expect(plan.fromBank.map((c) => c.domain).sort()).toEqual(["groups", "series"]);
    expect(plan.toGenerate.map((s) => s.domain)).toEqual(["topology"]);
  });

  it("puts each of two chosen domains in the quiz, one of them twice", () => {
    const plan = planQuiz([candidate("L3", "groups"), candidate("L3", "groups"), candidate("L3", "groups")], criteria(["groups", "series"]));

    expect(plan.fromBank.map((c) => c.domain)).toEqual(["groups", "groups"]);
    expect(plan.toGenerate.map((s) => s.domain)).toEqual(["series"]);
  });

  it("fills the whole quiz with a single chosen domain, from the bank and then by generating", () => {
    const plan = planQuiz([candidate("L3", "probability"), candidate("M1", "probability")], criteria(["probability"]));

    expect(cells(plan).map((c) => c.domain)).toEqual(["probability", "probability", "probability"]);
    expect(plan.fromBank).toHaveLength(2);
    expect(plan.toGenerate).toHaveLength(1);
  });

  it("draws levels among the allowed ones, with no slot per level", () => {
    // "L3 and below", only L3 questions in the bank: the quiz is all L3, nothing generated.
    const bank = [candidate("L3", "groups"), candidate("L3", "series"), candidate("L3", "topology")];

    const plan = planQuiz(bank, criteria(["groups", "series", "topology"], ["L1-L2", "L3"]));

    expect(cells(plan).map((c) => c.level)).toEqual(["L3", "L3", "L3"]);
    expect(plan.toGenerate).toEqual([]);
  });

  it("never serves the same bank question twice in a quiz", () => {
    const only = candidate("L3", "probability");

    const plan = planQuiz([only], criteria(["probability"]));

    expect(plan.fromBank).toEqual([only]);
    expect(plan.toGenerate).toHaveLength(2);
  });

  it("chooses at random among the best plans", () => {
    const bank = DOMAINS.map((d) => candidate("L3", d));
    const all = criteria([...DOMAINS]);

    const first = planQuiz(bank, all, sequence(0)).fromBank.map((c) => c.domain);
    const last = planQuiz(bank, all, sequence(0.99)).fromBank.map((c) => c.domain);

    expect(first).not.toEqual(last);
  });
});
