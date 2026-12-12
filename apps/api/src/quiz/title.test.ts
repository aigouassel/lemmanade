import { describe, expect, it } from "vitest";
import { drawQuizTitle, EXCLUDED_WORDS } from "./title.ts";

describe("drawQuizTitle", () => {
  it("is two capitalized words", () => {
    for (let i = 0; i < 20; i++) expect(drawQuizTitle()).toMatch(/^[A-Z]\S*( [A-Z]\S*)+$/);
  });

  it("never uses an excluded word", () => {
    for (let i = 0; i < 2000; i++) {
      for (const word of drawQuizTitle().split(" ")) expect(EXCLUDED_WORDS.has(word.toLowerCase())).toBe(false);
    }
  });
});
