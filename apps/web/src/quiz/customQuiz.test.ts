import { startingQuizCriteria } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { formCriteria, formLevels, toggled } from "./customQuiz.ts";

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
});
