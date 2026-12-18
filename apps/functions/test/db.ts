import { createDb, type Db } from "@terramath/db";
import { DrizzleWorkshopRepository } from "@terramath/db/quiz";
import { DrizzleProgressRepository, DrizzleSheetWorkshopRepository } from "@terramath/db/study";
import { TransactionRollbackError } from "drizzle-orm";
import { afterAll } from "vitest";
import { hmacTickets } from "../src/questions/tickets.ts";
import { caller, testBank } from "./bank.ts";

/* The real database (Neon `dev` branch, test/env.ts), for the integration tests. */

const { db, sqlClient } = createDb(process.env.DATABASE_URL!, { max: 1 });
afterAll(() => sqlClient.end());

/** Runs `fn` in a transaction that is always rolled back: the `dev` bank keeps no trace of it. */
export async function inRolledBackTransaction(fn: (tx: Db) => Promise<void>): Promise<void> {
  try {
    await db.transaction(async (tx) => {
      await fn(tx);
      tx.rollback();
    });
  } catch (e) {
    if (!(e instanceof TransactionRollbackError)) throw e;
  }
}

/** The function on the database, with the test keys and every URL loading: a request maker. */
export function bankOn(tx: Db) {
  return caller(
    testBank({
      questions: { workshop: new DrizzleWorkshopRepository(tx), checkUrl: async () => true, tickets: hmacTickets("ticket-secret") },
      sheets: { workshop: new DrizzleSheetWorkshopRepository(tx) },
      progress: { bank: new DrizzleProgressRepository(tx) },
    }),
  );
}
