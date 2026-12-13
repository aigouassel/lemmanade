import type { TagTone } from "../Tag/Tag.tsx";
export type TerraMapGroup = {
  id: string;
  label: string;
  /** Kept for later: the map draws every group alike. */
  tone: TagTone;
  /**
   * Under the name in the overview: what the app has to say of the group. A text, or a function
   * of the group's count that the map calls again whenever what it keeps changes (a filter, a
   * focus): `kept` nodes, those not set aside, out of `total` ("5 / 8 à ton niveau").
   */
  caption?: string | ((count: { kept: number; total: number }) => string);
};

export type TerraMapNode = {
  id: string;
  group: string;
  label: string;
  /**
   * Set back under the fog: ringed with a "?", its label in italics. The app decides what it means
   * (a notion outside the level the reader identifies with). Off by default: a map that knows
   * nothing of its reader shows every node sharp.
   */
  veiled?: boolean;
};

/** `directed`: a head halfway, towards `to` (a dependency). */
export type TerraMapEdge = { from: string; to: string; directed: boolean };
