import { describe, expect, it } from "vitest";
import { validateSheets, type SheetSource } from "./validate.ts";

const method = (content: Record<string, unknown> = {}): SheetSource => ({
  notion: "a",
  kind: "method",
  content: {
    goal: "Montrer que $x > 0$.",
    whenToUse: "Toujours.",
    steps: [
      { title: "Un", detail: "D'abord." },
      { title: "Deux", detail: "Ensuite." },
    ],
    pitfalls: [],
    workedExample: { statement: "Énoncé.", solution: "Solution." },
    ...content,
  },
});
const known = new Set(["a", "b"]);

describe("validateSheets", () => {
  it("accepts well-formed sheets", () => {
    expect(validateSheets([method(), { ...method(), kind: "method", notion: "b" }], known)).toEqual([]);
  });

  it("refuses an unknown notion and a second sheet of the same kind", () => {
    expect(validateSheets([{ ...method(), notion: "zzz" }], known)).toEqual(["zzz (method): unknown notion"]);
    expect(validateSheets([method(), method()], known)).toEqual(["a (method): two sheets of this kind for this notion"]);
  });

  it("refuses content that does not match its kind", () => {
    const errors = validateSheets([{ ...method(), kind: "course" }], known);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.every((e) => e.startsWith("a (course): "))).toBe(true);
    expect(validateSheets([method({ steps: [{ title: "Seul", detail: "Une étape." }] })], known)).toHaveLength(1);
  });

  it("refuses a formula left open, but not an escaped dollar", () => {
    expect(validateSheets([method({ goal: "Montrer que $x > 0." })], known)).toEqual([
      "a (method): goal: a formula is not closed (odd number of $)",
    ]);
    expect(validateSheets([method({ goal: String.raw`Coûte 5 \$, et $x > 0$.` })], known)).toEqual([]);
  });
});
