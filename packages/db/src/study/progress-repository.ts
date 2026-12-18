import type { ExerciseCounts, NotionMaterial, ProgressRepository } from "@terramath/domain/study";
import { count, eq } from "drizzle-orm";
import type { Db } from "../client.ts";
import { notion, question, questionNotion, sheet } from "../schema.ts";

/** The bank as the progress report reads it, in Postgres with Drizzle. */
export class DrizzleProgressRepository implements ProgressRepository {
  constructor(private readonly db: Db) {}

  async material(): Promise<NotionMaterial[]> {
    // A few hundred notions: three reads, put together here.
    const [notions, sheets, exercises] = await Promise.all([
      this.db
        .select({ id: notion.id, slug: notion.slug, title: notion.title, level: notion.level, domain: notion.domain })
        .from(notion),
      this.db.select({ notionId: sheet.notionId, kind: sheet.kind, status: sheet.status }).from(sheet),
      this.db
        .select({ notionId: questionNotion.notionId, status: question.status, count: count() })
        .from(questionNotion)
        .innerJoin(question, eq(question.id, questionNotion.questionId))
        .groupBy(questionNotion.notionId, question.status),
    ]);
    return notions.map(({ id, ...n }) => {
      // Every status present, at 0 when no question has it; a new status fails to typecheck here.
      const counts: ExerciseCounts = { verified: 0, pending: 0, refused: 0 };
      for (const e of exercises) if (e.notionId === id) counts[e.status] = e.count;
      const own: NotionMaterial["sheets"] = {};
      for (const s of sheets) if (s.notionId === id) own[s.kind] = s.status;
      return { ...n, sheets: own, exercises: counts };
    });
  }
}
