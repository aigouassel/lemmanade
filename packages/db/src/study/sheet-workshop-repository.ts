import {
  SHEET_KINDS,
  type NotionLackingSheets,
  type PendingSheet,
  type RefusedSheet,
  type SheetKind,
  type SheetStatusCounts,
  type SheetVerdict,
  type SheetWorkshopRepository,
  type SubmittedSheet,
  type WorkshopNotion,
} from "@terramath/domain/study";
import { SheetBody } from "@terramath/sdk";
import { and, asc, count, desc, eq, inArray, ne, sql } from "drizzle-orm";
import type { Db } from "../client.ts";
import { notion, notionLink, sheet } from "../schema.ts";

const notionColumns = { id: notion.id, slug: notion.slug, title: notion.title, level: notion.level, domain: notion.domain };

type NotionRow = WorkshopNotion & { id: string };
const plain = ({ id: _, ...n }: NotionRow): WorkshopNotion => n;

/** The sheets of the bank as the sheet workshop uses them, in Postgres with Drizzle. */
export class DrizzleSheetWorkshopRepository implements SheetWorkshopRepository {
  constructor(private readonly db: Db) {}

  async lackingSheets(): Promise<NotionLackingSheets[]> {
    // The whole graph is a few hundred notions: read it once, judge here.
    const [notions, sheets, prerequisitesOf] = await Promise.all([
      this.db.select(notionColumns).from(notion).orderBy(asc(notion.slug)),
      this.db
        .select({ notionId: sheet.notionId, kind: sheet.kind, status: sheet.status, reason: sheet.refusalReason })
        .from(sheet),
      this.prerequisitesOf(),
    ]);
    return notions.flatMap((n): NotionLackingSheets[] => {
      const own = sheets.filter((s) => s.notionId === n.id);
      const missing = SHEET_KINDS.filter((kind) => !own.some((s) => s.kind === kind && s.status !== "refused"));
      if (missing.length === 0) return [];
      const refusals = own.flatMap((s) => (s.status === "refused" && s.reason ? [{ kind: s.kind, reason: s.reason }] : []));
      return [{ ...plain(n), missing, prerequisites: prerequisitesOf.get(n.id) ?? [], refusals }];
    });
  }

  async takenKinds(slugs: string[]): Promise<Map<string, SheetKind[]>> {
    if (slugs.length === 0) return new Map();
    const rows = await this.db
      .select({ slug: notion.slug, kind: sheet.kind })
      .from(notion)
      .leftJoin(sheet, and(eq(sheet.notionId, notion.id), ne(sheet.status, "refused")))
      .where(inArray(notion.slug, slugs));
    const taken = new Map<string, SheetKind[]>();
    for (const r of rows) taken.set(r.slug, [...(taken.get(r.slug) ?? []), ...(r.kind ? [r.kind] : [])]);
    return taken;
  }

  countPending(): Promise<number> {
    return this.db.$count(sheet, eq(sheet.status, "pending"));
  }

  async addPending(sheets: SubmittedSheet[]): Promise<string[]> {
    if (sheets.length === 0) return [];
    return this.db.transaction(async (tx) => {
      const slugs = [...new Set(sheets.map((s) => s.notion))];
      const notions = await tx.select({ id: notion.id, slug: notion.slug }).from(notion).where(inArray(notion.slug, slugs));
      const idOf = new Map(notions.map((n) => [n.slug, n.id]));
      const ids: string[] = [];
      // One at a time, to keep the order of the ids; a batch is two sheets at most.
      for (const s of sheets) {
        const notionId = idOf.get(s.notion);
        // The use case refuses unknown slugs first: reaching this is a bug, and rolls back.
        if (!notionId) throw new Error(`Unknown notion: ${s.notion}`);
        const [row] = await tx
          .insert(sheet)
          .values({ notionId, kind: s.kind, content: s.content, status: "pending" })
          // Only a refused sheet gives way: a verified or pending one is never overwritten.
          .onConflictDoUpdate({
            target: [sheet.notionId, sheet.kind],
            set: { content: s.content, status: "pending", refusalReason: null, updatedAt: sql`now()` },
            setWhere: eq(sheet.status, "refused"),
          })
          .returning({ id: sheet.id });
        // The use case refuses a taken kind first; a concurrent submission can still win the race.
        if (!row) throw new Error(`Sheet already written: ${s.notion} (${s.kind})`);
        ids.push(row.id);
      }
      return ids;
    });
  }

  async pending(): Promise<PendingSheet[]> {
    const [rows, prerequisitesOf] = await Promise.all([
      this.db
        .select({ id: sheet.id, kind: sheet.kind, content: sheet.content, notion: notionColumns })
        .from(sheet)
        .innerJoin(notion, eq(notion.id, sheet.notionId))
        .where(eq(sheet.status, "pending"))
        // A rewritten sheet waits from its rewriting.
        .orderBy(asc(sheet.updatedAt), asc(sheet.id)),
      this.prerequisitesOf(),
    ]);
    return rows.map((r) => ({
      id: r.id,
      notion: plain(r.notion),
      prerequisites: prerequisitesOf.get(r.notion.id) ?? [],
      // The database only knows JSON: the shared schema ties the content to its kind.
      ...SheetBody.parse({ kind: r.kind, content: r.content }),
    }));
  }

  async settle(sheetId: string, verdict: SheetVerdict): Promise<boolean> {
    // One statement: two verdicts on the same sheet cannot both find it pending.
    const settled = await this.db
      .update(sheet)
      .set(
        verdict.agrees
          ? { status: "verified", updatedAt: sql`now()` }
          : { status: "refused", refusalReason: verdict.reason, updatedAt: sql`now()` },
      )
      .where(and(eq(sheet.id, sheetId), eq(sheet.status, "pending")))
      .returning({ id: sheet.id });
    return settled.length === 1;
  }

  async countByStatus(): Promise<SheetStatusCounts> {
    const rows = await this.db.select({ status: sheet.status, count: count() }).from(sheet).groupBy(sheet.status);
    // Every status present, at 0 when no sheet has it; a new status fails to typecheck here.
    const counts: SheetStatusCounts = { pending: 0, verified: 0, refused: 0 };
    for (const row of rows) counts[row.status] = row.count;
    return counts;
  }

  async refused(limit: number): Promise<RefusedSheet[]> {
    const rows = await this.db
      .select({ id: sheet.id, kind: sheet.kind, notion: notionColumns, reason: sheet.refusalReason, refusedAt: sheet.updatedAt })
      .from(sheet)
      .innerJoin(notion, eq(notion.id, sheet.notionId))
      .where(eq(sheet.status, "refused"))
      // A verdict stamps updated_at: it is the moment of the refusal.
      .orderBy(desc(sheet.updatedAt), desc(sheet.id))
      .limit(limit);
    return rows.flatMap(({ reason, notion: n, ...r }) =>
      // sheet_refusal_reason_check: a refused sheet always has its reason.
      reason === null ? [] : [{ ...r, notion: plain(n), reason }],
    );
  }

  /** Notion id → the notions it needs first (its incoming `prerequisite` links), by slug. */
  private async prerequisitesOf(): Promise<Map<string, WorkshopNotion[]>> {
    const links = await this.db
      .select({ to: notionLink.toNotionId, from: notionColumns })
      .from(notionLink)
      .innerJoin(notion, eq(notion.id, notionLink.fromNotionId))
      .where(eq(notionLink.kind, "prerequisite"))
      .orderBy(asc(notion.slug));
    const of = new Map<string, WorkshopNotion[]>();
    for (const l of links) of.set(l.to, [...(of.get(l.to) ?? []), plain(l.from)]);
    return of;
  }
}
