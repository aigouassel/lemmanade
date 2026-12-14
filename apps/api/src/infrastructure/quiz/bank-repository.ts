import type { BankRepository, Solution } from "@terramath/domain/quiz";
import { asc, eq } from "drizzle-orm";
import type { Db } from "../../db/client.ts";
import { question, reference } from "../../db/schema.ts";

/** The shared bank, read-only, in Postgres with Drizzle. */
export class DrizzleBankRepository implements BankRepository {
  constructor(private readonly db: Db) {}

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
