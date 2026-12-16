import {
  settleSheet,
  submitSheets,
  writeSheetBrief,
  type SheetWorkshopRepository,
} from '@terramath/domain/study';
import {
  SheetSubmission,
  SheetVerdictBody,
  WORKSHOP_ERRORS,
} from '@terramath/sdk';
import { Hono } from 'hono';
import { z } from 'zod';
import type { Guard } from '../auth.ts';

/** What the sheet workshop needs. */
export type SheetDeps = {
  workshop: SheetWorkshopRepository;
};

const SheetId = z.uuid();

/**
 * The sheet workshop (docs/sheet-workshop.md), mounted under `/sheets`: the writer reads its
 * brief and submits sheets; the verifier rereads each pending sheet and gives its verdict.
 */
export function sheetRoutes({ workshop }: SheetDeps, only: Guard) {
  const app = new Hono();

  app.get('/brief', only('writer'), async (c) =>
    c.json(await writeSheetBrief(workshop))
  );

  app.post('/', only('writer'), async (c) => {
    const body = SheetSubmission.safeParse(
      await c.req.json().catch(() => null)
    );
    if (!body.success)
      return c.json(
        {
          error: WORKSHOP_ERRORS.invalidBody,
          issues: z.treeifyError(body.error),
        },
        400
      );
    const results = await submitSheets(workshop, body.data.sheets);
    console.log(
      `sheet submission: ${results.filter((r) => r.accepted).length} accepted of ${results.length}`
    );
    return c.json({ results });
  });

  app.get('/pending', only('verifier'), async (c) =>
    c.json({ sheets: await workshop.pending() })
  );

  app.post('/pending/:id/verdict', only('verifier'), async (c) => {
    const id = SheetId.safeParse(c.req.param('id'));
    const body = SheetVerdictBody.safeParse(
      await c.req.json().catch(() => null)
    );
    if (!id.success)
      return c.json({ error: WORKSHOP_ERRORS.sheetNotPending }, 404);
    if (!body.success)
      return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    const settlement = await settleSheet(workshop, id.data, body.data);
    if (settlement === 'reason_required')
      return c.json({ error: WORKSHOP_ERRORS.invalidBody }, 400);
    if (settlement === 'not_pending')
      return c.json({ error: WORKSHOP_ERRORS.sheetNotPending }, 404);
    console.log(
      `sheet verdict: ${id.data} ${body.data.agrees ? 'verified' : 'refused'}`
    );
    return c.json({ status: body.data.agrees ? 'verified' : 'refused' });
  });

  return app;
}
