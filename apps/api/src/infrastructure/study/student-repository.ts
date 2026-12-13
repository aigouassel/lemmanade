import type { Level } from "@lemmanade/domain/curriculum";
import type { Student, StudentRepository } from "@lemmanade/domain/study";
import { eq } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { student } from "../../db/schema.ts";

/** The students in Postgres (table `student`, one row per profile), with Drizzle. */
export class DrizzleStudentRepository implements StudentRepository {
  constructor(private readonly db: Db) {}

  async enroll(userId: string): Promise<void> {
    await this.db.insert(student).values({ id: userId }).onConflictDoNothing();
  }

  async find(userId: string): Promise<Student> {
    const [row] = await this.db.select({ level: student.level }).from(student).where(eq(student.id, userId));
    return { level: row?.level ?? null };
  }

  async declareLevel(userId: string, level: Level | null): Promise<Student> {
    // An upsert: a profile older than the table, or whose enrolment failed, gets its row here.
    await this.db
      .insert(student)
      .values({ id: userId, level })
      .onConflictDoUpdate({ target: student.id, set: { level, updatedAt: new Date() } });
    return { level };
  }
}
