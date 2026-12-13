import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Button } from "../Button/Button.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { edges, groups, groupsFor, NOTIONS, nodes, nodesWith, NotionSheet, STATES } from "./TerraMap.fixtures.tsx";
import { TerraMap } from "./TerraMap.tsx";

const meta = preview.meta({
  title: "Carte/TerraMap",
  component: TerraMap,
  parameters: { layout: "fullscreen" },
  // The map fills its container: the container gives the height.
  decorators: [(Story) => <div style={{ height: "100vh" }}>{Story()}</div>],
});

/**
 * The whole map, as the app shows it: all of it, the whole page, every interaction. Move, zoom
 * (wheel, pinch, + / − / 0 or the buttons) from Continent to Région, choose a notion to reach its
 * Lieu. Not configurable. Each level alone, frozen, is shown in the guide (Carte/Guide).
 */
export const FullMap = meta.story({
  name: "Carte",
  tags: ["!autodocs"],
  parameters: { controls: { disable: true } },
  render: function Render() {
    const [selected, setSelected] = useState<string | null>(null);
    return (
      <TerraMap
        groups={groups}
        nodes={nodes}
        edges={edges}
        selected={selected}
        onSelect={setSelected}
        renderDetail={NotionSheet}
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
