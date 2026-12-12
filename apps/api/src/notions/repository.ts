import type { NotionDetail, NotionGraph, NotionNode } from "@lemmanade/shared";
import { and, asc, eq, isNull, or } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { Db } from "../db/client.ts";
import { notion, notionLink, questionNotion, sheet } from "../db/schema.ts";

/** The whole notion graph, in a stable order (notions by slug, links by from then to). */
export async function getNotionGraph(db: Db): Promise<NotionGraph> {
  const notions = await db
    .select({ slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title })
    .from(notion)
    .orderBy(asc(notion.slug));

  const source = alias(notion, "source");
  const target = alias(notion, "target");
  const links = await db
    .select({ from: source.slug, to: target.slug, kind: notionLink.kind })
    .from(notionLink)
    .innerJoin(source, eq(source.id, notionLink.fromNotionId))
    .innerJoin(target, eq(target.id, notionLink.toNotionId))
    .orderBy(asc(source.slug), asc(target.slug));

  return { notions, links };
}

const node = { slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title };
const byTitle = (a: NotionNode, b: NotionNode) => a.title.localeCompare(b.title, "fr");

/** A notion and its neighbours in the graph, or `null` when no notion has this slug. */
export async function getNotionDetail(db: Db, slug: string): Promise<NotionDetail | null> {
  const [found] = await db.select({ id: notion.id, ...node }).from(notion).where(eq(notion.slug, slug));
  if (!found) return null;
  const { id, ...self } = found;

  const neighbour = alias(notion, "neighbour");
  const [links, questionCount, sheets] = await Promise.all([
    db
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
    db.$count(questionNotion, eq(questionNotion.notionId, id)),
    // Course before method: the order of the enum.
    db
      .select({ id: sheet.id, kind: sheet.kind })
      .from(sheet)
      .where(and(eq(sheet.notionId, id), isNull(sheet.ownerId)))
      .orderBy(asc(sheet.kind)),
  ]);

  const incoming = (l: (typeof links)[number]) => l.toNotionId === id;
  const pick = (keep: (l: (typeof links)[number]) => boolean): NotionNode[] =>
    links.filter(keep).map(({ slug, domain, level, title }) => ({ slug, domain, level, title })).sort(byTitle);
  return {
    notion: self,
    prerequisites: pick((l) => l.kind === "prerequisite" && incoming(l)),
    leadsTo: pick((l) => l.kind === "prerequisite" && !incoming(l)),
    related: pick((l) => l.kind === "related"),
    questionCount,
    sheets,
  };
}
