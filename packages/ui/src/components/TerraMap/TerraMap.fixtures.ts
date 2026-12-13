import type { TerraMapEdge, TerraMapGroup, TerraMapNode } from "./TerraMap.tsx";

/*
 * Sample data for the TerraMap stories and its guide: three domains of notions, each notion with
 * its level, and a reader who identifies with one level. Not part of the design system's API.
 */

/** The level the sample reader identifies with: what the app will read from their settings. */
export const READER_LEVEL = "L1–L2";

export const NOTIONS: TerraMapNode[] = [
  { id: "vector-spaces", group: "algebra", label: "Espaces vectoriels et sous-espaces" },
  { id: "dimension", group: "algebra", label: "Bases et dimension" },
  { id: "linear-maps", group: "algebra", label: "Applications linéaires" },
  { id: "determinant", group: "algebra", label: "Déterminant" },
  { id: "eigenvalues", group: "algebra", label: "Valeurs propres et vecteurs propres" },
  { id: "characteristic-polynomial", group: "algebra", label: "Polynôme caractéristique" },
  { id: "diagonalization", group: "algebra", label: "Diagonalisation" },
  { id: "cayley-hamilton", group: "algebra", label: "Théorème de Cayley-Hamilton" },
  { id: "sequences", group: "analysis", label: "Suites réelles et limites" },
  { id: "continuity", group: "analysis", label: "Continuité" },
  { id: "ivt", group: "analysis", label: "Théorème des valeurs intermédiaires" },
  { id: "series", group: "analysis", label: "Séries numériques" },
  { id: "integrals", group: "analysis", label: "Intégrale de Riemann" },
  { id: "spaces", group: "probability", label: "Espaces probabilisés" },
  { id: "expectation", group: "probability", label: "Espérance et variance" },
];

export const edges: TerraMapEdge[] = [
  { from: "vector-spaces", to: "dimension", directed: true },
  { from: "dimension", to: "linear-maps", directed: true },
  { from: "linear-maps", to: "determinant", directed: true },
  { from: "linear-maps", to: "eigenvalues", directed: true },
  { from: "eigenvalues", to: "characteristic-polynomial", directed: true },
  { from: "determinant", to: "characteristic-polynomial", directed: true },
  { from: "characteristic-polynomial", to: "diagonalization", directed: true },
  { from: "characteristic-polynomial", to: "cayley-hamilton", directed: true },
  { from: "sequences", to: "continuity", directed: true },
  { from: "continuity", to: "ivt", directed: true },
  { from: "sequences", to: "series", directed: true },
  { from: "continuity", to: "integrals", directed: true },
  { from: "spaces", to: "expectation", directed: true },
  { from: "series", to: "expectation", directed: false },
];

/** Each notion's level, as the app shows it (its stable key translated). */
export const LEVELS: Record<string, string> = {
  "vector-spaces": "L1–L2",
  dimension: "L1–L2",
  "linear-maps": "L1–L2",
  determinant: "L1–L2",
  eigenvalues: "L1–L2",
  "characteristic-polynomial": "L1–L2",
  diagonalization: "L3",
  "cayley-hamilton": "L3",
  sequences: "L1–L2",
  continuity: "L1–L2",
  ivt: "L1–L2",
  series: "L1–L2",
  integrals: "L3",
  spaces: "L3",
  expectation: "L3",
};

/**
 * What the app computes: a notion outside the reader's level is veiled. Without a level (a visitor
 * who is not signed in), nothing is.
 */
export function nodesFor(level?: string): TerraMapNode[] {
  return NOTIONS.map((n) => (level && LEVELS[n.id] !== level ? { ...n, veiled: true } : n));
}

/** The levels a reader can filter on, in order. */
export const LEVEL_OPTIONS = ["L1–L2", "L3"].map((level) => ({ value: level, label: level }));

/**
 * What the app computes from its filters: a notion is veiled when levels are chosen and its own is
 * not one of them, or when groups are chosen and its own is not one of them. No choice, no veil.
 */
export function nodesFiltered(levels: ReadonlyArray<string>, chosenGroups: ReadonlyArray<string>): TerraMapNode[] {
  return NOTIONS.map((n) => {
    const offLevel = levels.length > 0 && !levels.includes(LEVELS[n.id] ?? "");
    const offGroup = chosenGroups.length > 0 && !chosenGroups.includes(n.group);
    return offLevel || offGroup ? { ...n, veiled: true } : n;
  });
}

/** The captions the app writes: how much of each domain is at the reader's level, if it is known. */
export function groupsFor(nodes: TerraMapNode[], level?: string): TerraMapGroup[] {
  const base: Omit<TerraMapGroup, "caption">[] = [
    { id: "algebra", label: "Algèbre linéaire", tone: "algebra" },
    { id: "analysis", label: "Analyse réelle", tone: "analysis" },
    { id: "probability", label: "Probabilités", tone: "probability" },
  ];
  return base.map((g) => {
    const members = nodes.filter((n) => n.group === g.id);
    const sharp = members.filter((n) => !n.veiled).length;
    return { ...g, caption: level ? `${sharp} / ${members.length} à ton niveau` : `${members.length} notions` };
  });
}

export const nodes = nodesFor(READER_LEVEL);
export const groups = groupsFor(nodes, READER_LEVEL);

/**
 * One domain alone, Algèbre linéaire, with its notions and the links between them: the level
 * stories show a single continent, so each level reads at a glance.
 */
export const one = {
  groups: groups.filter((g) => g.id === "algebra"),
  nodes: nodes.filter((n) => n.group === "algebra"),
  edges: edges.filter((e) => nodes.find((n) => n.id === e.from)?.group === "algebra" && nodes.find((n) => n.id === e.to)?.group === "algebra"),
};

/** What a notion's sheet shows besides its name: its level and its page, as the app gives them. */
export function placeOf(id: string): { level: string; href: string } | undefined {
  const level = LEVELS[id];
  return level ? { level, href: `/notions/${id}` } : undefined;
}
