import { createDb } from "@terramath/db";
import { DrizzleWorkshopRepository, urlLoads } from "@terramath/db/quiz";
import { DrizzleProgressRepository, DrizzleSheetWorkshopRepository } from "@terramath/db/study";
import { z } from "zod";
import { createBankApp } from "./app.ts";
import { hmacTickets } from "./questions/tickets.ts";

/*
 * The `bank` Neon Function: the entry Neon runs. Everything it needs comes from the variables
 * of its deployment (see apps/functions/README.md).
 */
const Env = z.object({
  /**
   * Set at deploy time: the URL Neon injects by default aims at the `neondb` database, and
   * the bank lives in `terramath`.
   */
  DATABASE_URL: z.url(),
  /** One key per task. At least 32 characters: `openssl rand -hex 32`. */
  WRITER_KEY: z.string().min(32),
  VERIFIER_KEY: z.string().min(32),
  /** Signs the verdict tickets. Never given to a task. */
  TICKET_SECRET: z.string().min(32),
});
const env = Env.parse(process.env);
if (env.WRITER_KEY === env.VERIFIER_KEY) throw new Error("WRITER_KEY and VERIFIER_KEY must differ");

// Created once per isolate and reused across requests. A small pool: several isolates may run.
const { db } = createDb(env.DATABASE_URL, { max: 3 });

export default createBankApp({
  keys: { writer: env.WRITER_KEY, verifier: env.VERIFIER_KEY },
  questions: {
    workshop: new DrizzleWorkshopRepository(db),
    checkUrl: urlLoads,
    tickets: hmacTickets(env.TICKET_SECRET),
  },
  sheets: { workshop: new DrizzleSheetWorkshopRepository(db) },
  progress: { bank: new DrizzleProgressRepository(db) },
});
