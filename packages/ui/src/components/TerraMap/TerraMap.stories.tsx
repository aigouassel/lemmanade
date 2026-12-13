import { useMemo, useState } from "react";
import { expect, waitFor, within } from "storybook/test";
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
  // `map`: run by the Storybook tests (vitest.storybook.config.ts).
  tags: ["!autodocs", "map"],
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
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const node = (id: string) => canvasElement.querySelector(`[data-node="${id}"]`)!;
    const sheet = () => canvas.queryByRole("region", { name: "Valeurs propres et vecteurs propres" });

    await step("Without a level, no notion is veiled", async () => {
      await expect(canvasElement.querySelectorAll("[data-veiled]")).toHaveLength(0);
      await expect(canvasElement).toHaveTextContent("8 notions");
    });

    await step("On the Continent, pointing at a notion opens nothing", async () => {
      await userEvent.hover(node("eigenvalues"));
      await expect(sheet()).toBeNull();
      await userEvent.unhover(node("eigenvalues"));
    });

    await step("With a level, the notions of the other levels are veiled", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Niveau L1–L2" }));
      await expect(node("diagonalization")).toHaveAttribute("data-veiled");
      await expect(node("eigenvalues")).not.toHaveAttribute("data-veiled");
      await expect(canvasElement).toHaveTextContent("6 / 8 à ton niveau");
    });

    await step("Choosing a notion opens its sheet: its level, a link to its page in a new tab", async () => {
      await userEvent.click(node("eigenvalues"));
      const opened = await canvas.findByRole("region", { name: "Valeurs propres et vecteurs propres" });
      await expect(opened).toHaveTextContent("L1–L2");
      const link = within(opened).getByRole("link");
      await expect(link).toHaveAttribute("href", "/notions/eigenvalues");
      await expect(link).toHaveAttribute("target", "_blank");
    });

    await step("Escape lets go of the notion", async () => {
      canvas.getByRole("group", { name: "Carte des notions" }).focus();
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(sheet()).toBeNull());
    });
  },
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
