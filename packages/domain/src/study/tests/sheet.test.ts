import { describe, expect, it } from "vitest";
import { Notion } from "../entities/notion.ts";
import { Sheet, closesFormulas, libraryOrder, sheetTexts } from "../entities/sheet.ts";
import type { SheetRepository } from "../repositories/sheet-repository.ts";
import { listLibrary } from "../usecases/list-library.ts";
import { readSheet } from "../usecases/read-sheet.ts";
import { NotionSlug } from "../value-objects/notion-slug.ts";
import type { SheetSummary } from "../types.ts";

const notion = (title: string) => Notion.restore({ slug: NotionSlug.restore(title.toLowerCase()), domain: "groups", level: "L3", title });

const method = (id: string, ownerId: string | null) =>
  Sheet.restore({ id, notion: notion("Sylow"), ownerId, body: methodBody });

const methodBody = {
  kind: "method" as const,
  content: {
    goal: "But",
    whenToUse: "Quand",
    steps: [
      { title: "Un", detail: "$p$" },
      { title: "Deux", detail: "Fin" },
    ],
    pitfalls: [],
    workedExample: { statement: "Énoncé", solution: "Solution" },
  },
};

/** A repository in memory: the domain's rules need no database. */
class InMemorySheetRepository implements SheetRepository {
  constructor(private readonly sheets: Sheet[]) {}

  async findById(id: string): Promise<Sheet | null> {
    return this.sheets.find((s) => s.id === id) ?? null;
  }

  async listBank(): Promise<SheetSummary[]> {
    return this.sheets.filter((s) => s.isInBank).map((s) => s.summary());
  }
}

describe("Sheet.isReadableBy", () => {
  it("lets anyone read the bank, and only its owner read a private sheet", () => {
    expect(method("b", null).isReadableBy(null)).toBe(true);
    expect(method("b", null).isReadableBy("ada")).toBe(true);
    expect(method("m", "ada").isReadableBy("ada")).toBe(true);
    expect(method("m", "ada").isReadableBy("alan")).toBe(false);
    expect(method("m", "ada").isReadableBy(null)).toBe(false);
  });
});

describe("readSheet", () => {
  it("hides someone else's private sheet as if it did not exist", async () => {
    const repo = new InMemorySheetRepository([method("bank", null), method("mine", "ada")]);
    expect(await readSheet(repo, "bank", null)).toMatchObject({ id: "bank" });
    expect(await readSheet(repo, "mine", "ada")).toMatchObject({ id: "mine" });
    expect(await readSheet(repo, "mine", "alan")).toBeNull();
    expect(await readSheet(repo, "missing", "ada")).toBeNull();
  });
});

describe("listLibrary", () => {
  it("orders the bank by notion title in French, course before method", async () => {
    const summary = (id: string, title: string, kind: "course" | "method"): SheetSummary => ({ id, kind, notion: notion(title) });
    const repo: SheetRepository = {
      findById: async () => null,
      listBank: async () => [summary("1", "Théorème de Sylow", "method"), summary("2", "Équation de Pell", "method"), summary("3", "Théorème de Sylow", "course")],
    };
    expect((await listLibrary(repo)).map((s) => s.id)).toEqual(["2", "3", "1"]);
    expect(libraryOrder(summary("a", "B", "course"), summary("b", "a", "course"))).toBeGreaterThan(0);
  });
});

describe("formulas in a sheet", () => {
  it("lists every text with its path, and tells an open formula", () => {
    expect(sheetTexts(method("x", null).format().content)).toContainEqual(["steps.0.detail", "$p$"]);
    expect(closesFormulas("$x$ et $y$")).toBe(true);
    expect(closesFormulas(String.raw`$x$ coûte 5 \$`)).toBe(true);
    expect(closesFormulas("$x")).toBe(false);
  });
});
