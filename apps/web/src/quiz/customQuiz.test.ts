import { startingQuizCriteria } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { criteriaFromParams, customQuizHref, formCriteria, toggled } from "./customQuiz.ts";

describe("custom quiz form", () => {
  it("starts from the profile: favourite domains, the student's level alone", () => {
    expect(startingQuizCriteria({ level: "L3", favouriteDomains: ["series"] })).toEqual({
      domains: ["series"],
      levels: ["L3"],
    });
  });

  it("toggles a value without repeating it", () => {
    expect(toggled(["groups"], "groups", true)).toEqual(["groups"]);
    expect(toggled(["groups", "series"], "groups", false)).toEqual(["series"]);
  });

  it("sends nothing while a domain or a level is missing", () => {
    expect(formCriteria({ domains: [], levels: ["L3"] })).toBeNull();
    expect(formCriteria({ domains: ["groups"], levels: [] })).toBeNull();
    expect(formCriteria({ domains: ["groups"], levels: ["L3"] })).toEqual({ domains: ["groups"], levels: ["L3"] });
  });

  it("opens on the domain and level an address names, and on nothing it can't read", () => {
    const href = customQuizHref({ domains: ["probability"], levels: ["L3"] });

    expect(href).toBe("/quiz?domaine=probability&niveau=L3");
    expect(criteriaFromParams(new URL(href, "https://terramath.test").searchParams)).toEqual({ domains: ["probability"], levels: ["L3"] });
    expect(criteriaFromParams(new URLSearchParams("domaine=alchemy&niveau=L3"))).toBeNull();
    expect(criteriaFromParams(new URLSearchParams(""))).toBeNull();
  });
});
