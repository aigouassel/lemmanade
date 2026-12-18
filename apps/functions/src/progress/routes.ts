import { reportProgress, type ProgressRepository } from '@terramath/domain/study';
import { Hono } from 'hono';
import type { Guard } from '../auth.ts';

/** What the progress report needs. */
export type ProgressDeps = {
  bank: ProgressRepository;
};

/**
 * The progress workshop (docs/progress-workshop.md), mounted under `/progress`: where the bank
 * stands, notion by notion. A read only, open to both keys: the task that renders it writes nothing.
 */
export function progressRoutes({ bank }: ProgressDeps, only: Guard) {
  return new Hono().get('/', only('writer', 'verifier'), async (c) => c.json(await reportProgress(bank)));
}
