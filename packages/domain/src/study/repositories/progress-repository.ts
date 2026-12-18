import type { ExerciseTally, NotionMaterial } from "../types.ts";

/** The bank as the progress report reads it. */
export interface ProgressRepository {
  /** Every notion of the graph, in any order, with the status of each sheet it has. */
  material(): Promise<NotionMaterial[]>;
  /** The verified exercises, counted by their level and domain; a pair with none is absent. */
  verifiedExercises(): Promise<ExerciseTally[]>;
}
