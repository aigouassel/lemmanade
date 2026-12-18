import { describe, expect, it } from "vitest";
import type { Domain, Level } from "../../curriculum.ts";
import type { ExerciseTally, NotionMaterial } from "../types.ts";
import { reportProgress } from "../usecases/report-progress.ts";

const notion = (slug: string, domain: Domain, level: Level, sheets: NotionMaterial["sheets"] = {}): NotionMaterial => ({
  slug,
  title: slug,
  domain,
  level,
  sheets,
});

const report = (material: NotionMaterial[], exercises: ExerciseTally[] = []) =>
  reportProgress({ material: async () => material, exercises: async () => exercises });

describe("reportProgress", () => {
  it("lists the levels in order, each with its domains in the sheet workshop's order, a domain once per level", async () => {
    const { levels } = await report([
      notion("ito-formula", "stochastic-calculus", "M2"),
      notion("uniform-convergence", "real-analysis", "L3"),
      notion("group", "groups", "L1-L2"),
      notion("limit", "real-analysis", "L1-L2"),
    ]);
    expect(levels.map((l) => [l.level, l.domains.map((d) => d.domain)])).toEqual([
      ["L1-L2", ["real-analysis", "groups"]],
      ["L3", ["real-analysis"]],
      ["M2", ["stochastic-calculus"]],
    ]);
  });

  it("counts the courses never written, refused and awaiting their check, leaving the method out", async () => {
    const { levels } = await report([
      notion("a", "real-analysis", "L1-L2", { course: "verified" }),
      notion("b", "real-analysis", "L1-L2", { course: "pending" }),
      notion("c", "real-analysis", "L1-L2", { course: "refused", method: "verified" }),
      notion("d", "real-analysis", "L1-L2"),
    ]);
    expect(levels[0]!.domains[0]).toMatchObject({ notions: 4, courses: { missing: 1, refused: 1, unverified: 1 } });
  });

  it("gives the exercises of each level and domain by status, 0 for a status with none", async () => {
    const { levels } = await report(
      [notion("limit", "real-analysis", "L1-L2"), notion("group", "groups", "L1-L2")],
      [
        { level: "L1-L2", domain: "real-analysis", status: "verified", count: 7 },
        { level: "L1-L2", domain: "real-analysis", status: "refused", count: 1 },
        { level: "L3", domain: "real-analysis", status: "pending", count: 2 },
      ],
    );
    expect(levels[0]!.domains.map((d) => d.exercises)).toEqual([
      { pending: 0, verified: 7, refused: 1 },
      { pending: 0, verified: 0, refused: 0 },
    ]);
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
