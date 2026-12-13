import { Button } from "../Button/Button.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import type { NodeState, TerraMapEdge, TerraMapGroup, TerraMapNode } from "./TerraMap.tsx";

/*
 * Sample data for the TerraMap stories and its guide: three domains of notions, with the states
 * the app would compute. Not part of the design system's API.
 */

/** What the app computes: each notion's state, from the reader's answers and the prerequisites. */
export const STATES: Record<string, NodeState> = {
  "vector-spaces": "explored",
  dimension: "explored",
  "linear-maps": "explored",
  determinant: "explored",
  eigenvalues: "explored",
  "characteristic-polynomial": "frontier",
  diagonalization: "fog",
  "cayley-hamilton": "fog",
  sequences: "explored",
  continuity: "explored",
  ivt: "frontier",
  series: "frontier",
  integrals: "fog",
  spaces: "fog",
  expectation: "fog",
};

export const NOTIONS: Omit<TerraMapNode, "state">[] = [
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

/** The captions the app writes from the states: progress, or "terra incognita". */
export function groupsFor(nodes: TerraMapNode[]): TerraMapGroup[] {
  const base: Omit<TerraMapGroup, "caption">[] = [
    { id: "algebra", label: "Algèbre linéaire", tone: "algebra" },
    { id: "analysis", label: "Analyse réelle", tone: "analysis" },
    { id: "probability", label: "Probabilités", tone: "probability" },
  ];
  return base.map((g) => {
    const members = nodes.filter((n) => n.group === g.id);
    const explored = members.filter((n) => n.state === "explored").length;
    return { ...g, caption: explored === 0 ? "terra incognita" : `${explored} / ${members.length} explorées` };
  });
}

export function nodesWith(states: Record<string, NodeState>): TerraMapNode[] {
  return NOTIONS.map((n) => (states[n.id] ? { ...n, state: states[n.id]! } : n));
}

export const nodes = nodesWith(STATES);
export const groups = groupsFor(nodes);

/**
 * One domain alone, Algèbre linéaire, with its notions and the links between them: the level
 * stories show a single continent, so each level reads at a glance.
 */
export const one = {
  groups: groups.filter((g) => g.id === "algebra"),
  nodes: nodes.filter((n) => n.group === "algebra"),
  edges: edges.filter((e) => nodes.find((n) => n.id === e.from)?.group === "algebra" && nodes.find((n) => n.id === e.to)?.group === "algebra"),
};

/** A notion's sheet, as the app would write it: its name, why it stands where it does, what to do. */
export function NotionSheet(id: string) {
  const notion = nodes.find((n) => n.id === id)!;
  const text = {
    explored: "Explorée : tu y as répondu juste.",
    frontier: "Tu connais déjà ses prérequis : elle est à ta portée.",
    fog: "Il te manque encore un prérequis pour l’explorer.",
  }[notion.state ?? "explored"];
  return (
    <>
      <SectionTitle as="h2">{notion.label}</SectionTitle>
      <Prose>
        <p>{text}</p>
      </Prose>
      {notion.state === "frontier" && <Button variant="primary">Explorer : 3 questions</Button>}
    </>
  );
}
