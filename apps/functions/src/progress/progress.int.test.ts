import { DrizzleProgressRepository } from '@terramath/db/study';
import { notion, question, questionNotion, sheet } from '@terramath/db/schema';
import { eq } from 'drizzle-orm';
import { describe, expect, it } from 'vitest';
import { bankOn, inRolledBackTransaction } from '../../test/db.ts';

describe('the progress report against the database', () => {
  it('gives each notion its sheets and its exercises by status, every notion of the graph in it', async () => {
    await inRolledBackTransaction(async (tx) => {
      const [target] = await tx.select({ id: notion.id, slug: notion.slug }).from(notion).limit(1);
      if (!target) throw new Error('The dev graph has no notion');
      // A known state for this notion: no sheet, then one refused course and one pending exercise.
      await tx.delete(sheet).where(eq(sheet.notionId, target.id));
      const before = (await new DrizzleProgressRepository(tx).material()).find((n) => n.slug === target.slug);
      if (!before) throw new Error('The notion is not in the report');
      await tx.insert(sheet).values({
        notionId: target.id,
        kind: 'course',
        status: 'refused',
        refusalReason: 'Progress test, never in the bank.',
        content: { intro: 'Progress test.', definitions: [{ term: 'T', statement: 'S' }], theorems: [], examples: [] },
      });
      const [q] = await tx
        .insert(question)
        .values({
          level: 'L1-L2',
          domain: 'real-analysis',
          statement: 'Progress test question, never in the bank.',
          solution: '1',
          explanation: 'E',
        })
        .returning({ id: question.id });
      if (!q) throw new Error('The question was not inserted');
      await tx.insert(questionNotion).values({ questionId: q.id, notionId: target.id });

      const report = await (await bankOn(tx)('GET', '/progress', 'verifier-key')).json();

      const notions = report.domains.flatMap((d: { notions: unknown[] }) => d.notions);
      const total = await tx.$count(notion);
      expect(notions).toHaveLength(total);
      expect(report.total.notions).toBe(total);
      const row = notions.find((n: { slug: string }) => n.slug === target.slug);
      expect(row.sheets).toEqual({ course: 'refused', method: 'missing' });
      expect(row.exercises).toEqual({ ...before.exercises, pending: before.exercises.pending + 1 });
    });
  });
});
