import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { edges, groups, groupsFor, nodes, nodesFor, placeOf } from "./TerraMap.fixtures.ts";
import { TerraMap } from "./TerraMap.tsx";

const meta = preview.meta({
  title: "Carte/TerraMap",
  component: TerraMap,
  parameters: { layout: "fullscreen" },
  // The map fills its container: the container gives the height.
  decorators: [(Story) => <div style={{ height: "100vh" }}>{Story()}</div>],
});

/**
 * The whole map, as the app shows it to a reader who identifies with L1–L2: all of it, the whole
 * page, every interaction. Move, zoom (wheel, pinch, + / − / 0 or the buttons) from Continent to
 * Région, point at a notion to open its sheet, choose it to reach its Lieu. Not configurable.
 * Each level of view alone, frozen, is shown in the guide (Carte/Guide).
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
        placeOf={placeOf}
        aria-label="Carte des notions"
      />
    );
  },
});

/**
 * Without a level (a visitor who is not signed in), no node is veiled: the whole map is sharp, the
 * fog cleared around every notion.
 */
export const NoLevel = meta.story({
  name: "Sans niveau",
  args: { groups: groupsFor(nodesFor()), nodes: nodesFor(), edges, "aria-label": "Carte des notions" },
});

/**
 * The level the reader identifies with decides what is sharp: the notions of that level are ink
 * dots, the others are veiled (a ring and a "?" under the fog). Zoom in, then change the level.
 */
export const ByLevel = meta.story({
  name: "Selon le niveau",
  render: function Render() {
    const [level, setLevel] = useState("none");
    const known = level === "none" ? undefined : level;
    const current = nodesFor(known);
    return (
      <div style={{ position: "relative", height: "100%" }}>
        <TerraMap groups={groupsFor(current, known)} nodes={current} edges={edges} aria-label="Carte des notions" />
        <div style={{ position: "absolute", top: 16, left: 16 }}>
          <SegmentedControl
            aria-label="Niveau du lecteur"
            size="sm"
            value={level}
            onChange={setLevel}
            options={[
              { value: "none", label: "Aucun" },
              { value: "L1–L2", label: "L1–L2" },
              { value: "L3", label: "L3" },
            ]}
          />
        </div>
      </div>
    );
  },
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
