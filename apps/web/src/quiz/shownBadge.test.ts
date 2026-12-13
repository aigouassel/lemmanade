import { describe, expect, it } from "vitest";
import { shownBadge, shownGrade } from "./shownBadge.ts";

describe("shownBadge", () => {
  it("shows an off-topic answer as wrong, and every other badge as itself", () => {
    expect(shownBadge("off_topic")).toBe("incorrect");
    expect(shownGrade("off_topic")).toBe("incorrect");
    for (const b of ["correct", "partial", "incorrect", "ungraded", "empty"] as const) expect(shownBadge(b)).toBe(b);
  });
});
