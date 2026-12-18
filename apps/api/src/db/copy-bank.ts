import { latestMigration } from "@terramath/db";
import postgres from "postgres";

/*
 * Copies the question bank of the dev branch (DATABASE_URL) to the main branch
 * (MAIN_DATABASE_URL), with the references and the verdicts of each question. A strict rule of the project:
 * questions generated during development are never lost, so run this before ending a session.
 *
 * Both branches must first have every migration of the repository (`pnpm db:migrate` and
 * `pnpm db:migrate:main`): the copy refuses otherwise.
 *
 * Idempotent: a question keeps its id on both branches, and one already on main (same id, or
 * same level, domain and statement) is left alone. Only the bank is copied: quizzes and
 * tutoring sessions belong to accounts, and each Neon branch has its own.
 */

const sourceUrl = process.env.DATABASE_URL;
const targetUrl = process.env.MAIN_DATABASE_URL;
if (!sourceUrl || !targetUrl) {
  console.error("DATABASE_URL (dev branch) and MAIN_DATABASE_URL (main branch) must both be set in apps/api/.env.");
  process.exit(1);
}
if (new URL(sourceUrl).host === new URL(targetUrl).host) {
  console.error("DATABASE_URL and MAIN_DATABASE_URL point at the same branch: nothing to copy.");
  process.exit(1);
}

const source = postgres(sourceUrl, { max: 1 });
const target = postgres(targetUrl, { max: 1 });

const latest = latestMigration();

async function isUpToDate(sql: postgres.Sql): Promise<boolean> {
  const [row] = await sql<{ last: string | null }[]>`
    select max(created_at)::text as last from drizzle.__drizzle_migrations`.catch(() => [{ last: null }]);
  return row?.last === String(latest.when);
}

try {
  const behind = [
    ...((await isUpToDate(source)) ? [] : ["dev (pnpm db:migrate)"]),
    ...((await isUpToDate(target)) ? [] : ["main (pnpm db:migrate:main)"]),
  ];
  if (behind.length > 0) {
    console.error(`✗ Not every migration is applied, up to ${latest.tag}. Migrate first: ${behind.join(", ")}.`);
    process.exit(1);
  }

  // Oldest first: when two questions share their content, the original is the one copied.
  const questions = await source`
    select id, domain, level, statement, solution, explanation, status, created_at
    from question order by created_at, id`;
  const references = await source`
    select id, question_id, title, url, source, scope, note from reference order by id`;
  const verifications = await source`
    select id, question_id, level, outcome, reason, created_at from question_verification order by created_at, id`;

  const { copiedQuestions, copiedReferences, copiedVerifications } = await target.begin(async (tx) => {
    let copiedQuestions = 0;
    for (const q of questions) {
      const inserted = await tx`
        insert into question (id, domain, level, statement, solution, explanation, status, created_at)
        select ${q.id}::uuid, ${q.domain}::domain, ${q.level}::level, ${q.statement}, ${q.solution},
               ${q.explanation}, ${q.status}::question_status, ${q.created_at}
        where not exists (
          select 1 from question
          where id = ${q.id}::uuid
             or (level = ${q.level}::level and domain = ${q.domain}::domain and statement = ${q.statement})
        )
        returning id`;
      copiedQuestions += inserted.length;
    }

    let copiedReferences = 0;
    for (const r of references) {
      // Only for questions present on main under the same id (a skipped duplicate has its own).
      const inserted = await tx`
        insert into reference (id, question_id, title, url, source, scope, note)
        select ${r.id}::uuid, ${r.question_id}::uuid, ${r.title}, ${r.url}, ${r.source}, ${r.scope}::scope, ${r.note}
        where exists (select 1 from question where id = ${r.question_id}::uuid)
        on conflict (id) do nothing
        returning id`;
      copiedReferences += inserted.length;
    }
    let copiedVerifications = 0;
    for (const v of verifications) {
      // Like references: only for questions present on main under the same id.
      const inserted = await tx`
        insert into question_verification (id, question_id, level, outcome, reason, created_at)
        select ${v.id}::uuid, ${v.question_id}::uuid, ${v.level}::level, ${v.outcome}::verdict_outcome, ${v.reason}, ${v.created_at}
        where exists (select 1 from question where id = ${v.question_id}::uuid)
        on conflict (id) do nothing
        returning id`;
      copiedVerifications += inserted.length;
    }
    return { copiedQuestions, copiedReferences, copiedVerifications };
  });

  const [{ total }] = (await target`select count(*)::int as total from question`) as unknown as [{ total: number }];
  console.log(
    `Bank copied to main: ${copiedQuestions} new question(s), ${copiedReferences} new reference(s), ` +
      `${copiedVerifications} new verdict(s); ` +
      `${questions.length} question(s) on dev, ${total} on main.`,
  );
} finally {
  await Promise.all([source.end(), target.end()]);
}
