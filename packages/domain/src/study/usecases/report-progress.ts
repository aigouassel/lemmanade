import { LEVELS } from "../../curriculum.ts";
import type { ProgressRepository } from "../repositories/progress-repository.ts";
import {
  SHEET_KINDS,
  type DomainProgress,
  type ExerciseCounts,
  type ExerciseTally,   type LevelProgress,
  type NotionMaterial,
  type ProgressReport,
} from "../types.ts";
import { SHEET_WORKSHOP_ORDER, sheetWorkshopDomain } from "./write-sheet-brief.ts";

/**
 * Where the bank stands, by level, then by domain within each level: the courses never written,
 * refused and awaiting their check, and the exercises by status. A domain comes once per level it covers.
 */
export async function reportProgress(progress: ProgressRepository): Promise<ProgressReport> {
  const [notions, exercises] = await Promise.all([progress.material(), progress.exercises()]);
  const lacking = notions.filter((n) => SHEET_KINDS.some((k) => !isTaken(n.sheets[k])));
  const levels = LEVELS.flatMap((level): LevelProgress[] => {
    const domains = SHEET_WORKSHOP_ORDER.flatMap((domain): DomainProgress[] => {
      const own = notions.filter((n) => n.level === level && n.domain === domain);
      if (own.length === 0) return [];
      return [
        {
          domain,
          notions: own.length,
          courses: {
            missing: own.filter((n) => n.sheets.course === undefined).length,
            refused: own.filter((n) => n.sheets.course === "refused").length,
            unverified: own.filter((n) => n.sheets.course === "pending").length,
          },
          exercises: exercisesOf(exercises.filter((e) => e.level === level && e.domain === domain)),
        },
      ];
    });
    return domains.length === 0 ? [] : [{ level, domains }];
  });
  return { current: sheetWorkshopDomain((d) => lacking.some((n) => n.domain === d)), levels };
}

/** The counts of one level and domain, 0 for a status with no exercise. */
function exercisesOf(tallies: ExerciseTally[]): ExerciseCounts {
  const counts: ExerciseCounts = { pending: 0, verified: 0, refused: 0 };
  for (const t of tallies) counts[t.status] += t.count;
  return counts;
}

/** A sheet the writer has no more to write: verified, or awaiting its check. */
const isTaken = (status: NotionMaterial["sheets"][keyof NotionMaterial["sheets"]]) =>
  status === "verified" || status === "pending";
