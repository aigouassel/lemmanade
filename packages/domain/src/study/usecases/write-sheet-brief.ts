import { LEVELS, type Domain } from '../../curriculum.ts';
import type { SheetWorkshopRepository } from '../repositories/sheet-workshop-repository.ts';
import type { NotionLackingSheets, SheetBrief } from '../types.ts';

/** How many sheets may await their check at once: beyond it, the workshop accepts nothing. */
export const MAX_PENDING_SHEETS = 14;
/** How many notions a brief offers: a course and a method each fill the room. */
export const BRIEF_NOTIONS = 5;

/**
 * The order in which the workshop covers the domains, one at a time: the domains others build
 * on come first. Every domain is in it once.
 */
export const SHEET_WORKSHOP_ORDER: readonly Domain[] = [
  'real-analysis',
  'linear-algebra',
  'series',
  'combinatorics',
  'number-theory',
  'groups',
  'rings-and-fields',
  'topology',
  'differential-calculus',
  'odes',
  'measure-and-integration',
  'probability',
  'complex-analysis',
  'geometry',
  'functional-analysis',
  'pdes',
  'algebraic-geometry',
  'stochastic-calculus',
];

/**
 * The domain the workshop is covering: the first of its order that still lacks a sheet. `null`
 * when none does.
 */
export function sheetWorkshopDomain(
  lacksASheet: (domain: Domain) => boolean
): Domain | null {
  return SHEET_WORKSHOP_ORDER.find(lacksASheet) ?? null;
}

/**
 * What the writing task reads before writing: the room left, and the notions of the first
 * domain (in the workshop's order) that still lack a sheet, a notion's prerequisites first.
 */
export async function writeSheetBrief(
  workshop: SheetWorkshopRepository
): Promise<SheetBrief> {
  const [lacking, pending] = await Promise.all([
    workshop.lackingSheets(),
    workshop.countPending(),
  ]);
  const domain = sheetWorkshopDomain((d) =>
    lacking.some((n) => n.domain === d)
  );
  return {
    room: Math.max(0, MAX_PENDING_SHEETS - pending),
    domain,
    notions: prerequisitesFirst(
      lacking.filter((n) => n.domain === domain)
    ).slice(0, BRIEF_NOTIONS),
  };
}

/**
 * The notions, each after those of its prerequisites that are in the list too: a sheet is
 * written once the sheets it builds on are. Among those ready, the lower level first, then by slug.
 */
export function prerequisitesFirst(
  notions: NotionLackingSheets[]
): NotionLackingSheets[] {
  const rank = (n: NotionLackingSheets) => LEVELS.indexOf(n.level);
  const waiting = new Set(notions.map((n) => n.slug));
  const ordered: NotionLackingSheets[] = [];
  while (waiting.size > 0) {
    const ready = notions
      .filter(
        (n) =>
          waiting.has(n.slug) &&
          !n.prerequisites.some((p) => waiting.has(p.slug))
      )
      .sort((a, b) => rank(a) - rank(b) || a.slug.localeCompare(b.slug));
    // The graph has no cycle (validateNotions); should one slip in, the rest still comes, in order.
    const next =
      ready[0] ??
      notions
        .filter((n) => waiting.has(n.slug))
        .sort((a, b) => a.slug.localeCompare(b.slug))[0]!;
    ordered.push(next);
    waiting.delete(next.slug);
  }
  return ordered;
}
