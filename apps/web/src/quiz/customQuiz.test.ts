import { startingQuizCriteria } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { criteriaFromParams, customQuizHref, formCriteria, formLevels, toggled } from "./customQuiz.ts";

describe("custom quiz form", () => {
  it("starts from the profile: favourite domains, the student's level and those below", () => {
    expect(startingQuizCriteria({ level: "L3", favouriteDomains: ["series"] })).toEqual({
      domains: ["series"],
      levels: ["L1-L2", "L3"],
    });
  });

  it("toggles a value without repeating it", () => {
    expect(toggled(["groups"], "groups", true)).toEqual(["groups"]);
    expect(toggled(["groups", "series"], "groups", false)).toEqual(["series"]);
  });

  it("keeps only the student's level when asked, whatever is ticked", () => {
    const form = { domains: ["groups" as const], levels: ["L1-L2" as const], onlyMyLevel: true };

    expect(formLevels(form, "M1")).toEqual(["M1"]);
    // Without a level, the option has nothing to keep: the ticked levels stand.
    expect(formLevels(form, null)).toEqual(["L1-L2"]);
  });

  it("sends nothing while a domain or a level is missing", () => {
    expect(formCriteria({ domains: [], levels: ["L3"], onlyMyLevel: false }, null)).toBeNull();
    expect(formCriteria({ domains: ["groups"], levels: [], onlyMyLevel: false }, null)).toBeNull();
    expect(formCriteria({ domains: ["groups"], levels: [], onlyMyLevel: true }, "L3")).toEqual({ domains: ["groups"], levels: ["L3"] });
  });

  it("opens on the domain and level an address names, and on nothing it can't read", () => {
    const href = customQuizHref({ domains: ["probability"], levels: ["L3"] });

    expect(href).toBe("/quiz?domaine=probability&niveau=L3");
    expect(criteriaFromParams(new URL(href, "https://terramath.test").searchParams)).toEqual({ domains: ["probability"], levels: ["L3"] });
    expect(criteriaFromParams(new URLSearchParams("domaine=alchemy&niveau=L3"))).toBeNull();
    expect(criteriaFromParams(new URLSearchParams(""))).toBeNull();
  });
});
