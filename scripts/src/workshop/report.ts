/*
 * What the two refusal reports share: the branch to read, the `--limit` option, a read-only
 * transaction to run the workshop repositories in, and how a refusal is printed.
 */
import { createDb, type Db } from '@terramath/db';
import { parseArgs } from 'node:util';

const DEFAULT_LIMIT = 20;

/** The branch DB_TARGET names (dev unless `main`), as the `db:*` scripts of apps/api read it. */
export function branch(): { name: 'dev' | 'main'; url: string } {
  const name = process.env.DB_TARGET === 'main' ? 'main' : 'dev';
  const variable = name === 'main' ? 'MAIN_DATABASE_URL' : 'DATABASE_URL';
  const url = process.env[variable];

  if (!url) {
    throw new Error(`${variable} is not set (apps/api/.env)`);
  }

  return { name, url };
}

/** `--limit n`: how many of the latest refusals to print. */
export function limit(): number {
  const { values } = parseArgs({
    options: { limit: { type: 'string', default: String(DEFAULT_LIMIT) } },
  });
  const value = Number(values.limit);

  if (!Number.isInteger(value) || value < 1) {
    console.error(`--limit must be a positive integer, got ${values.limit}`);
    process.exit(2);
  }
  return value;
}

/**
 * Runs `read` in a read-only transaction, then closes the connection: these reports aim at main
 * as well, and must never write there.
 */
export async function readOnly<T>(
  url: string,
  read: (tx: Db) => Promise<T>
): Promise<T> {
  const { db, sqlClient } = createDb(url, { max: 1 });

  try {
    return await db.transaction(read, { accessMode: 'read only' });
  } finally {
    await sqlClient.end();
  }
}

/** `pending 3 · verified 120 · refused 4`, in the order of the record. */
export function formatCounts(counts: Record<string, number>): string {
  return Object.entries(counts)
    .map(([status, count]) => `${status} ${count}`)
    .join(' · ');
}

/** A text on one line, cut at `max` characters if given: statements and reasons span several lines. */
export function oneLine(text: string, max = Number.POSITIVE_INFINITY): string {
  const flat = text.replace(/\s+/g, ' ').trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
}

export const formatDate = (date: Date) =>
  date.toISOString().slice(0, 16).replace('T', ' ');
