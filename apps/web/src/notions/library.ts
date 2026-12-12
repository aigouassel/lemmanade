import type { Domain, NotionNode, SheetKind, SheetListItem } from "@lemmanade/shared";
import { DOMAIN_LABELS } from "../i18n/labels.ts";
import { LEVEL_ORDER } from "./filters.ts";

export type LibraryNotion = { notion: NotionNode; sheets: { id: string; kind: SheetKind }[] };
export type LibraryDomain = { domain: Domain; notions: LibraryNotion[] };

/**
 * The library's shelves: sheets gathered by notion (course before method), notions by domain.
 * Domains in the order of their French name, notions by level then title, as on the map's list.
 */
export function shelveSheets(sheets: SheetListItem[]): LibraryDomain[] {
  const byTitle = (a: string, b: string) => a.localeCompare(b, "fr");
  const kindOrder: Record<SheetKind, number> = { course: 0, method: 1 };
  const notions = new Map<string, LibraryNotion>();
  for (const s of sheets) {
    const entry = notions.get(s.notion.slug) ?? { notion: s.notion, sheets: [] };
    entry.sheets.push({ id: s.id, kind: s.kind });
    notions.set(s.notion.slug, entry);
  }
  const domains = new Map<Domain, LibraryNotion[]>();
  for (const entry of notions.values()) {
    entry.sheets.sort((a, b) => kindOrder[a.kind] - kindOrder[b.kind]);
    domains.set(entry.notion.domain, [...(domains.get(entry.notion.domain) ?? []), entry]);
  }
  return [...domains]
    .map(([domain, list]) => ({
      domain,
      notions: list.sort(
        (a, b) => LEVEL_ORDER[a.notion.level] - LEVEL_ORDER[b.notion.level] || byTitle(a.notion.title, b.notion.title),
      ),
    }))
    .sort((a, b) => byTitle(DOMAIN_LABELS[a.domain], DOMAIN_LABELS[b.domain]));
}
