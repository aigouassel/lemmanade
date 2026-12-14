import { Entity } from "@terramath/kernel";
import type { Domain, Level } from "../../curriculum.ts";
import { NotionSlug } from "../value-objects/notion-slug.ts";

/** A notion that breaks the rules of its own definition. */
export class InvalidNotionError extends Error {
  constructor(readonly problems: string[]) {
    super(`Invalid notion: ${problems.join("; ")}`);
    this.name = "InvalidNotionError";
  }
}

/** What a notion is made of. */
export type NotionProperties = {
  slug: NotionSlug;
  domain: Domain;
  level: Level;
  /** User-facing, in French, plain text (no LaTeX: the map draws it as SVG text). */
  title: string;
};

/** What a notion shows of itself (`Notion.format`): its properties, its slug as a plain string. */
export type NotionFormat = Omit<NotionProperties, "slug"> & { slug: string };

/**
 * A notion: the unit of study (see docs/notions.md). It has one home domain and one level, the
 * one where it is introduced. Its slug is its identity: unique across the whole graph, frozen
 * once synced, and precise enough never to become ambiguous.
 */
export class Notion extends Entity<NotionProperties, NotionFormat> {
  private constructor(props: NotionProperties) {
    super(props);
  }

  get id(): string {
    return this.props.slug.value;
  }

  format(): NotionFormat {
    return { ...this.props, slug: this.props.slug.value };
  }

  /** A new notion, checked against the rules of a notion. */
  static create(properties: NotionProperties): Notion {
    const problems = Notion.problemsOf({ slug: properties.slug.value, title: properties.title });
    if (problems.length > 0) throw new InvalidNotionError(problems);
    return Notion.restore(properties);
  }

  /** A notion read from storage, where it was checked when written. */
  static restore({ slug, domain, level, title }: NotionProperties): Notion {
    return new Notion({ slug, domain, level, title });
  }

  /** What breaks the rules of a notion in these props, as readable messages. */
  static problemsOf({ slug, title }: { slug: string; title: string }): string[] {
    const problems: string[] = [];
    const slugProblem = NotionSlug.problemOf(slug);
    if (slugProblem) problems.push(slugProblem);
    if (title.trim() === "") problems.push(`"${slug}" has no title`);
    // Plain text: the map draws titles as SVG text, where LaTeX cannot be rendered (ℤ, not $\mathbb{Z}$).
    if (title.includes("$")) problems.push(`"${slug}" has LaTeX in its title: use Unicode`);
    return problems;
  }

  /** Orders notions for reading: by title, French collation. */
  static byTitle(a: Notion, b: Notion): number {
    return a.props.title.localeCompare(b.props.title, "fr");
  }

  /** Whether this notion may be a prerequisite of `other`: never one introduced later. */
  mayPrecede(other: Pick<NotionProperties, "level">, levels: readonly Level[]): boolean {
    return levels.indexOf(this.props.level) <= levels.indexOf(other.level);
  }
}
