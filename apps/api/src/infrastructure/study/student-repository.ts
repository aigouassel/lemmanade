import { DOMAINS, type Domain, type Level } from "@terramath/domain/curriculum";
import { favouriteDomainsOf, type Student, type StudentRepository } from "@terramath/domain/study";
import { eq } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { student } from "../../db/schema.ts";

const columns = { level: student.level, favouriteDomains: student.favouriteDomains };

/** The students in Postgres (table `student`, one row per profile), with Drizzle. */
export class DrizzleStudentRepository implements StudentRepository {
  constructor(private readonly db: Db) {}

  async enroll(userId: string): Promise<void> {
    await this.db.insert(student).values({ id: userId }).onConflictDoNothing();
  }

  async find(userId: string): Promise<Student> {
    const [row] = await this.db.select(columns).from(student).where(eq(student.id, userId));
    return row ?? { level: null, favouriteDomains: [] };
  }

  // Both are upserts: a profile older than the table, or whose enrolment failed, gets its row here.
  async declareLevel(userId: string, level: Level): Promise<Student> {
    const [row] = await this.db
      .insert(student)
      .values({ id: userId, level })
      .onConflictDoUpdate({ target: student.id, set: { level, updatedAt: new Date() } })
      .returning(columns);
    return row!;
  }

  async chooseFavouriteDomains(userId: string, domains: Domain[]): Promise<Student> {
    const favouriteDomains = favouriteDomainsOf(domains, DOMAINS);
    const [row] = await this.db
      .insert(student)
      .values({ id: userId, favouriteDomains })
      .onConflictDoUpdate({ target: student.id, set: { favouriteDomains, updatedAt: new Date() } })
      .returning(columns);
    return row!;
  }
}
