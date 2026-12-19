import { describe, expect, it } from "vitest";
import { DOMAINS, type Domain, type Level } from "../../curriculum.ts";
import type { SheetWorkshopRepository } from "../repositories/sheet-workshop-repository.ts";
import { SHEET_KINDS, type NotionLackingSheets, type SheetStatus, type SubmittedSheet, type WorkshopNotion } from "../types.ts";
import { settleSheet } from "../usecases/settle-sheet.ts";
import { submitSheets } from "../usecases/submit-sheets.ts";
import {
  BRIEF_NOTIONS,
  MAX_PENDING_SHEETS,
  SHEET_WORKSHOP_ORDER,
  prerequisitesFirst,
  writeSheetBrief,
} from "../usecases/write-sheet-brief.ts";

type Stored = SubmittedSheet & { id: string; status: SheetStatus; reason?: string };
type GraphNotion = WorkshopNotion & { prerequisites: string[] };

const notion = (slug: string, domain: Domain, level: Level, prerequisites: string[] = []): GraphNotion => ({
  slug,
  title: slug,
  domain,
  level,
  prerequisites,
});

/** The workshop's bank in memory: a small graph, and whatever sheets the test puts in it. */
function fakeWorkshop(graph: GraphNotion[], stored: Stored[] = []) {
  const bySlug = new Map(graph.map((n) => [n.slug, n]));
  const plain = ({ prerequisites: _, ...n }: GraphNotion): WorkshopNotion => n;
  const sheetsOf = (slug: string) => stored.filter((s) => s.notion === slug);
  const takenOf = (slug: string) =>
    sheetsOf(slug)
      .filter((s) => s.status !== "refused")
      .map((s) => s.kind);
  const workshop: SheetWorkshopRepository = {
    async lackingSheets() {
      return graph.flatMap((n): NotionLackingSheets[] => {
        const missing = SHEET_KINDS.filter((k) => !takenOf(n.slug).includes(k));
        if (missing.length === 0) return [];
        const refusals = sheetsOf(n.slug).flatMap((s) => (s.status === "refused" ? [{ kind: s.kind, reason: s.reason! }] : []));
        return [{ ...plain(n), missing, prerequisites: n.prerequisites.map((p) => plain(bySlug.get(p)!)), refusals }];
      });
    },
    async takenKinds(slugs) {
      return new Map(slugs.filter((s) => bySlug.has(s)).map((s) => [s, takenOf(s)]));
    },
    async countPending() {
      return stored.filter((s) => s.status === "pending").length;
    },
    async addPending(sheets) {
      return sheets.map((sheet) => {
        const refused = stored.find((s) => s.notion === sheet.notion && s.kind === sheet.kind && s.status === "refused");
        if (refused) {
          Object.assign(refused, sheet, { status: "pending" });
          delete refused.reason;
          return refused.id;
        }
        const id = `s${stored.length + 1}`;
        stored.push({ ...sheet, id, status: "pending" });
        return id;
      });
    },
    async pending() {
      return stored
        .filter((s) => s.status === "pending")
        .map(({ id, notion: slug, status: _, reason: __, ...body }) => {
          const n = bySlug.get(slug)!;
          return { id, notion: plain(n), prerequisites: n.prerequisites.map((p) => plain(bySlug.get(p)!)), ...body };
        });
    },
    async settle(id, verdict) {
      const s = stored.find((x) => x.id === id && x.status === "pending");
      if (!s) return false;
      s.status = verdict.agrees ? "verified" : "refused";
      if (!verdict.agrees) s.reason = verdict.reason;
      return true;
    },
    async countByStatus() {
      const counts = { pending: 0, verified: 0, refused: 0 };
      for (const s of stored) counts[s.status]++;
      return counts;
    },
    async refused(limit) {
      // The fake has no dates: the order of storage stands for time, latest last.
      return stored
        .filter((s) => s.status === "refused")
        .reverse()
        .slice(0, limit)
        .flatMap((s) => {
          const n = bySlug.get(s.notion);
          return n && s.reason ? [{ id: s.id, kind: s.kind, notion: plain(n), reason: s.reason, refusedAt: new Date(0) }] : [];
        });
    },
  };
  return { workshop, stored };
}

const course = (slug: string, intro = "Ce que dit $x$."): SubmittedSheet => ({
  notion: slug,
  kind: "course",
  content: { intro, definitions: [{ term: "T", statement: "S" }], theorems: [], examples: [] },
});

const method = (slug: string): SubmittedSheet => ({
  notion: slug,
  kind: "method",
  content: {
    goal: "But",
    whenToUse: "Quand",
    steps: [{ title: "Un", detail: "D" }],
    pitfalls: [],
    workedExample: { statement: "E", solution: "S" },
  },
});

const both = (slug: string, status: SheetStatus = "verified"): Stored[] => [
  { ...course(slug), id: `${slug}-c`, status },
  { ...method(slug), id: `${slug}-m`, status },
];

describe("SHEET_WORKSHOP_ORDER", () => {
  it("names every domain once", () => {
    expect([...SHEET_WORKSHOP_ORDER].sort()).toEqual([...DOMAINS].sort());
  });
});

describe("writeSheetBrief", () => {
  it("covers one domain at a time, the first of the order that still lacks a sheet", async () => {
    const { workshop } = fakeWorkshop(
      [notion("limit", "real-analysis", "L1-L2"), notion("rank", "linear-algebra", "L1-L2"), notion("sylow", "groups", "L3")],
      both("limit"),
    );

    const brief = await writeSheetBrief(workshop);

    expect(brief.domain).toBe("linear-algebra");
    expect(brief.notions.map((n) => n.slug)).toEqual(["rank"]);
    expect(brief.notions[0]!.missing).toEqual(["course", "method"]);
  });

  it("offers a few notions, prerequisites before what builds on them", async () => {
    const { workshop } = fakeWorkshop([
      notion("c-third", "series", "L1-L2", ["b-second"]),
      notion("b-second", "series", "L1-L2", ["a-first"]),
      notion("a-first", "series", "L3"),
      notion("d-fourth", "series", "L1-L2"),
    ]);

    const brief = await writeSheetBrief(workshop);

    // a-first is L3 but comes before b-second, which needs it; d-fourth is ready and L1-L2.
    expect(brief.notions.map((n) => n.slug)).toEqual(["d-fourth", "a-first", "b-second", "c-third"].slice(0, BRIEF_NOTIONS));
  });

  it("does not offer a kind that is pending, and offers again a kind that was refused, with why", async () => {
    const { workshop } = fakeWorkshop(
      [notion("limit", "real-analysis", "L1-L2")],
      [
        { ...course("limit"), id: "s1", status: "pending" },
        { ...method("limit"), id: "s2", status: "refused", reason: "Le contre-exemple est faux." },
      ],
    );

    const brief = await writeSheetBrief(workshop);

    expect(brief.room).toBe(MAX_PENDING_SHEETS - 1);
    expect(brief.notions).toEqual([
      expect.objectContaining({ slug: "limit", missing: ["method"], refusals: [{ kind: "method", reason: "Le contre-exemple est faux." }] }),
    ]);
  });

  it("has nothing to offer once every notion has its sheets", async () => {
    const { workshop } = fakeWorkshop([notion("limit", "real-analysis", "L1-L2")], both("limit"));

    expect(await writeSheetBrief(workshop)).toEqual({ room: MAX_PENDING_SHEETS, domain: null, notions: [] });
  });
});

describe("prerequisitesFirst", () => {
  it("still lists every notion if a cycle slipped into the graph", () => {
    const lacking = (slug: string, prerequisite: string): NotionLackingSheets => ({
      slug,
      title: slug,
      level: "L3",
      domain: "groups",
      missing: ["course"],
      prerequisites: [{ slug: prerequisite, title: prerequisite, level: "L3", domain: "groups" }],
      refusals: [],
    });

    expect(prerequisitesFirst([lacking("b", "a"), lacking("a", "b")]).map((n) => n.slug)).toEqual(["a", "b"]);
  });
});

describe("submitSheets", () => {
  const graph = [notion("limit", "real-analysis", "L1-L2"), notion("rank", "linear-algebra", "L1-L2")];

  it("accepts sound sheets as pending, with their ids", async () => {
    const { workshop, stored } = fakeWorkshop(graph);

    const results = await submitSheets(workshop, [course("limit"), method("limit")]);

    expect(results).toEqual([
      { accepted: true, id: "s1" },
      { accepted: true, id: "s2" },
    ]);
    expect(stored.map((s) => s.status)).toEqual(["pending", "pending"]);
  });

  it("judges each sheet on its own: an unknown notion, a kind already there, an open formula", async () => {
    const { workshop, stored } = fakeWorkshop(graph, [{ ...course("rank"), id: "s1", status: "verified" }]);

    const results = await submitSheets(workshop, [
      course("no-such-notion"),
      course("rank"),
      course("limit", "Une formule $x ouverte."),
      method("limit"),
    ]);

    expect(results).toEqual([
      { accepted: false, reason: "unknown_notion", detail: "no-such-notion" },
      { accepted: false, reason: "already_written" },
      { accepted: false, reason: "unclosed_formula", detail: "intro" },
      { accepted: true, id: "s2" },
    ]);
    expect(stored).toHaveLength(2);
  });

  it("refuses a pending kind, and a repeat inside the batch", async () => {
    const { workshop } = fakeWorkshop(graph, [{ ...course("rank"), id: "s1", status: "pending" }]);

    const results = await submitSheets(workshop, [course("rank"), method("limit"), method("limit")]);

    expect(results).toEqual([
      { accepted: false, reason: "already_written" },
      { accepted: true, id: "s2" },
      { accepted: false, reason: "already_written" },
    ]);
  });

  it("replaces a refused sheet: the new one is pending, the old reason gone", async () => {
    const { workshop, stored } = fakeWorkshop(graph, [{ ...course("limit"), id: "s1", status: "refused", reason: "Faux." }]);

    const results = await submitSheets(workshop, [course("limit", "Mieux.")]);

    expect(results).toEqual([{ accepted: true, id: "s1" }]);
    expect(stored).toEqual([expect.objectContaining({ id: "s1", status: "pending", content: expect.objectContaining({ intro: "Mieux." }) })]);
    expect(stored[0]!.reason).toBeUndefined();
  });

  it("stops taking sheets once the backlog is full", async () => {
    const pending = Array.from({ length: MAX_PENDING_SHEETS - 1 }, (_, i): Stored => ({ ...course(`n${i}`), id: `p${i}`, status: "pending" }));
    const { workshop } = fakeWorkshop([...graph, ...pending.map((p) => notion(p.notion, "groups", "L3"))], pending);

    const results = await submitSheets(workshop, [course("limit"), method("limit")]);

    expect(results).toEqual([{ accepted: true, id: `s${MAX_PENDING_SHEETS}` }, { accepted: false, reason: "backlog_full" }]);
  });
});

describe("settleSheet", () => {
  const graph = [notion("limit", "real-analysis", "L1-L2")];

  it("verifies a pending sheet, which then leaves the pending list", async () => {
    const { workshop, stored } = fakeWorkshop(graph, [{ ...course("limit"), id: "s1", status: "pending" }]);

    expect(await settleSheet(workshop, "s1", { agrees: true })).toBe("settled");
    expect(stored[0]!.status).toBe("verified");
    expect(await workshop.pending()).toEqual([]);
  });

  it("refuses with a reason, and only with one", async () => {
    const { workshop, stored } = fakeWorkshop(graph, [{ ...course("limit"), id: "s1", status: "pending" }]);

    expect(await settleSheet(workshop, "s1", { agrees: false, reason: "  " })).toBe("reason_required");
    expect(stored[0]!.status).toBe("pending");
    expect(await settleSheet(workshop, "s1", { agrees: false, reason: "Le théorème cité est faux." })).toBe("settled");
    expect(stored[0]).toEqual(expect.objectContaining({ status: "refused", reason: "Le théorème cité est faux." }));
  });

  it("settles a sheet once", async () => {
    const { workshop } = fakeWorkshop(graph, [{ ...course("limit"), id: "s1", status: "verified" }]);

    expect(await settleSheet(workshop, "s1", { agrees: true })).toBe("not_pending");
    expect(await settleSheet(workshop, "nope", { agrees: true })).toBe("not_pending");
  });
});
