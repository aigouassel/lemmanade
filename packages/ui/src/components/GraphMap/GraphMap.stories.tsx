import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { GraphMap, type GraphMapEdge, type GraphMapGroup, type GraphMapNode, type GroupOffsets } from "./GraphMap.tsx";

const meta = preview.meta({
  title: "Composites/GraphMap",
  component: GraphMap,
  parameters: { layout: "fullscreen" },
  // The map fills its container: the container gives the height.
  decorators: [(Story) => <div style={{ height: "100vh" }}>{Story()}</div>],
});

const groups: GraphMapGroup[] = [
  { id: "algebra", label: "Algèbre linéaire", tone: "algebra" },
  { id: "analysis", label: "Analyse réelle", tone: "analysis" },
  { id: "probability", label: "Probabilités", tone: "probability" },
];

const nodes: GraphMapNode[] = [
  { id: "vector-spaces", group: "algebra", label: "Espaces vectoriels et sous-espaces" },
  { id: "dimension", group: "algebra", label: "Dimension finie" },
  { id: "eigenvalues", group: "algebra", label: "Valeurs propres et vecteurs propres" },
  { id: "diagonalization", group: "algebra", label: "Diagonalisation" },
  { id: "trigonalization", group: "algebra", label: "Trigonalisation" },
  { id: "sequences", group: "analysis", label: "Suites réelles et limites" },
  { id: "continuity", group: "analysis", label: "Continuité" },
  { id: "ivt", group: "analysis", label: "Théorème des valeurs intermédiaires" },
  { id: "series", group: "analysis", label: "Séries numériques" },
  { id: "spaces", group: "probability", label: "Espaces probabilisés" },
  { id: "expectation", group: "probability", label: "Espérance et variance" },
];

const edges: GraphMapEdge[] = [
  { from: "vector-spaces", to: "dimension", directed: true },
  { from: "dimension", to: "eigenvalues", directed: true },
  { from: "eigenvalues", to: "diagonalization", directed: true },
  { from: "eigenvalues", to: "trigonalization", directed: true },
  { from: "diagonalization", to: "trigonalization", directed: false },
  { from: "sequences", to: "continuity", directed: true },
  { from: "continuity", to: "ivt", directed: true },
  { from: "sequences", to: "series", directed: true },
  { from: "series", to: "expectation", directed: true },
  { from: "spaces", to: "expectation", directed: true },
];

/** Opens on the zones and their names; zoom in (wheel, pinch, + or the buttons) to read the nodes and edges. */
export const Default = meta.story({
  name: "Carte",
  args: { groups, nodes, edges, "aria-label": "Carte des notions" },
});

/** A filter fades what it sets aside, at its place: the geography stays. */
export const Dimmed = meta.story({
  name: "Avec un filtre",
  render: function Render() {
    const [group, setGroup] = useState("algebra");
    const dimmed = new Set(nodes.filter((n) => n.group !== group).map((n) => n.id));
    return (
      <div style={{ position: "relative", height: "100%" }}>
        <GraphMap groups={groups} nodes={nodes} edges={edges} dimmed={dimmed} aria-label="Carte des notions" />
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

/** Each group moves by its name tag; the story keeps the offsets, as the app does in localStorage. */
export const Draggable = meta.story({
  name: "Domaines déplaçables",
  render: function Render() {
    const [offsets, setOffsets] = useState<GroupOffsets>({});
    return (
      <GraphMap
        groups={groups}
        nodes={nodes}
        edges={edges}
        groupOffsets={offsets}
        onGroupOffsetsChange={setOffsets}
        aria-label="Carte des notions"
      />
    );
  },
});
