/** A question's link to one of its notions, as read on the source branch: the notion by slug. */
export type SourceLink = { questionId: string; slug: string };

/** What the target branch already holds, as far as the copy of notion links goes. */
export type TargetState = {
  /** The ids of the questions on the target. */
  questions: ReadonlySet<string>;
  /** The ids of the questions that have at least one notion on the target. */
  linked: ReadonlySet<string>;
  /** The target's notions: slug → id (ids differ from one branch to the other). */
  notions: ReadonlyMap<string, string>;
};

export type LinksToCopy =
  | { ok: true; links: { questionId: string; notionId: string }[] }
  | { ok: false; unknownSlugs: string[] };

/**
 * Which notion links of the source go to the target: those of a question present on the target
 * under the same id and without any notion there yet. A question already linked on the target
 * keeps its links, whoever wrote them (the notion files or the workshop). A notion found by slug
 * only: when one is missing on the target, nothing is copied and the slugs are named.
 */
export function linksToCopy(source: readonly SourceLink[], target: TargetState): LinksToCopy {
  const wanted = source.filter((l) => target.questions.has(l.questionId) && !target.linked.has(l.questionId));
  const unknownSlugs = [...new Set(wanted.filter((l) => !target.notions.has(l.slug)).map((l) => l.slug))].sort();
  if (unknownSlugs.length > 0) return { ok: false, unknownSlugs };
  const links = wanted.flatMap((l) => {
    const notionId = target.notions.get(l.slug);
    return notionId ? [{ questionId: l.questionId, notionId }] : [];
  });
  return { ok: true, links };
}
