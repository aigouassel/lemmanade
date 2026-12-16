import { describe, expect, it } from "vitest";
import { DOMAINS, LEVELS } from "../../curriculum.ts";
import { pickSlots } from "../entities/pick-slots.ts";

/** Deterministic "random" numbers, cycling through the given values. */
const sequence = (...values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length]!;
};

describe("pickSlots", () => {
  it("gives one slot per level, in level order, with three different domains", () => {
    const slots = pickSlots();

    expect(slots.map((s) => s.level)).toEqual([...LEVELS]);
    expect(new Set(slots.map((s) => s.domain)).size).toBe(3);
  });

  it("draws the domains at random", () => {
    const first = pickSlots(sequence(0.9, 0.1, 0.5)).map((s) => s.domain);
    const second = pickSlots(sequence(0.1, 0.9, 0.5)).map((s) => s.domain);

    expect(first).not.toEqual(second);
  });

  it("fills only the given levels, never with a domain already in the quiz", () => {
    // The bank already put every domain but one in the quiz: only that one is left.
    const exclude = DOMAINS.filter((d) => d !== "real-analysis");

    const slots = pickSlots(Math.random, { levels: ["L3"], exclude });

    expect(slots).toEqual([{ domain: "real-analysis", level: "L3" }]);
  });
});
