import { DOMAINS } from "@terramath/shared";
import { describe, expect, it } from "vitest";
import { edgesOf, NotionGraph } from "@terramath/domain/study";
import { NOTIONS, QUESTION_NOTIONS } from "./index.ts";

/* The hand-written graph itself: a broken link or a cycle fails here, before any database. */
describe("the notion graph", () => {
  it("is valid, with the question mapping", () => {
    expect(NotionGraph.validate(NOTIONS, QUESTION_NOTIONS)).toEqual([]);
  });

  it("covers every domain", () => {
    const covered = new Set(NOTIONS.map((n) => n.domain));
    expect(DOMAINS.filter((d) => !covered.has(d))).toEqual([]);
  });

  it("leaves no notion isolated", () => {
    const linked = new Set(edgesOf(NOTIONS).flatMap((e) => [e.from, e.to]));
    expect(NOTIONS.filter((n) => !linked.has(n.slug)).map((n) => n.slug)).toEqual([]);
  });
});
