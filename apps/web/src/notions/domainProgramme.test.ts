import type { NotionGraph } from "@terramath/sdk";
import { describe, expect, it } from "vitest";
import { asksFullProgramme, countsByLevel, domainHref, domainRows, domainView, indexRows, parseDomain } from "./domainProgramme.ts";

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
    });
  });
});

describe("indexRows", () => {
  const rows = domainRows(graph, (d) => d);

  it("keeps the order of the rows for a visitor, none favoured", () => {
    const index = indexRows(rows, null);
    expect(index.map((r) => r.domain)).toEqual(rows.map((r) => r.domain));
    expect(index.every((r) => !r.favourite && r.level === null)).toBe(true);
  });

  it("puts the favoured domains first, each group in the order it was given", () => {
    const index = indexRows(rows, { level: "L3", favouriteDomains: ["topology", "groups"], domainLevels: {} });
    expect(index.slice(0, 2).map((r) => r.domain)).toEqual(["groups", "topology"]);
    expect(index.slice(2).map((r) => r.domain)).toEqual(rows.map((r) => r.domain).filter((d) => d !== "groups" && d !== "topology"));
  });

  it("gives a favoured domain its own level, else the student's, else none", () => {
    const index = indexRows(rows, { level: "L3", favouriteDomains: ["topology", "groups"], domainLevels: { groups: "M1", probability: "M1" } });
    expect(index.find((r) => r.domain === "groups")!.level).toBe("M1");
    expect(index.find((r) => r.domain === "topology")!.level).toBe("L3");
    // A level kept for a domain that is no longer favoured is not shown.
    expect(index.find((r) => r.domain === "probability")!.level).toBeNull();
    const noLevel = indexRows(rows, { level: null, favouriteDomains: ["topology"], domainLevels: {} });
    expect(noLevel[0]).toMatchObject({ domain: "topology", favourite: true, level: null });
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
    expect(domainView({ level: null, favouriteDomains: ["probability"], domainLevels: {} }, "probability", false)).toEqual({ kind: "focus", level: null });
  });

  it("focuses on the level set for the domain, over the student's own", () => {
    const set = { ...student, domainLevels: { probability: "L1-L2" } } as const;
    expect(domainView(set, "probability", false)).toEqual({ kind: "focus", level: "L1-L2" });
    expect(domainView(set, "probability", true)).toEqual({ kind: "full", level: "L1-L2" });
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
