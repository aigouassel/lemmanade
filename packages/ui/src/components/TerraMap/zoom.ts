/*
 * The map's three levels of view, by how close the reader is. Names in the code stay agnostic;
 * the product calls them Continent, Région and Lieu (Storybook: Carte/Guide).
 *   groups  Continent: each group's name and progress, the fog (the view the map opens on)
 *   nodes   Région: each node with its label, and the edges
 *   sheet   Lieu: close enough to open a node's sheet beside it
 */
export type MapLevel = "groups" | "nodes" | "sheet";

/**
 * Where "the fog lifts" (Terra incognita, effect 1): between these two zoom factors the holes
 * around explored nodes widen and the groups' names fade, in step with the zoom, not with time.
 * At 0.75 two neighbours are ~105 px apart, a label's width.
 */
export const REVEAL = { from: 0.75, to: 0.95 } as const;
/** The zoom from which the map is at the Lieu level, and where the camera settles to open a sheet. */
export const SHEET_ZOOM = 1.6;

export function levelAt(zoom: number): MapLevel {
  if (zoom >= SHEET_ZOOM) return "sheet";
  if (zoom >= REVEAL.from) return "nodes";
  return "groups";
}

/**
 * How far the fog has lifted, from 0 (Continent) to 1 (Région). With reduced motion nothing moves
 * on its own: the final state shows as soon as the threshold is crossed.
 */
export function revealAt(zoom: number, reducedMotion: boolean): number {
  if (reducedMotion) return zoom >= REVEAL.to ? 1 : 0;
  const t = (zoom - REVEAL.from) / (REVEAL.to - REVEAL.from);
  return Math.min(1, Math.max(0, t));
}
