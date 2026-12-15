import type { Domain, Level } from "../../curriculum.ts";
import type { Student } from "../types.ts";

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
  /**
   * Sets the level the student studies a domain at, apart from their own; `null` lets the domain
   * follow their own level again. Enrolls them if needed.
   */
  setDomainLevel(userId: string, domain: Domain, level: Level | null): Promise<Student>;
}
