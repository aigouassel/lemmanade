import { byTitle, type Notion, type NotionRepository } from "@lemmanade/domain/study";
import { and, asc, eq, isNull, or } from "drizzle-orm";
import { alias } from "drizzle-orm/pg-core";
import type { Db } from "../../db/client.ts";
import { notion, notionLink, questionNotion, sheet } from "../../db/schema.ts";

const columns = { slug: notion.slug, domain: notion.domain, level: notion.level, title: notion.title };

/** The notion graph in Postgres (tables `notion`, `notion_link`), with Drizzle. */
export function drizzleNotionRepository(db: Db): NotionRepository {
  return {
    async graph() {
      const notions = await db.select(columns).from(notion).orderBy(asc(notion.slug));
      const source = alias(notion, "source");
      const target = alias(notion, "target");
      const links = await db
        .select({ from: source.slug, to: target.slug, kind: notionLink.kind })
        .from(notionLink)
        .innerJoin(source, eq(source.id, notionLink.fromNotionId))
        .innerJoin(target, eq(target.id, notionLink.toNotionId))
        .orderBy(asc(source.slug), asc(target.slug));
      return { notions, links };
    },

    async neighbourhood(slug) {
      const [found] = await db.select({ id: notion.id, ...columns }).from(notion).where(eq(notion.slug, slug));
      if (!found) return null;
      const { id, ...self } = found;

      // One query brings the links both ways; the direction is read from `toNotionId`.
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
      const pick = (keep: (l: (typeof links)[number]) => boolean): Notion[] =>
        links.filter(keep).map(({ slug, domain, level, title }) => ({ slug, domain, level, title })).sort(byTitle);
      return {
        notion: self,
        prerequisites: pick((l) => l.kind === "prerequisite" && incoming(l)),
        leadsTo: pick((l) => l.kind === "prerequisite" && !incoming(l)),
        related: pick((l) => l.kind === "related"),
        questionCount,
        sheets,
      };
    },
  };
}
