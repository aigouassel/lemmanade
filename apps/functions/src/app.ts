import { Hono } from 'hono';
import { keyGuard, type Role } from './auth.ts';
import { progressRoutes, type ProgressDeps } from './progress/routes.ts';
import { questionRoutes, type QuestionDeps } from './questions/routes.ts';
import { sheetRoutes, type SheetDeps } from './sheets/routes.ts';

export type BankDeps = {
  /** The key of each role, shared by every workshop. A role cannot do the other's work. */
  keys: Record<Role, string>;
  questions: QuestionDeps;
  sheets: SheetDeps;
  progress: ProgressDeps;
};

/**
 * The bank's door for the scheduled Claude tasks: one module per workshop, behind the same keys.
 * It writes nothing itself and never calls Claude: each module applies its workshop's rules
 * (@terramath/domain) and stores what passes them.
 */
export function createBankApp({ keys, questions, sheets, progress }: BankDeps) {
  const only = keyGuard(keys);
  return new Hono()
    .route('/', questionRoutes(questions, only))
    .route('/sheets', sheetRoutes(sheets, only))
    .route('/progress', progressRoutes(progress, only));
}
