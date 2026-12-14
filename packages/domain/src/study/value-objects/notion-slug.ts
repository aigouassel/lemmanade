import { ValueObject } from "@terramath/kernel";

/** The shape of a notion slug: lowercase words joined by hyphens. */
export const NOTION_SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** A string that is not shaped like a notion slug. */
export class InvalidNotionSlugError extends Error {
  constructor(readonly value: string) {
    super(`Invalid notion slug "${value}"`);
    this.name = "InvalidNotionSlugError";
  }
}

/** What a notion slug is made of. */
export type NotionSlugProperties = { value: string };

/**
 * The stable English identifier of a notion (see docs/notions.md), a value: lowercase words
 * joined by hyphens. It is unique across the whole graph, frozen once synced, and precise
 * enough never to become ambiguous. In files, links and URLs it travels as its plain string.
 */
export class NotionSlug extends ValueObject<NotionSlugProperties, string> {
  private constructor(props: NotionSlugProperties) {
    super(props);
  }

  /** A slug someone wrote, checked against the shape of a slug. */
  static create(value: string): NotionSlug {
    if (NotionSlug.problemOf(value)) throw new InvalidNotionSlugError(value);
    return new NotionSlug({ value });
  }

  /** A slug read from storage, where it was checked when written. */
  static restore(value: string): NotionSlug {
    return new NotionSlug({ value });
  }

  /** What is wrong with this string as a slug, as a readable message, or `null`. */
  static problemOf(value: string): string | null {
    return NOTION_SLUG_PATTERN.test(value) ? null : `invalid slug "${value}"`;
  }

  get value(): string {
    return this.props.value;
  }

  format(): string {
    return this.props.value;
  }

  toString(): string {
    return this.props.value;
  }
}
