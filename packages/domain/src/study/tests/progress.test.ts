import { describe, expect, it } from "vitest";
import type { Domain, Level } from "../../curriculum.ts";
import type { NotionMaterial } from "../types.ts";
import { reportProgress } from "../usecases/report-progress.ts";

const none = { verified: 0, pending: 0, refused: 0 };

const notion = (
  slug: string,
  domain: Domain,
  level: Level,
  sheets: NotionMaterial["sheets"] = {},
  exercises = none,
): NotionMaterial => ({ slug, title: slug, domain, level, sheets, exercises });

const report = (material: NotionMaterial[]) => reportProgress({ material: async () => material });

describe("reportProgress", () => {
  it("gives every kind of sheet of a notion, missing when none was written", async () => {
    const { domains } = await report([notion("limit", "real-analysis", "L1-L2", { course: "pending" })]);
    expect(domains[0]!.notions[0]!.sheets).toEqual({ course: "pending", method: "missing" });
  });

  it("lists the domains in the sheet workshop's order, leaving out those without a notion", async () => {
    const { domains } = await report([
      notion("ito-formula", "stochastic-calculus", "M2"),
      notion("limit", "real-analysis", "L1-L2"),
      notion("group", "groups", "L1-L2"),
    ]);
    expect(domains.map((d) => d.domain)).toEqual(["real-analysis", "groups", "stochastic-calculus"]);
  });

  it("orders a domain's notions by level, then by title", async () => {
    const { domains } = await report([
      notion("uniform-convergence", "real-analysis", "L3"),
      notion("limit", "real-analysis", "L1-L2"),
      notion("continuity", "real-analysis", "L1-L2"),
    ]);
    expect(domains[0]!.notions.map((n) => n.slug)).toEqual(["continuity", "limit", "uniform-convergence"]);
  });

  it("adds up sheets and exercises per domain and overall", async () => {
    const { domains, total } = await report([
      notion("limit", "real-analysis", "L1-L2", { course: "verified", method: "verified" }, { verified: 3, pending: 1, refused: 0 }),
      notion("continuity", "real-analysis", "L1-L2", { course: "refused" }, { verified: 0, pending: 2, refused: 1 }),
      notion("group", "groups", "L1-L2", { course: "verified" }, { verified: 1, pending: 0, refused: 0 }),
    ]);
    expect(domains[0]!.summary).toEqual({
      notions: 2,
      covered: 1,
      sheets: { verified: 2, pending: 0, refused: 1, missing: 1 },
      exercises: { verified: 3, pending: 3, refused: 1 },
      withoutExercise: 1,
    });
    expect(total).toEqual({
      notions: 3,
      covered: 1,
      sheets: { verified: 3, pending: 0, refused: 1, missing: 2 },
      exercises: { verified: 4, pending: 3, refused: 1 },
      withoutExercise: 1,
    });
  });

  it("names the domain the sheet workshop is covering: the first with a sheet missing or refused", async () => {
    const done = { course: "verified", method: "pending" } as const;
    expect(
      (
        await report([
          notion("limit", "real-analysis", "L1-L2", done),
          notion("group", "groups", "L1-L2", { course: "verified", method: "refused" }),
          notion("ring", "rings-and-fields", "L1-L2"),
        ])
      ).current,
    ).toBe("groups");
    expect((await report([notion("limit", "real-analysis", "L1-L2", done)])).current).toBeNull();
  });
});
