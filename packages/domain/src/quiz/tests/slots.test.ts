import { describe, expect, it } from "vitest";
import { DOMAINS, LEVELS } from "../../curriculum.ts";
import type { Domain } from "../../curriculum.ts";
import { pickSlots } from "../entities/pick-slots.ts";

/** Deterministic "random" numbers, cycling through the given values. */
const sequence = (...values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length]!;
};

describe("pickSlots", () => {
  it("gives one slot per level, in level order, with three different domains", () => {
    const slots = pickSlots(new Map());

    expect(slots.map((s) => s.level)).toEqual([...LEVELS]);
    expect(new Set(slots.map((s) => s.domain)).size).toBe(3);
  });

  it("prefers domains never used, then the least recently used", () => {
    // Every domain used, at increasing dates, except "series" (never used).
    const lastUsed = new Map<Domain, Date>(
      DOMAINS.filter((d) => d !== "series").map((d, i) => [d, new Date(Date.UTC(2026, 0, 1 + i))]),
    );

    const domains = pickSlots(lastUsed).map((s) => s.domain);

    expect(domains.sort()).toEqual(["linear-algebra", "real-analysis", "series"]);
  });

  it("breaks ties at random", () => {
    // Nothing used yet: all 15 domains tie, the tie-breakers decide.
    const first = pickSlots(new Map(), sequence(0.9, 0.1, 0.5)).map((s) => s.domain);
    const second = pickSlots(new Map(), sequence(0.1, 0.9, 0.5)).map((s) => s.domain);

    expect(first.sort()).not.toEqual(second.sort());
  });

  it("fills only the given levels, never with a domain already in the quiz", () => {
    // "series" and "linear-algebra" would come first, but the bank already put them in the quiz.
    const lastUsed = new Map<Domain, Date>(
      DOMAINS.filter((d) => !["series", "linear-algebra", "real-analysis"].includes(d)).map((d) => [d, new Date()]),
    );

    const slots = pickSlots(lastUsed, Math.random, { levels: ["L3"], exclude: ["series", "linear-algebra"] });

    expect(slots).toEqual([{ domain: "real-analysis", level: "L3" }]);
  });
});
