import { describe, expect, it } from "vitest";
import { Notion } from "../entities/notion.ts";
import { Sheet, closesFormulas, libraryOrder, sheetTexts } from "../entities/sheet.ts";
import type { SheetRepository } from "../repositories/sheet-repository.ts";
import { listLibrary } from "../usecases/list-library.ts";
import { NotionSlug } from "../value-objects/notion-slug.ts";
import type { SheetSummary } from "../types.ts";

const notion = (title: string) => Notion.restore({ slug: NotionSlug.restore(title.toLowerCase()), domain: "groups", level: "L3", title });

const method = (id: string) => Sheet.restore({ id, notion: notion("Sylow"), body: methodBody });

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
    expect(sheetTexts(method("x").format().content)).toContainEqual(["steps.0.detail", "$p$"]);
    expect(closesFormulas("$x$ et $y$")).toBe(true);
    expect(closesFormulas(String.raw`$x$ coûte 5 \$`)).toBe(true);
    expect(closesFormulas("$x")).toBe(false);
  });
});
