import type { NotionGraph } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { asksFullProgramme, countsByLevel, domainHref, domainLevelHref, domainRows, domainView, indexLevelFrom, indexLevelParams, indexRows, parseDomain } from "./domainProgramme.ts";

const graph: NotionGraph = {
  notions: [
    { slug: "basis", domain: "linear-algebra", level: "L1-L2", title: "Base" },
    { slug: "vector-space", domain: "linear-algebra", level: "L1-L2", title: "Espace vectoriel" },
    { slug: "jordan", domain: "linear-algebra", level: "L3", title: "Réduction de Jordan" },
    { slug: "group", domain: "groups", level: "L1-L2", title: "Groupe" },
  ],
  links: [{ from: "vector-space", to: "basis", kind: "prerequisite" }],
};

describe("parseDomain", () => {
  it("accepts a stable English key and nothing else", () => {
    expect(parseDomain("linear-algebra")).toBe("linear-algebra");
    expect(parseDomain("algebre-lineaire")).toBeNull();
  });
});

describe("countsByLevel", () => {
  it("counts the notions of the domain per level", () => {
    expect(countsByLevel(graph, "linear-algebra")).toEqual({ "L1-L2": 2, L3: 1, M1: 0 });
  });
});

describe("domainRows", () => {
  it("lists all fifteen domains by label, with their counts", () => {
    const rows = domainRows(graph, (d) => d);
    expect(rows).toHaveLength(15);
    expect(rows[0]!.domain).toBe("combinatorics");
    expect(rows.find((r) => r.domain === "linear-algebra")).toEqual({
      domain: "linear-algebra",
      counts: { "L1-L2": 2, L3: 1, M1: 0 },
      total: 3,
      covered: ["L1-L2", "L3"],
    });
  });
});

describe("indexLevelFrom", () => {
  const params = (query: string) => new URLSearchParams(query);

  it("reads the level the address asks for, all levels included", () => {
    expect(indexLevelFrom(params("niveau=M1"), "L3")).toBe("M1");
    expect(indexLevelFrom(params("niveau=all"), "L3")).toBe("all");
  });

  it("opens at the student's level without one, else at all levels, and ignores what it can't read", () => {
    expect(indexLevelFrom(params(""), "L3")).toBe("L3");
    expect(indexLevelFrom(params(""), null)).toBe("all");
    expect(indexLevelFrom(params("niveau=M2"), null)).toBe("all");
  });

  it("writes the level back as it reads it", () => {
    for (const level of ["L1-L2", "M1", "all"] as const) expect(indexLevelFrom(indexLevelParams(level), null)).toBe(level);
  });
});

describe("indexRows", () => {
  const rows = domainRows(graph, (d) => d);

  it("shows every domain at all levels, with all its notions, leading to its page", () => {
    const index = indexRows(rows, null, "all");
    expect(index.map((r) => r.domain)).toEqual(rows.map((r) => r.domain));
    expect(index.find((r) => r.domain === "linear-algebra")).toEqual({ domain: "linear-algebra", count: 3, favourite: false, href: domainHref("linear-algebra") });
  });

  it("keeps at one level only the domains that cover it, with their notions at that level, leading to that level", () => {
    const index = indexRows(rows, null, "L3");
    expect(index).toEqual([{ domain: "linear-algebra", count: 1, favourite: false, href: domainLevelHref("linear-algebra", "L3") }]);
    expect(indexRows(rows, null, "M1")).toEqual([]);
  });

  it("marks the domains a student favours, without moving them", () => {
    const index = indexRows(rows, { level: "L3", favouriteDomains: ["topology", "groups"] }, "all");
    expect(index.map((r) => r.domain)).toEqual(rows.map((r) => r.domain));
    expect(index.filter((r) => r.favourite).map((r) => r.domain)).toEqual(["groups", "topology"]);
  });
});

describe("domainView", () => {
  const student = { level: "L3", favouriteDomains: ["probability"], domainLevels: {} } as const;

  it("is normal for a visitor and for a domain the student does not favour", () => {
    expect(domainView(null, "probability", false)).toEqual({ kind: "normal" });
    expect(domainView(student, "groups", false)).toEqual({ kind: "normal" });
    expect(domainView(student, "groups", true)).toEqual({ kind: "normal" });
  });

  it("focuses a favourite domain on the student's level", () => {
    expect(domainView(student, "probability", false)).toEqual({ kind: "focus", level: "L3" });
  });

  it("focuses without a level when none is declared", () => {
    expect(domainView({ level: null, favouriteDomains: ["probability"] }, "probability", false)).toEqual({ kind: "focus", level: null });
  });

  it("focuses on the student's level, not on one kept for the domain", () => {
    const set = { ...student, domainLevels: { probability: "L1-L2" } } as const;
    expect(domainView(set, "probability", false)).toEqual({ kind: "focus", level: "L3" });
  });

  it("shows the full programme when asked, and keeps the level to go back to", () => {
    expect(domainView(student, "probability", true)).toEqual({ kind: "full", level: "L3" });
  });
});

describe("asksFullProgramme", () => {
  it("reads the view in the address, and takes a level's anchor as asking for it", () => {
    expect(asksFullProgramme(new URLSearchParams(), "")).toBe(false);
    expect(asksFullProgramme(new URLSearchParams("vue=full"), "")).toBe(true);
    expect(asksFullProgramme(new URLSearchParams("vue=other"), "")).toBe(false);
    expect(asksFullProgramme(new URLSearchParams(), "#L3")).toBe(true);
    expect(asksFullProgramme(new URLSearchParams(), "#L1-L2")).toBe(true);
    expect(asksFullProgramme(new URLSearchParams(), "#programme")).toBe(false);
  });

  it("is what domainHref writes", () => {
    const [path, query] = domainHref("probability", "full").split("?");
    expect(path).toBe("/domaines/probability");
    expect(asksFullProgramme(new URLSearchParams(query), "")).toBe(true);
    expect(domainHref("probability")).toBe("/domaines/probability");
  });
});
