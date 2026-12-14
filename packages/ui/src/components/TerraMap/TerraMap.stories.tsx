import { expect, waitFor, within } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { PageTitle } from "../Page/Page.tsx";
import { FilteredMap } from "./TerraMap.demo.tsx";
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
 * The whole map with its filters, as the app shows it. Without a filter everything is sharp;
 * choosing levels or domains sets the rest aside, veiled under the fog or hidden. Move, zoom
 * (wheel, pinch, + / − / 0 or the buttons) from Continent to Région, point at a notion to open its
 * sheet, choose it to reach its Lieu, and from its sheet focus the map on its paths. Each level of
 * view alone, frozen, is shown in the guide.
 */
export const Playground = meta.story({
  name: "TerraMap",
  play: async ({ canvas, canvasElement, userEvent, step }) => {
    const node = (id: string) => canvasElement.querySelector(`[data-node="${id}"]`);
    const sheet = () => canvas.queryByRole("region", { name: "Valeurs propres et vecteurs propres" });

    await step("Without a filter, no notion is veiled", async () => {
      await expect(canvasElement.querySelectorAll("[data-veiled]")).toHaveLength(0);
      await expect(canvasElement).toHaveTextContent("8 notions");
    });

    await step("On the Continent, pointing at a notion opens nothing", async () => {
      await userEvent.hover(node("eigenvalues")!);
      await expect(sheet()).toBeNull();
      await userEvent.unhover(node("eigenvalues")!);
    });

    await step("Choosing a level veils the notions of the others", async () => {
      await userEvent.click(canvas.getByRole("checkbox", { name: "L1–L2" }));
      await expect(node("diagonalization")).toHaveAttribute("data-veiled");
      await expect(node("eigenvalues")).not.toHaveAttribute("data-veiled");
      await expect(canvasElement).toHaveTextContent("6 / 8 retenues");
    });

    await step("Hidden instead of veiled, they leave the map", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Masqué" }));
      await expect(node("diagonalization")).toBeNull();
      await expect(node("eigenvalues")).not.toBeNull();
      // Probabilités has no notion left at this level: its cell is gone, the others have come closer.
      await expect(canvasElement).not.toHaveTextContent("PROBABILITÉS");
      await expect(canvasElement).toHaveTextContent("ALGÈBRE LINÉAIRE");
      await userEvent.click(canvas.getByRole("button", { name: "Voilé" }));
      await expect(node("diagonalization")).toHaveAttribute("data-veiled");
      // Veiled, every cell keeps its place.
      await expect(canvasElement).toHaveTextContent("PROBABILITÉS");
    });

    await step("Choosing a notion opens its sheet: its level, a link to its page in a new tab", async () => {
      await userEvent.click(node("eigenvalues")!);
      const opened = await canvas.findByRole("region", { name: "Valeurs propres et vecteurs propres" });
      await expect(opened).toHaveTextContent("L1–L2");
      const link = within(opened).getByRole("link");
      await expect(link).toHaveAttribute("href", "/notions/eigenvalues");
      await expect(link).toHaveAttribute("target", "_blank");
    });

    await step("From its sheet, the map focuses on the notion: its neighbours first", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Voir ses chemins" }));
      await expect(node("eigenvalues")).toHaveAttribute("data-focused");
      await expect(node("linear-maps")).not.toHaveAttribute("data-veiled");
      await expect(node("characteristic-polynomial")).not.toHaveAttribute("data-veiled");
      // Not a neighbour, and another domain: off the map, and the map closes in on Algèbre linéaire.
      await expect(node("dimension")).toBeNull();
      await expect(node("sequences")).toBeNull();
      await expect(canvasElement).not.toHaveTextContent("ANALYSE RÉELLE");
      // The count under the domain follows the focus.
      await expect(canvasElement).toHaveTextContent("3 / 8 retenues");
    });

    await step("Escape lets go of the notion; the focus stays", async () => {
      canvas.getByRole("group", { name: "Carte des notions" }).focus();
      await userEvent.keyboard("{Escape}");
      await waitFor(() => expect(sheet()).toBeNull());
      await expect(node("eigenvalues")).toHaveAttribute("data-focused");
    });

    await step("The panel has turned to the focus: the filters are out of reach, and suspended", async () => {
      await expect(canvas.queryByRole("checkbox", { name: "L1–L2" })).toBeNull();
      // The whole chain: Diagonalisation is on it, sharp though the level filter set it aside.
      await userEvent.click(canvas.getByRole("button", { name: "Chaîne" }));
      await expect(node("diagonalization")).not.toHaveAttribute("data-veiled");
      await expect(node("dimension")).not.toHaveAttribute("data-veiled");
    });

    await step("Leaving the focus brings the filters back, as they were", async () => {
      await userEvent.click(canvas.getByRole("button", { name: "Quitter le focus" }));
      await expect(node("eigenvalues")).not.toHaveAttribute("data-focused");
      await expect(canvas.getByRole("checkbox", { name: "L1–L2" })).toBeChecked();
      await expect(node("diagonalization")).toHaveAttribute("data-veiled");
      await expect(node("sequences")).not.toHaveAttribute("data-veiled");
    });
  },
  render: () => (
    <div className={styles.page}>
      <header className={styles.header}>
        <PageTitle>La carte</PageTitle>
      </header>
      <div className={styles.map}>
        <FilteredMap />
      </div>
    </div>
  ),
});
