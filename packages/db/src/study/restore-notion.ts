import { Notion, NotionSlug, type NotionFormat } from "@terramath/domain/study";

/** A notion read from a row of the `notion` table (extra columns of a join are left out). */
export function restoreNotion({ slug, domain, level, title }: NotionFormat): Notion {
  return Notion.restore({ slug: NotionSlug.restore(slug), domain, level, title });
}
