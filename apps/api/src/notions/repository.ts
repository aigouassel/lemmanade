import type { NotionGraph } from "@lemmanade/shared";
import { asc, eq } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { Db } from "../db/client.ts";
import { notion, notionLink } from "../db/schema.ts";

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
