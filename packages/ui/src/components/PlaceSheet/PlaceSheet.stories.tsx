import preview from "../../../.storybook/preview.tsx";
import { one, placeOf } from "../TerraMap/TerraMap.fixtures.ts";
import { TerraMap } from "../TerraMap/TerraMap.tsx";
import { PlaceSheet } from "./PlaceSheet.tsx";

/*
 * The Lieu level: a place's sheet on its own (PlaceSheet), then the same sheet in the map, a
 * notion chosen on a single domain, the map frozen.
 */
const meta = preview.meta({
  title: "Carte/Lieu",
  component: PlaceSheet,
});

/** A notion of the single-domain sample (Algèbre linéaire), as its sheet would show it. */
function sheetOf(id: string) {
  const place = placeOf(id)!;
  return { title: one.nodes.find((n) => n.id === id)!.label, level: place.level, href: place.href };
}

/** The sheet: the notion's name, its level, a link to its page in a new tab. No close button. */
export const Default = meta.story({
  name: "Fiche",
  args: sheetOf("characteristic-polynomial"),
});

/** Reduced motion: the sheet fades in, without unfolding. Replay with the story's reload button. */
export const ReducedMotion = meta.story({
  name: "Fiche · moins d'animations",
  args: { ...sheetOf("characteristic-polynomial"), reducedMotion: true },
});

/**
 * The Lieu in the map: point at a notion, its sheet unfolds beside it from its dot, and stays
 * while the pointer moves onto it (to follow its link). The map is frozen; no notion is chosen.
 */
export const InMap = meta.story({
  name: "Dans la carte",
  parameters: { layout: "fullscreen", controls: { disable: true } },
  render: () => (
    <div style={{ height: "100vh" }}>
      <TerraMap {...one} initialLevel="nodes" frozen placeOf={placeOf} aria-label="Carte des notions, un domaine" />
    </div>
  ),
});
