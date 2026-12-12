import type { BankCandidate, BankRepository, DiscoveryQuestion, Solution } from "@lemmanade/domain/quiz";
import { asc, eq, inArray, sql } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { question, reference } from "../../db/schema.ts";

/** The shared bank, read-only, in Postgres with Drizzle. */
export class DrizzleBankRepository implements BankRepository {
  constructor(private readonly db: Db) {}

  candidates(): Promise<BankCandidate[]> {
    return this.db
      .selectDistinctOn([question.level, question.domain], { id: question.id, level: question.level, domain: question.domain })
      .from(question)
      .orderBy(question.level, question.domain, sql`random()`);
  }

  statements(ids: string[]): Promise<Omit<DiscoveryQuestion, "position">[]> {
    return this.db
      .select({ id: question.id, domain: question.domain, level: question.level, statement: question.statement })
      .from(question)
      .where(inArray(question.id, ids));
  }

  async solution(questionId: string): Promise<Solution | null> {
    const [found] = await this.db
      .select({ solution: question.solution, explanation: question.explanation })
      .from(question)
      .where(eq(question.id, questionId));
    if (!found) return null;
    const references = await this.db
      .select({ title: reference.title, url: reference.url, source: reference.source, scope: reference.scope, note: reference.note })
      .from(reference)
      .where(eq(reference.questionId, questionId))
      .orderBy(asc(reference.scope), asc(reference.title));
    return { ...found, references: references.map(({ note, ...r }) => ({ ...r, ...(note && { note }) })) };
  }
}
