/**
 * Gives a faker title to every quiz created before titles existed (migration 0011 adds the
 * column, nullable; 0012 makes it required).
 *   pnpm --filter @lemmanade/api db:backfill-quiz-titles        (dev)
 *   pnpm --filter @lemmanade/api db:backfill-quiz-titles:main   (main)
 * Idempotent: only quizzes without a title are touched. One transaction.
 */
import postgres from "postgres";
import { drawQuizTitle } from "../src/quiz/title.ts";

// Its own connection to the branch DB_TARGET names: the shared client always aims at dev.
const variable = process.env.DB_TARGET === "main" ? "MAIN_DATABASE_URL" : "DATABASE_URL";
const url = process.env[variable];
if (!url) throw new Error(`${variable} is not set`);
const sql = postgres(url, { max: 1, onnotice: () => {} });

const titled = await sql.begin(async (tx) => {
  const untitled = await tx<{ id: string }[]>`select id from quiz where title is null`;
  for (const { id } of untitled) await tx`update quiz set title = ${drawQuizTitle()} where id = ${id}`;
  return untitled.length;
});
console.log(`${variable === "MAIN_DATABASE_URL" ? "main" : "dev"}: ${titled} quiz titled.`);
await sql.end();
