import {
  Notion,
  NotionGraph,
  type NotionNeighbourhood,
  type NotionRepository,
  type NotionSlug,
} from "@terramath/domain/study";
import { and, asc, eq, or } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { Db } from "../client.ts";
import { notion, notionLink, question, questionNotion, sheet } from "../schema.ts";
import { restoreNotion } from "./restore-notion.ts";

const columns = { slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title };

/** The notion graph in Postgres (tables `notion`, `notion_link`), with Drizzle. */
export class DrizzleNotionRepository implements NotionRepository {
  constructor(private readonly db: Db) {}

  async graph(): Promise<NotionGraph> {
    const rows = await this.db.select(columns).from(notion).orderBy(asc(notion.slug));
    const source = alias(notion, "source");
    const target = alias(notion, "target");
    const links = await this.db
      .select({ from: source.slug, to: target.slug, kind: notionLink.kind })
      .from(notionLink)
      .innerJoin(source, eq(source.id, notionLink.fromNotionId))
      .innerJoin(target, eq(target.id, notionLink.toNotionId))
      .orderBy(asc(source.slug), asc(target.slug));
    return NotionGraph.restore(rows.map((r) => restoreNotion(r)), links);
  }

  async neighbourhood(slug: NotionSlug): Promise<NotionNeighbourhood | null> {
    const [found] = await this.db.select({ id: notion.id, ...columns }).from(notion).where(eq(notion.slug, slug.value));
    if (!found) return null;
    const { id, ...self } = found;

    // One query brings the links both ways; the direction is read from `toNotionId`.
    const neighbour = alias(notion, "neighbour");
    const [links, exercises, sheets] = await Promise.all([
      this.db
        .select({
          slug: neighbour.slug,
          domain: neighbour.domain,
          level: neighbour.level,
          title: neighbour.title,
          kind: notionLink.kind,
          toNotionId: notionLink.toNotionId,
        })
        .from(notionLink)
        .innerJoin(
          neighbour,
          or(
            and(eq(notionLink.fromNotionId, id), eq(neighbour.id, notionLink.toNotionId)),
            and(eq(notionLink.toNotionId, id), eq(neighbour.id, notionLink.fromNotionId)),
          ),
        ),
      // Only what can be shown: a pending or refused question is not an exercise.
      this.db
        .select({ id: question.id, domain: question.domain, level: question.level, statement: question.statement })
        .from(questionNotion)
        .innerJoin(question, eq(question.id, questionNotion.questionId))
        .where(and(eq(questionNotion.notionId, id), eq(question.status, "verified")))
        .orderBy(asc(question.level), asc(question.createdAt), asc(question.id)),
      // Only what can be shown, course before method (the order of the enum).
      this.db
        .select({ id: sheet.id, kind: sheet.kind })
        .from(sheet)
        .where(and(eq(sheet.notionId, id), eq(sheet.status, "verified")))
        .orderBy(asc(sheet.kind)),
    ]);

    const incoming = (l: (typeof links)[number]) => l.toNotionId === id;
    const pick = (keep: (l: (typeof links)[number]) => boolean): Notion[] =>
      links.filter(keep).map((l) => restoreNotion(l)).sort(Notion.byTitle);
    return {
      notion: restoreNotion(self),
      prerequisites: pick((l) => l.kind === "prerequisite" && incoming(l)),
      leadsTo: pick((l) => l.kind === "prerequisite" && !incoming(l)),
      related: pick((l) => l.kind === "related"),
      exercises,
      sheets,
    };
  }
}

