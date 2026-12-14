import { describe, expect, it } from "vitest";
import { DOMAINS } from "../../curriculum.ts";
import { favouriteDomainsOf } from "../entities/student.ts";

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
