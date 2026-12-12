import type { SheetListItem } from "@lemmanade/shared";
import { describe, expect, it } from "vitest";
import { shelveSheets } from "./library.ts";

const item = (id: string, kind: "course" | "method", slug: string, title: string, domain: SheetListItem["notion"]["domain"], level: SheetListItem["notion"]["level"] = "L1-L2"): SheetListItem => ({
  id,
  kind,
  notion: { slug, title, domain, level },
});

describe("shelveSheets", () => {
  it("gathers sheets by notion, course first, and notions by domain", () => {
    const shelves = shelveSheets([
      item("2", "method", "diag", "Diagonalisation", "linear-algebra"),
      item("3", "course", "ivt", "Théorème des valeurs intermédiaires", "real-analysis"),
      item("1", "course", "diag", "Diagonalisation", "linear-algebra"),
    ]);
    expect(shelves.map((s) => s.domain)).toEqual(["linear-algebra", "real-analysis"]);
    expect(shelves[0]!.notions).toEqual([
      { notion: expect.objectContaining({ slug: "diag" }), sheets: [{ id: "1", kind: "course" }, { id: "2", kind: "method" }] },
    ]);
  });

  it("orders notions by level, then title", () => {
    const [shelf] = shelveSheets([
      item("1", "course", "b", "Bêta", "topology", "M1"),
      item("2", "course", "z", "Zêta", "topology", "L1-L2"),
      item("3", "course", "a", "Alpha", "topology", "L1-L2"),
    ]);
    expect(shelf!.notions.map((n) => n.notion.slug)).toEqual(["a", "z", "b"]);
  });

  it("is empty without sheets", () => {
    expect(shelveSheets([])).toEqual([]);
  });
});
