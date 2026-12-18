import type { NotionMaterial } from "../types.ts";

/** The bank as the progress report reads it. */
export interface ProgressRepository {
  /** Every notion of the graph, in any order, with its sheets and its exercises by status. */
  material(): Promise<NotionMaterial[]>;
}
