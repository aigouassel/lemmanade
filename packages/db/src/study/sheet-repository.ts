import { Sheet, type SheetId, type SheetRepository, type SheetSummary } from "@terramath/domain/study";
import { SheetBody } from "@terramath/sdk";
import { and, eq } from "drizzle-orm";
import type { Db } from "../client.ts";
import { notion, sheet } from "../schema.ts";
import { restoreNotion } from "./restore-notion.ts";

const notionColumns = { slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title };

/** Sheets in Postgres (table `sheet`, content in `jsonb`), with Drizzle. Only verified sheets are read. */
export class DrizzleSheetRepository implements SheetRepository {
  constructor(private readonly db: Db) {}

  async findById(id: SheetId): Promise<Sheet | null> {
    const [row] = await this.db
      .select({ id: sheet.id, kind: sheet.kind, content: sheet.content, notion: notionColumns })
      .from(sheet)
      .innerJoin(notion, eq(notion.id, sheet.notionId))
      .where(and(eq(sheet.id, id), eq(sheet.status, "verified")));
    if (!row) return null;
    // The database only knows JSON: the shared schema ties the content to its kind.
    const body = SheetBody.parse({ kind: row.kind, content: row.content });
    return Sheet.restore({ id: row.id, notion: restoreNotion(row.notion), body });
  }

  async listBank(): Promise<SheetSummary[]> {
    const rows = await this.db
      .select({ id: sheet.id, kind: sheet.kind, notion: notionColumns })
      .from(sheet)
      .innerJoin(notion, eq(notion.id, sheet.notionId))
      .where(eq(sheet.status, "verified"));
    return rows.map((r) => ({ ...r, notion: restoreNotion(r.notion) }));
  }
}
