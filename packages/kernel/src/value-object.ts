/**
 * An object defined by its values rather than by an identity: two values with the same
 * properties are the same value, interchangeable, and never change (a new value replaces it).
 *
 * `T` is the properties type, `F` what `format()` shows of it (plain, JSON-friendly data).
 * Like `Entity`, the state lives in a protected `props`; a subclass keeps a private constructor
 * and exposes `create` (checks the rules) and `restore` (a value read from storage, where it was
 * checked when written), see packages/domain.
 */
export abstract class ValueObject<T, F = T> {
  protected declare readonly props: Readonly<T>;

  protected constructor(props: T) {
    // Not enumerable: a value is never logged or serialised by accident (an API key would leak).
    Object.defineProperty(this, "props", { value: Object.freeze({ ...props }), enumerable: false });
  }

  /** What the value shows of itself, as plain JSON-friendly data. */
  abstract format(): F;

  /** Same class, same properties (compared by value, dates by instant). */
  equals(other: ValueObject<unknown, unknown> | null | undefined): boolean {
    if (!other) return false;
    return this === other || (other.constructor === this.constructor && sameValue(this.props, other.props));
  }
}

function sameValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (a instanceof Date && b instanceof Date) return a.getTime() === b.getTime();
  if (a instanceof ValueObject && b instanceof ValueObject) return a.equals(b);
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  return keysA.length === keysB.length && keysA.every((k) => sameValue((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}
