import type { Level } from "../curriculum.ts";

/**
 * A user as someone who studies. For now, the one thing they tell of themselves: the level they
 * identify with, or `null` when they declared none (the app is then not tailored to a level).
 * A declaration, not a measure: it says nothing of what they answered in quizzes.
 */
export type Student = { level: Level | null };

/** The students: one per user, enrolled with their profile on their first authenticated request. */
export interface StudentRepository {
  /** Creates the student if missing (idempotent), without a level. */
  enroll(userId: string): Promise<void>;
  /** The user's student. One who was never enrolled reads as a student without a level. */
  find(userId: string): Promise<Student>;
  /** Sets the level the student identifies with (it can change, not be withdrawn); enrolls them if needed. */
  declareLevel(userId: string, level: Level): Promise<Student>;
}
