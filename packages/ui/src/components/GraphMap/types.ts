import type { TagTone } from "../Tag/Tag.tsx";
import type { NodeState } from "./progress.ts";

export type { NodeState } from "./progress.ts";

export type GraphMapGroup = {
  id: string;
  label: string;
  /** Kept for later: the map draws every group alike. */
  tone: TagTone;
  /** Under the name in the overview: the group's progress ("18 / 33 explorées", "terra incognita"). */
  caption?: string;
};

export type GraphMapNode = {
  id: string;
  group: string;
  label: string;
  /** Where the reader stands: `explored` by default, so a map without progress shows everything. */
  state?: NodeState;
};

/** `directed`: a head halfway, towards `to` (a dependency). */
export type GraphMapEdge = { from: string; to: string; directed: boolean };
