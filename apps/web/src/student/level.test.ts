import { describe, expect, it } from "vitest";
import { shouldWelcome, startingLevels } from "./level.ts";

describe("startingLevels", () => {
  it("starts the map's filter on the student's level alone", () => {
    expect(startingLevels("L3")).toEqual(["L3"]);
  });

  it("starts without a filter when no level is declared", () => {
    expect(startingLevels(null)).toEqual([]);
  });
});

describe("shouldWelcome", () => {
  it("greets a student who never closed the dialog in this browser", () => {
    expect(shouldWelcome(false)).toBe(true);
  });

  it("does not greet again once the dialog was closed here", () => {
    expect(shouldWelcome(true)).toBe(false);
  });
});
