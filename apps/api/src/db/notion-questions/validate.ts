import { Question } from "@lemmanade/shared";
import type { NotionQuestion } from "./define.ts";

/**
 * What is wrong with a set of notion questions (empty: all good): each must match the shared
 * question schema, name only known notions, close every formula it opens, and have a statement
 * of its own (a level, a domain and a statement identify a bank question).
 */
export function validateNotionQuestions(questions: NotionQuestion[], knownNotions: ReadonlySet<string>): string[] {
  const errors: string[] = [];
  const seen = new Set<string>();
  for (const q of questions) {
    const name = `"${q.statement.slice(0, 50)}…"`;
    const parsed = Question.safeParse({ ...q, references: q.references ?? [] });
    if (!parsed.success) for (const issue of parsed.error.issues) errors.push(`${name}: ${issue.path.join(".")}: ${issue.message}`);
    if (q.notions.length === 0) errors.push(`${name}: no notion`);
    for (const slug of q.notions) if (!knownNotions.has(slug)) errors.push(`${name}: unknown notion "${slug}"`);
    const texts = [q.statement, q.solution, q.explanation, ...(q.references ?? []).flatMap((r) => [r.title, r.note ?? ""])];
    for (const text of texts) {
      const dollars = text.replace(/\\\$/g, "").match(/\$/g)?.length ?? 0;
      if (dollars % 2 !== 0) errors.push(`${name}: a formula is not closed (odd number of $): "${text.slice(0, 60)}…"`);
    }
    const key = `${q.level}\n${q.domain}\n${q.statement}`;
    if (seen.has(key)) errors.push(`${name}: the same statement twice`);
    seen.add(key);
  }
  return errors;
}
