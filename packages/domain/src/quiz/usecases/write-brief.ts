import type { WorkshopRepository } from "../repositories/workshop-repository.ts";
import type { BankCell, Brief, CellCoverage } from "../types.ts";

/** How many questions may await their check at once: beyond it, the workshop accepts nothing. */
export const MAX_PENDING = 12;
/** How many cells a brief details: enough to choose from, few enough to read every statement. */
export const BRIEF_CELLS = 6;

/** The cells of the curriculum, thinnest first; ties are drawn at random. */
export function thinnestCells(coverage: CellCoverage[], random: () => number = Math.random): CellCoverage[] {
  return coverage
    .map((cell) => ({ cell, tiebreak: random() }))
    .sort((a, b) => a.cell.verified + a.cell.pending - (b.cell.verified + b.cell.pending) || a.tiebreak - b.tiebreak)
    .map(({ cell }) => cell);
}

/**
 * What the writing task reads before writing: the room left, the coverage of the bank, and for
 * the thinnest cells their notions and every statement already there. The writer judges from
 * those statements that it is not writing the same question again in other words.
 */
export async function writeBrief(workshop: WorkshopRepository, random: () => number = Math.random): Promise<Brief> {
  const [coverage, pending] = await Promise.all([workshop.coverage(), workshop.countPending()]);
  const thinnest: BankCell[] = thinnestCells(coverage, random)
    .slice(0, BRIEF_CELLS)
    .map(({ level, domain }) => ({ level, domain }));
  const [notions, statements] = await Promise.all([workshop.notionsOf(thinnest), workshop.statementsOf(thinnest)]);
  return {
    room: Math.max(0, MAX_PENDING - pending),
    coverage,
    thinnest,
    // Notions nobody has written about come first.
    notions: [...notions].sort((a, b) => a.questions - b.questions || a.slug.localeCompare(b.slug)),
    statements,
  };
}
