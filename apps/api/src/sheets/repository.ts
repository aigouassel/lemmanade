import { SheetBody, type SheetDetail, type SheetLibrary } from "@lemmanade/shared";
import { and, asc, eq, isNull, or } from "drizzle-orm";
import type { Db } from "../db/client.ts";
import { notion, sheet } from "../db/schema.ts";

/**
 * A sheet with its notion, or `null` when there is none this reader may see: a sheet of the
 * bank, or a private sheet of `viewerId`. Someone else's private sheet answers like a missing
 * one, so guessing an id tells nothing.
 */
export async function getSheet(db: Db, id: string, viewerId: string | null): Promise<SheetDetail | null> {
  const visible = viewerId === null ? isNull(sheet.ownerId) : or(isNull(sheet.ownerId), eq(sheet.ownerId, viewerId));
  const [row] = await db
    .select({
      id: sheet.id,
      kind: sheet.kind,
      content: sheet.content,
      notion: { slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title },
    })
    .from(sheet)
    .innerJoin(notion, eq(notion.id, sheet.notionId))
    .where(and(eq(sheet.id, id), visible));
  if (!row) return null;
  // The database only knows JSON: the shared schema ties the content to its kind.
  const body = SheetBody.parse({ kind: row.kind, content: row.content });
  return { id: row.id, notion: row.notion, ...body };
}

/** Every sheet of the bank with its notion, by notion title (French collation) then kind. */
export async function listBankSheets(db: Db): Promise<SheetLibrary> {
  const rows = await db
    .select({
      id: sheet.id,
      kind: sheet.kind,
      notion: { slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title },
    })
    .from(sheet)
    .innerJoin(notion, eq(notion.id, sheet.notionId))
    .where(isNull(sheet.ownerId))
    .orderBy(asc(sheet.kind));
  // Sorted in JS for the French collation; the sort is stable, so course stays before method.
  const sheets = rows.sort((a, b) => a.notion.title.localeCompare(b.notion.title, "fr"));
  return { sheets };
}
