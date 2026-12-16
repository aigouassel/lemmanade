import { Question, type BankEntry, type BankRepository, type ExerciseSummary, type QuestionStatus } from "@terramath/domain/quiz";
import { asc, eq } from "drizzle-orm";
import type { Db } from "../client.ts";
import { notion, question, questionNotion, reference } from "../schema.ts";

/** The shared bank, read-only, in Postgres with Drizzle. */
export class DrizzleBankRepository implements BankRepository {
  constructor(private readonly db: Db) {}

  async find(questionId: string): Promise<BankEntry | null> {
    const [found] = await this.db.select().from(question).where(eq(question.id, questionId));
    if (!found) return null;
    const [references, notions] = await Promise.all([
      this.db
        .select({ title: reference.title, url: reference.url, source: reference.source, scope: reference.scope, note: reference.note })
        .from(reference)
        .where(eq(reference.questionId, questionId))
        .orderBy(asc(reference.scope), asc(reference.title)),
      this.db
        .select({ slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title })
        .from(questionNotion)
        .innerJoin(notion, eq(notion.id, questionNotion.notionId))
        .where(eq(questionNotion.questionId, questionId))
        .orderBy(asc(notion.title)),
    ]);
    const { id, domain, level, statement, solution, explanation, status } = found;
    return {
      question: Question.restore({
        id,
        domain,
        level,
        statement,
        solution,
        explanation,
        references: references.map(({ note, ...r }) => ({ ...r, ...(note && { note }) })),
      }),
      status,
      notions,
    };
  }

  list(status: QuestionStatus): Promise<ExerciseSummary[]> {
    return this.db
      .select({ id: question.id, domain: question.domain, level: question.level, statement: question.statement })
      .from(question)
      .where(eq(question.status, status))
      .orderBy(asc(question.level), asc(question.domain), asc(question.createdAt), asc(question.id));
  }
}
