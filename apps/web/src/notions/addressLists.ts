/*
 * A list of choices in an address (?niveau=L3&domaine=topology,groups), as the map and the
 * library both write it. The address says the same to whoever opens it; a list it does not carry
 * is left to its reader and takes their default. `all` says "none chosen" on purpose, for a
 * reader whose default is narrower.
 */
export const ALL = "all";

/** The allowed values an address names, in the order of `allowed`; unknown ones are ignored. */
export function listParam<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[]): T[] {
  const values = params.getAll(name).flatMap((v) => v.split(","));
  return allowed.filter((a) => values.includes(a));
}

/** A list the address may leave to its reader: absent, their default; `all`, none chosen. */
export function readList<T extends string>(params: URLSearchParams, name: string, allowed: readonly T[], fallback: ReadonlyArray<T>): T[] {
  const asked = params.get(name);
  if (asked === null) return allowed.filter((a) => fallback.includes(a));
  return asked === ALL ? [] : listParam(params, name, allowed);
}

/**
 * Writes a list for a reader with this default, in the order of `allowed`. Left out only when
 * nothing is chosen and the reader's default is empty too: read by anyone else, what is written
 * means the same.
 */
export function writeList<T extends string>(
  params: URLSearchParams,
  name: string,
  chosen: ReadonlyArray<T>,
  allowed: readonly T[],
  fallback: ReadonlyArray<T>,
): void {
  if (chosen.length > 0) params.set(name, allowed.filter((a) => chosen.includes(a)).join(","));
  else if (fallback.length > 0) params.set(name, ALL);
}

/** Whether an address leaves a list to a reader whose default sets one. */
export function listLeftOpen(params: URLSearchParams, name: string, fallback: ReadonlyArray<unknown>): boolean {
  return fallback.length > 0 && !params.has(name);
}

/** Whether two lists choose the same values, whatever their order. */
export function sameChoice<T extends string>(a: ReadonlyArray<T>, b: ReadonlyArray<T>): boolean {
  return a.length === b.length && a.every((value) => b.includes(value));
}
