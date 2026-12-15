import { createDb, type Db } from "@terramath/db";
import { env } from "../env.ts";

/*
 * Direct TCP connection to Neon (not the pooler): the Node server is long-lived and keeps
 * its own small pool. `max: 5` stays under the connection limits of a 0.25 CU compute.
 */
export const { db, sqlClient } = createDb(env.DATABASE_URL, { max: 5 });

export type { Db };
