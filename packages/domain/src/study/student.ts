import type { Domain, Level } from "../curriculum.ts";

/**
 * A user as someone who studies, by what they tell of themselves: the level they identify with
 * (`null` when they declared none: the app is then not tailored to a level), and the domains
 * they prefer (none by default: no domain is then put forward). Declarations, not measures: they
 * say nothing of what they answered in quizzes.
 */
export type Student = { level: Level | null; favouriteDomains: Domain[] };

/** A choice of favourite domains as it is kept: each domain once, in the curriculum's order. */
export function favouriteDomainsOf(chosen: ReadonlyArray<Domain>, all: ReadonlyArray<Domain>): Domain[] {
  return all.filter((domain) => chosen.includes(domain));
}

/** The students: one per user, enrolled with their profile on their first authenticated request. */
export interface StudentRepository {
  /** Creates the student if missing (idempotent), without a level. */
  enroll(userId: string): Promise<void>;
  /** The user's student. One who was never enrolled reads as a student without a level. */
  find(userId: string): Promise<Student>;
  /** Sets the level the student identifies with (it can change, not be withdrawn); enrolls them if needed. */
  declareLevel(userId: string, level: Level): Promise<Student>;
  /** Replaces the student's favourite domains (an empty choice withdraws them all); enrolls them if needed. */
  chooseFavouriteDomains(userId: string, domains: Domain[]): Promise<Student>;
}
