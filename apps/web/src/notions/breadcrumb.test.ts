import { describe, expect, it } from "vitest";
import { domainBreadcrumb, notionBreadcrumb } from "./breadcrumb.ts";

const notion = { slug: "diagonalization", title: "Diagonalisation", domain: "linear-algebra", level: "L1-L2" } as const;

describe("breadcrumb paths", () => {
  it("a domain: the index, then the domain as the current page", () => {
    expect(domainBreadcrumb("linear-algebra")).toEqual([
      { label: "Domaines", href: "/domaines" },
      { label: "Algèbre linéaire" },
    ]);
  });

  it("a notion: domain and level link to the domain's programme at that level", () => {
    expect(notionBreadcrumb(notion)).toEqual([
      { label: "Domaines", href: "/domaines" },
      { label: "Algèbre linéaire", href: "/domaines/linear-algebra" },
      { label: "L1–L2", href: "/domaines/linear-algebra#L1-L2" },
      { label: "Diagonalisation" },
    ]);
  });
});
