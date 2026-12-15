import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema.ts";

/**
 * Opens the database: a postgres.js client and Drizzle over it, with the schema. Each
 * application creates its own (the API, a Neon Function) and chooses the size of its pool.
 * `sqlClient` is the raw client, to ping the database or close it.
 */
export function createDb(url: string, options: { max: number }) {
  const sqlClient = postgres(url, { max: options.max });
  return { db: drizzle(sqlClient, { schema }), sqlClient };
}

type Database = ReturnType<typeof createDb>["db"];
/**
 * What data-access functions accept: the database, or an open transaction
 * (integration tests run everything in a transaction rolled back at the end).
 */
export type Db = Database | Parameters<Parameters<Database["transaction"]>[0]>[0];
