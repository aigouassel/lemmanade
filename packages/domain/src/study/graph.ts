import { LEVELS, type Domain, type Level } from "../curriculum.ts";
import { NOTION_SLUG_PATTERN, type NotionSlug } from "./notion.ts";
import type { NotionLinkKind } from "./vocabulary.ts";

/**
 * A notion as it is defined, with its links named by slug (apps/api/src/db/notions/ writes
 * them; db:seed-notions checks them with validateNotions, then stores them).
 */
export type NotionSource = {
  slug: NotionSlug;
  domain: Domain;
  level: Level;
  /** User-facing, in French. */
  title: string;
  /** Notions to know before this one: each gives a `prerequisite` link from it to this notion. */
  prerequisites?: string[];
  /** Notions to explore alongside: a `related` link, without dependency. */
  related?: string[];
};

/** Bank question id → slugs of the notions it works on. */
export type QuestionNotions = Record<string, string[]>;

export type NotionEdge = { from: NotionSlug; to: NotionSlug; kind: NotionLinkKind };

/**
 * The edges of the graph, by slug. A `prerequisite` goes from the prerequisite to the notion
 * that needs it. A `related` link is stored once per pair, from the smaller slug: written on
 * either side (or both), it is the same link.
 */
export function edgesOf(notions: NotionSource[]): NotionEdge[] {
  const edges = new Map<string, NotionEdge>();
  for (const n of notions) {
    for (const p of n.prerequisites ?? []) edges.set(`${p}→${n.slug}`, { from: p, to: n.slug, kind: "prerequisite" });
  }
  for (const n of notions) {
    for (const r of n.related ?? []) {
      const [from, to] = n.slug < r ? [n.slug, r] : [r, n.slug];
      edges.set(`${from}~${to}`, { from, to, kind: "related" });
    }
  }
  return [...edges.values()];
}

/**
 * A cycle among oriented edges, as the list of its slugs (first = last), or null.
 * Depth-first search with three colours: reaching a node still on the current path (grey)
 * closes a cycle.
 */
export function findCycle(edges: { from: string; to: string }[]): string[] | null {
  const next = new Map<string, string[]>();
  for (const e of edges) next.set(e.from, [...(next.get(e.from) ?? []), e.to]);

  const colour = new Map<string, "grey" | "black">();
  const path: string[] = [];

  const visit = (node: string): string[] | null => {
    colour.set(node, "grey");
    path.push(node);
    for (const child of next.get(node) ?? []) {
      const c = colour.get(child);
      if (c === "grey") return [...path.slice(path.indexOf(child)), child];
      if (c === undefined) {
        const cycle = visit(child);
        if (cycle) return cycle;
      }
    }
    path.pop();
    colour.set(node, "black");
    return null;
  };

  for (const start of next.keys()) {
    if (colour.has(start)) continue;
    const cycle = visit(start);
    if (cycle) return cycle;
  }
  return null;
}

/**
 * Everything wrong with the notions and the question mapping, as readable messages; empty
 * when all is well. The sync script inserts nothing unless this list is empty.
 */
export function validateNotions(notions: NotionSource[], questionNotions: QuestionNotions = {}): string[] {
  const errors: string[] = [];
  const bySlug = new Map<string, NotionSource>();
  // Two notions shown under the same title would confuse the reader: titles are unique too,
  // ignoring case and surrounding spaces. Only the slug is the identity (unique in the database).
  const byTitle = new Map<string, string>();

  for (const n of notions) {
    if (!NOTION_SLUG_PATTERN.test(n.slug)) errors.push(`invalid slug "${n.slug}"`);
    if (bySlug.has(n.slug)) errors.push(`duplicate slug "${n.slug}"`);
    const title = n.title.trim().toLocaleLowerCase("fr");
    if (title === "") errors.push(`"${n.slug}" has no title`);
    // Plain text: the map draws titles as SVG text, where LaTeX cannot be rendered (ℤ, not $\mathbb{Z}$).
    if (n.title.includes("$")) errors.push(`"${n.slug}" has LaTeX in its title: use Unicode`);
    else if (byTitle.has(title)) errors.push(`"${n.slug}" has the same title as "${byTitle.get(title)}": "${n.title}"`);
    else byTitle.set(title, n.slug);
    bySlug.set(n.slug, n);
  }

  const pairs = new Map<string, string>();
  for (const n of notions) {
    const links = [
      ...(n.prerequisites ?? []).map((other) => ({ other, kind: "prerequisite" })),
      ...(n.related ?? []).map((other) => ({ other, kind: "related" })),
    ];
    for (const { other, kind } of links) {
      if (other === n.slug) {
        errors.push(`"${n.slug}" links to itself`);
        continue;
      }
      const target = bySlug.get(other);
      if (!target) {
        errors.push(`"${n.slug}" links to unknown notion "${other}"`);
        continue;
      }
      // One link per pair: a prerequisite and a related link (or a prerequisite each way) clash.
      const pair = [n.slug, other].sort().join(" / ");
      const label = kind === "prerequisite" ? `${other} → ${n.slug}` : `${n.slug} ~ ${other}`;
      const previous = pairs.get(pair);
      if (previous !== undefined && previous !== label && !(kind === "related" && previous.includes("~"))) {
        errors.push(`two links between "${n.slug}" and "${other}": ${previous} and ${label}`);
      }
      pairs.set(pair, label);
      if (kind === "prerequisite" && LEVELS.indexOf(target.level) > LEVELS.indexOf(n.level)) {
        errors.push(`"${other}" (${target.level}) cannot be a prerequisite of "${n.slug}" (${n.level})`);
      }
    }
  }

  // Self-links and unknown notions are already reported above: the search covers the rest.
  const prerequisites = edgesOf(notions).filter((e) => e.kind === "prerequisite" && e.from !== e.to && bySlug.has(e.from));
  const cycle = findCycle(prerequisites);
  if (cycle) errors.push(`prerequisite cycle: ${cycle.join(" → ")}`);

  for (const [questionId, slugs] of Object.entries(questionNotions)) {
    if (slugs.length === 0) errors.push(`question ${questionId} has no notion`);
    if (new Set(slugs).size !== slugs.length) errors.push(`question ${questionId} lists a notion twice`);
    for (const slug of slugs) if (!bySlug.has(slug)) errors.push(`question ${questionId} uses unknown notion "${slug}"`);
  }

  return errors;
}
