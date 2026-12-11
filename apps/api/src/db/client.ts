import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from "../env.ts";
import * as schema from "./schema.ts";

/*
 * Direct TCP connection to Neon (not the pooler): the Node server is long-lived and keeps
 * its own small pool. `max: 5` stays under the connection limits of a 0.25 CU compute.
 */
export const sqlClient = postgres(env.DATABASE_URL, { max: 5 });

export const db = drizzle(sqlClient, { schema });
/**
 * What data-access functions accept: the database, or an open transaction
 * (integration tests run everything in a transaction rolled back at the end).
 */
export type Db = typeof db | Parameters<Parameters<typeof db.transaction>[0]>[0];
