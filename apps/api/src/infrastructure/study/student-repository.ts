import { DOMAINS, type Domain, type Level } from "@terramath/domain/curriculum";
import { favouriteDomainsOf, type Student, type StudentRepository } from "@terramath/domain/study";
import { and, eq } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { student, studentDomainLevel } from "../../db/schema.ts";

const columns = { level: student.level, favouriteDomains: student.favouriteDomains };

/**
 * The students in Postgres, with Drizzle: table `student`, one row per profile, and
 * `student_domain_level`, one row per domain the student set a level for.
 */
export class DrizzleStudentRepository implements StudentRepository {
  constructor(private readonly db: Db) {}

  async enroll(userId: string): Promise<void> {
    await this.db.insert(student).values({ id: userId }).onConflictDoNothing();
  }

  async find(userId: string): Promise<Student> {
    const [row] = await this.db.select(columns).from(student).where(eq(student.id, userId));
    const levels = await this.db
      .select({ domain: studentDomainLevel.domain, level: studentDomainLevel.level })
      .from(studentDomainLevel)
      .where(eq(studentDomainLevel.studentId, userId));
    const domainLevels: Student["domainLevels"] = {};
    for (const { domain, level } of levels) domainLevels[domain] = level;
    return { ...(row ?? { level: null, favouriteDomains: [] }), domainLevels };
  }

  // Upserts: a profile older than the table, or whose enrolment failed, gets its row here.
  async declareLevel(userId: string, level: Level): Promise<Student> {
    await this.db
      .insert(student)
      .values({ id: userId, level })
      .onConflictDoUpdate({ target: student.id, set: { level, updatedAt: new Date() } });
    return this.find(userId);
  }

  // The levels set for the domains that leave are kept: they are found again if one comes back.
  async chooseFavouriteDomains(userId: string, domains: Domain[]): Promise<Student> {
    const favouriteDomains = favouriteDomainsOf(domains, DOMAINS);
    await this.db
      .insert(student)
      .values({ id: userId, favouriteDomains })
      .onConflictDoUpdate({ target: student.id, set: { favouriteDomains, updatedAt: new Date() } });
    return this.find(userId);
  }

  async setDomainLevel(userId: string, domain: Domain, level: Level | null): Promise<Student> {
    await this.enroll(userId);
    if (level === null) {
      await this.db.delete(studentDomainLevel).where(and(eq(studentDomainLevel.studentId, userId), eq(studentDomainLevel.domain, domain)));
    } else {
      await this.db
        .insert(studentDomainLevel)
        .values({ studentId: userId, domain, level })
        .onConflictDoUpdate({ target: [studentDomainLevel.studentId, studentDomainLevel.domain], set: { level, updatedAt: new Date() } });
    }
    return this.find(userId);
  }
}
