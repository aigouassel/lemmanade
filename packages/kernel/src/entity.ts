/**
 * An object defined by its identity rather than by its values: two notions with the same slug
 * are the same notion, whatever their other properties say.
 *
 * `T` is the entity's properties type (`NotionProperties` for `Notion`), `F` what it shows of
 * itself (see `format`). The state lives in `props`, which only the entity reads: the outside
 * sees `id`, `format()` and the behaviour of the class. Subclasses keep a private constructor and
 * expose `create` / `restore` factories (see packages/domain).
 */
export abstract class Entity<T, F = T> {
  protected readonly props: Readonly<T>;

  protected constructor(props: T) {
    this.props = props;
  }

  /** What identifies the entity, unique among entities of its class. */
  abstract get id(): string;

  /**
   * What the entity exposes of its properties, as plain JSON-friendly data (dates as ISO
   * strings, nested entities formatted). Each entity decides what stays out: a type like
   * `Omit<QuestionProperties, "solution">` says it. Never `props` handed over as they are.
   */
  abstract format(): F;

  /** Same class and same identity. */
  equals(other: Entity<unknown, unknown> | null | undefined): boolean {
    if (!other) return false;
    return this === other || (other.constructor === this.constructor && other.id === this.id);
  }
}
