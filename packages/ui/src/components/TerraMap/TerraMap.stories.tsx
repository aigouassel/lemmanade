import { useMemo, useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { PageTitle } from "../Page/Page.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { edges, groupsFor, nodesFor, placeOf, READER_LEVEL } from "./TerraMap.fixtures.ts";
import { TerraMap } from "./TerraMap.tsx";
import styles from "./TerraMap.stories.module.css";

/*
 * The map's own page in the Carte section, like the guide and Lieu: a title, and the whole map
 * in the rest of the page. A playground: nothing frozen, every interaction.
 */
const meta = preview.meta({
  title: "Carte/TerraMap",
  tags: ["!autodocs"],
  parameters: { layout: "fullscreen", controls: { disable: true } },
});

/**
 * The whole map, as the app shows it: without a level (a visitor, everything sharp) or to a
 * reader who identifies with L1–L2 (the other notions veiled). Move, zoom (wheel, pinch,
 * + / − / 0 or the buttons) from Continent to Région, point at a notion to open its sheet, choose
 * it to reach its Lieu. Each level of view alone, frozen, is shown in the guide.
 */
export const Playground = meta.story({
  name: "TerraMap",
  render: function Render() {
    const [selected, setSelected] = useState<string | null>(null);
    const [reader, setReader] = useState<"none" | "level">("none");
    const level = reader === "level" ? READER_LEVEL : undefined;
    // Memoized: the map lays itself out again only when its data change.
    const nodes = useMemo(() => nodesFor(level), [level]);
    const groups = useMemo(() => groupsFor(nodes, level), [nodes, level]);
    return (
      <div className={styles.page}>
        <header className={styles.header}>
          <PageTitle>La carte</PageTitle>
          <SegmentedControl
            aria-label="Niveau du lecteur"
            size="sm"
            value={reader}
            onChange={setReader}
            options={[
              { value: "none", label: "Sans niveau" },
              { value: "level", label: `Niveau ${READER_LEVEL}` },
            ]}
          />
        </header>
        <div className={styles.map}>
          <TerraMap
            groups={groups}
            nodes={nodes}
            edges={edges}
            selected={selected}
            onSelect={setSelected}
            placeOf={placeOf}
            aria-label="Carte des notions"
          />
        </div>
      </div>
    );
  },
});
