import { describe, expect, it } from "vitest";
import { drawQuizTitle, EXCLUDED_WORDS, slugOf } from "./title.ts";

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

describe("slugOf", () => {
  it("lowercases and joins the words with dashes", () => {
    expect(slugOf("Self-reliant Brook")).toBe("self-reliant-brook");
    expect(slugOf("Silent Orbit")).toBe("silent-orbit");
  });
});
