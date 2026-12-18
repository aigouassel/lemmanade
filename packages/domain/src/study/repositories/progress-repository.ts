import type { ExerciseTally, NotionMaterial } from "../types.ts";

/** The bank as the progress report reads it. */
export interface ProgressRepository {
  /** Every notion of the graph, in any order, with the status of each sheet it has. */
  material(): Promise<NotionMaterial[]>;
  /** The exercises, counted by their level, domain and status; a triple with none is absent. */
  exercises(): Promise<ExerciseTally[]>;
}
