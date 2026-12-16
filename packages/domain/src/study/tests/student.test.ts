import { describe, expect, it } from "vitest";
import { DOMAINS } from "../../curriculum.ts";
import { drawLevelOf, favouriteDomainsOf, levelOf } from "../entities/student.ts";

describe("favouriteDomainsOf", () => {
  it("keeps each chosen domain once, in the curriculum's order", () => {
    const [first, second, third] = DOMAINS;
    expect(favouriteDomainsOf([third!, first!, third!], DOMAINS)).toEqual([first, third]);
    expect(favouriteDomainsOf([second!], DOMAINS)).toEqual([second]);
  });

  it("is empty when nothing is chosen", () => {
    expect(favouriteDomainsOf([], DOMAINS)).toEqual([]);
  });
});

describe("levelOf", () => {
  it("follows the student's own level for a domain they did not set", () => {
    expect(levelOf({ level: "L3", domainLevels: {} }, "probability")).toBe("L3");
    expect(levelOf({ level: "L3", domainLevels: { groups: "M1" } }, "probability")).toBe("L3");
  });

  it("takes the level set for the domain over the student's own", () => {
    expect(levelOf({ level: "L3", domainLevels: { probability: "L1-L2" } }, "probability")).toBe("L1-L2");
  });

  it("keeps a level set on purpose apart from one that follows, even when they agree", () => {
    const student = { level: "L3", domainLevels: { probability: "L3" } } as const;
    expect(levelOf({ ...student, level: "M1" }, "probability")).toBe("L3");
    expect(levelOf({ ...student, level: "M1" }, "groups")).toBe("M1");
  });

  it("has no level when none is declared anywhere, and one as soon as the domain has its own", () => {
    expect(levelOf({ level: null, domainLevels: {} }, "probability")).toBeNull();
    expect(levelOf({ level: null, domainLevels: { probability: "M1" } }, "probability")).toBe("M1");
  });
});

describe("drawLevelOf", () => {
  const student = { level: "L3", favouriteDomains: ["probability", "groups"], domainLevels: { groups: "M1" } } as const;

  it("is the level of a favourite domain: the one set for it, else the student's own", () => {
    expect(drawLevelOf(student, "probability")).toBe("L3");
    expect(drawLevelOf(student, "groups")).toBe("M1");
  });

  it("is nothing for a domain that is not a favourite, even with a level set for it", () => {
    expect(drawLevelOf(student, "topology")).toBeNull();
    expect(drawLevelOf({ ...student, domainLevels: { topology: "L3" } }, "topology")).toBeNull();
  });

  it("is nothing for a favourite domain without any level", () => {
    expect(drawLevelOf({ level: null, favouriteDomains: ["probability"], domainLevels: {} }, "probability")).toBeNull();
  });
});
