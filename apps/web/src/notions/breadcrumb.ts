import type { Domain, Level, SheetKind } from "@lemmanade/shared";
import type { BreadcrumbItem } from "@lemmanade/ui";
import { DOMAIN_LABELS, LEVEL_LABELS, SHEET_KIND_LABELS } from "../i18n/labels.ts";
import { levelAnchor } from "./domainProgramme.ts";
import { capitalized } from "./filters.ts";

/**
 * The paths of the breadcrumb, always from the domains index (never from where the user came):
 * Domaines › domain › level › notion › sheet. The last item is the current page, without a link.
 */
export function domainBreadcrumb(domain: Domain): BreadcrumbItem[] {
  return [{ label: "Domaines", href: "/domaines" }, { label: capitalized(DOMAIN_LABELS[domain]) }];
}

type NotionRef = { slug: string; title: string; domain: Domain; level: Level };

function notionSteps(notion: NotionRef): BreadcrumbItem[] {
  const domainHref = `/domaines/${notion.domain}`;
  return [
    { label: "Domaines", href: "/domaines" },
    { label: capitalized(DOMAIN_LABELS[notion.domain]), href: domainHref },
    { label: LEVEL_LABELS[notion.level], href: `${domainHref}#${levelAnchor(notion.level)}` },
  ];
}

export function notionBreadcrumb(notion: NotionRef): BreadcrumbItem[] {
  return [...notionSteps(notion), { label: notion.title }];
}

export function sheetBreadcrumb(notion: NotionRef, kind: SheetKind): BreadcrumbItem[] {
  return [...notionSteps(notion), { label: notion.title, href: `/notions/${notion.slug}` }, { label: SHEET_KIND_LABELS[kind] }];
}
