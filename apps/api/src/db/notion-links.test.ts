import { describe, expect, it } from "vitest";
import { linksToCopy, type TargetState } from "./notion-links.ts";

const target = (over: Partial<TargetState> = {}): TargetState => ({
  questions: new Set(["q1", "q2"]),
  linked: new Set(),
  notions: new Map([
    ["sylow-theorems", "n-sylow"],
    ["group-actions", "n-actions"],
  ]),
  ...over,
});

describe("linksToCopy", () => {
  it("gives each link of a question on the target without notions, with the target's notion id", () => {
    const result = linksToCopy(
      [
        { questionId: "q1", slug: "sylow-theorems" },
        { questionId: "q1", slug: "group-actions" },
      ],
      target(),
    );

    expect(result).toEqual({
      ok: true,
      links: [
        { questionId: "q1", notionId: "n-sylow" },
        { questionId: "q1", notionId: "n-actions" },
      ],
    });
  });

  it("leaves a question already linked on the target, and one that is not there", () => {
    const result = linksToCopy(
      [
        { questionId: "q2", slug: "group-actions" },
        { questionId: "elsewhere", slug: "sylow-theorems" },
      ],
      target({ linked: new Set(["q2"]) }),
    );

    expect(result).toEqual({ ok: true, links: [] });
  });

  it("copies nothing and names the slugs the target does not know, once each", () => {
    const result = linksToCopy(
      [
        { questionId: "q1", slug: "sylow-theorems" },
        { questionId: "q1", slug: "new-notion" },
        { questionId: "q2", slug: "new-notion" },
      ],
      target(),
    );

    expect(result).toEqual({ ok: false, unknownSlugs: ["new-notion"] });
  });

  it("does not stop on an unknown slug of a question it leaves alone", () => {
    const result = linksToCopy([{ questionId: "q2", slug: "new-notion" }], target({ linked: new Set(["q2"]) }));

    expect(result).toEqual({ ok: true, links: [] });
  });
});
