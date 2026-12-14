import { LEVELS } from "../../curriculum.ts";
import { NotionSlug } from "../value-objects/notion-slug.ts";
import type { NotionEdge, NotionLink, NotionSource, QuestionNotions } from "../types.ts";
import { Notion } from "./notion.ts";

/**
 * The whole graph: every notion, and every link between them. Its rules (no cycle among
 * prerequisites, no link to an unknown notion, no prerequisite introduced later…) are checked
 * on the source files by NotionGraph.validate before anything is stored.
 */
export class NotionGraph {
  private constructor(
    readonly notions: Notion[],
    readonly links: NotionLink[],
  ) {}

  /** A graph read from storage, where it was validated when written. */
  static restore(notions: Notion[], links: NotionLink[]): NotionGraph {
    return new NotionGraph(notions, links);
  }

  /**
   * Everything wrong with the notions and the question mapping, as readable messages; empty
   * when all is well. The sync script inserts nothing unless this list is empty.
   */
  static validate(notions: NotionSource[], questionNotions: QuestionNotions = {}): string[] {
    return validateNotions(notions, questionNotions);
  }
}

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

function validateNotions(notions: NotionSource[], questionNotions: QuestionNotions = {}): string[] {
  const errors: string[] = [];
  const bySlug = new Map<string, NotionSource>();
  // Two notions shown under the same title would confuse the reader: titles are unique too,
  // ignoring case and surrounding spaces. Only the slug is the identity (unique in the database).
  const byTitle = new Map<string, string>();

  for (const n of notions) {
    errors.push(...Notion.problemsOf(n));
    if (bySlug.has(n.slug)) errors.push(`duplicate slug "${n.slug}"`);
    // A title with LaTeX is already reported: it is not compared with the others.
    const title = n.title.trim().toLocaleLowerCase("fr");
    if (!n.title.includes("$")) {
      if (byTitle.has(title)) errors.push(`"${n.slug}" has the same title as "${byTitle.get(title)}": "${n.title}"`);
      else byTitle.set(title, n.slug);
    }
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
      if (kind === "prerequisite" && !Notion.restore({ ...target, slug: NotionSlug.restore(target.slug) }).mayPrecede(n, LEVELS)) {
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
