import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Button } from "../Button/Button.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { SectionTitle } from "../SectionTitle/SectionTitle.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { TerraMap, type TerraMapEdge, type TerraMapGroup, type TerraMapNode, type NodeState } from "./TerraMap.tsx";

const meta = preview.meta({
  title: "Carte/TerraMap",
  component: TerraMap,
  parameters: { layout: "fullscreen" },
  // The map fills its container: the container gives the height.
  decorators: [(Story) => <div style={{ height: "100vh" }}>{Story()}</div>],
});

/** What the app computes: each notion's state, from the reader's answers and the prerequisites. */
const STATES: Record<string, NodeState> = {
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

const NOTIONS: Omit<TerraMapNode, "state">[] = [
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

const edges: TerraMapEdge[] = [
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
function groupsFor(nodes: TerraMapNode[]): TerraMapGroup[] {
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

function nodesWith(states: Record<string, NodeState>): TerraMapNode[] {
  return NOTIONS.map((n) => (states[n.id] ? { ...n, state: states[n.id]! } : n));
}

const nodes = nodesWith(STATES);
const groups = groupsFor(nodes);

/**
 * Continent: the map opens on the domains, each with its name and progress, the fog over what is
 * not explored. Frozen (`frozen`), like the next two: a still picture of the level.
 */
export const Continent = meta.story({
  name: "Continent",
  args: { groups, nodes, edges, frozen: true, "aria-label": "Carte des notions" },
});

/**
 * Région: the map opens on a single domain (`initialFocus`), its notions, labels and paths.
 * Frozen: a still picture of the level.
 */
export const Region = meta.story({
  name: "Région",
  args: { groups, nodes, edges, initialFocus: "algebra", frozen: true, "aria-label": "Carte des notions" },
});

/**
 * Lieu: a notion chosen, the camera settles beside it and its sheet unfolds from its dot
 * (effect 3). Frozen: only choosing a notion moves the camera. Escape, the close button or a click
 * on the map closes the sheet; another notion opens its own.
 */
export const Lieu = meta.story({
  name: "Lieu",
  render: function Render() {
    const [selected, setSelected] = useState<string | null>("characteristic-polynomial");
    return (
      <TerraMap
        groups={groups}
        nodes={nodes}
        edges={edges}
        initialFocus="algebra"
        frozen
        selected={selected}
        onSelect={setSelected}
        renderDetail={(id) => {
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
        }}
        aria-label="Carte des notions"
      />
    );
  },
});

/** Without states, every node counts as explored: the whole map is clear. */
export const AllExplored = meta.story({
  name: "Sans progression",
  args: { groups: groupsFor(nodesWith({})), nodes: NOTIONS, edges, "aria-label": "Carte des notions" },
});

/** A filter fades what it sets aside, at its place: the geography stays. */
export const Dimmed = meta.story({
  name: "Avec un filtre",
  render: function Render() {
    const [group, setGroup] = useState("algebra");
    const dimmed = new Set(nodes.filter((n) => n.group !== group).map((n) => n.id));
    return (
      <div style={{ position: "relative", height: "100%" }}>
        <TerraMap groups={groups} nodes={nodes} edges={edges} dimmed={dimmed} aria-label="Carte des notions" />
        <div style={{ position: "absolute", top: 16, left: 16 }}>
          <SegmentedControl
            aria-label="Domaine"
            size="sm"
            value={group}
            onChange={setGroup}
            options={groups.map((g) => ({ value: g.id, label: g.label }))}
          />
        </div>
      </div>
    );
  },
});

/**
 * Effect 2, a notion conquered: answer right and "Polynôme caractéristique" leaves the frontier.
 * Zoom on Algèbre linéaire first, then press the button: the fog recedes from it, then the
 * paths to what it unlocks are traced, one after the other.
 */
export const Conquest = meta.story({
  name: "Une notion conquise",
  render: function Render() {
    const [states, setStates] = useState(STATES);
    const won = states["characteristic-polynomial"] === "explored";
    const current = nodesWith(states);
    const toggle = () =>
      setStates(
        won
          ? STATES
          : { ...STATES, "characteristic-polynomial": "explored", diagonalization: "frontier", "cayley-hamilton": "frontier" },
      );
    return (
      <div style={{ position: "relative", height: "100%" }}>
        <TerraMap groups={groupsFor(current)} nodes={current} edges={edges} aria-label="Carte des notions" />
        <div style={{ position: "absolute", top: 16, left: 16 }}>
          <Button variant={won ? "secondary" : "primary"} onClick={toggle}>
            {won ? "Recommencer" : "Répondre juste"}
          </Button>
        </div>
      </div>
    );
  },
});
