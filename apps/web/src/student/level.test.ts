import { describe, expect, it } from "vitest";
import { outsideLevel, shouldWelcome } from "./level.ts";

const notions = [
  { slug: "a", level: "L1-L2" },
  { slug: "b", level: "L3" },
  { slug: "c", level: "M1" },
] as const;

describe("outsideLevel", () => {
  it("sets nothing apart without a level", () => {
    expect(outsideLevel(notions, null)).toEqual(new Set());
  });

  it("sets apart every notion of another level, the lower ones too", () => {
    expect(outsideLevel(notions, "L3")).toEqual(new Set(["a", "c"]));
    expect(outsideLevel(notions, "L1-L2")).toEqual(new Set(["b", "c"]));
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
