/*
 * Semantic zoom: what the map shows depends on how close the reader is.
 *   groups  the overview: each group's name and progress, the fog (the view the map opens on)
 *   nodes   each node with its label, and the edges
 *   detail  close enough to open a node's sheet beside it
 */
export type MapDetail = "groups" | "nodes" | "detail";

/**
 * Where "the fog lifts" (Terra incognita, effect 1): between these two zoom factors the holes
 * around explored nodes widen and the groups' names fade, in step with the zoom, not with time.
 * At 0.75 two neighbours are ~105 px apart, a label's width.
 */
export const REVEAL = { from: 0.75, to: 0.95 } as const;
/** The zoom the camera settles at to open a node's sheet. */
export const DETAIL_ZOOM = 1.6;

export function detailAt(zoom: number): MapDetail {
  if (zoom >= DETAIL_ZOOM) return "detail";
  if (zoom >= REVEAL.from) return "nodes";
  return "groups";
}

/**
 * How far the fog has lifted, from 0 (overview) to 1 (nodes). With reduced motion nothing moves
 * on its own: the final state shows as soon as the threshold is crossed.
 */
export function revealAt(zoom: number, reducedMotion: boolean): number {
  if (reducedMotion) return zoom >= REVEAL.to ? 1 : 0;
  const t = (zoom - REVEAL.from) / (REVEAL.to - REVEAL.from);
  return Math.min(1, Math.max(0, t));
}
