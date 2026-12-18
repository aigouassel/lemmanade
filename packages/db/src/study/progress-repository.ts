import type { ExerciseTally, NotionMaterial, ProgressRepository } from "@terramath/domain/study";
import { count } from "drizzle-orm";
import type { Db } from "../client.ts";
import { notion, question, sheet } from "../schema.ts";

/** The bank as the progress report reads it, in Postgres with Drizzle. */
export class DrizzleProgressRepository implements ProgressRepository {
  constructor(private readonly db: Db) {}

  async material(): Promise<NotionMaterial[]> {
    // A few hundred notions: two reads, put together here.
    const [notions, sheets] = await Promise.all([
      this.db
        .select({ id: notion.id, slug: notion.slug, title: notion.title, level: notion.level, domain: notion.domain })
        .from(notion),
      this.db.select({ notionId: sheet.notionId, kind: sheet.kind, status: sheet.status }).from(sheet),
    ]);
    return notions.map(({ id, ...n }) => {
      const own: NotionMaterial["sheets"] = {};
      for (const s of sheets) if (s.notionId === id) own[s.kind] = s.status;
      return { ...n, sheets: own };
    });
  }

  exercises(): Promise<ExerciseTally[]> {
    return this.db
      .select({ level: question.level, domain: question.domain, status: question.status, count: count() })
      .from(question)
      .groupBy(question.level, question.domain, question.status);
  }
}
