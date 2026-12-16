import { Link, QuestionCard, Tag } from "@terramath/ui";
import type { Domain, Level } from "@terramath/sdk";
import { useState, type ReactNode } from "react";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { Md } from "../math/Md.tsx";
import { domainTone } from "./domainColors.ts";

/**
 * A question as a card (quiz page, discovery): its level and domain, the statement always
 * visible, and the rest (its solution) folded away under the chevron. Open by default.
 * With an `exerciseId`, a link leads to the question's own page, as an exercise.
 */
export function QuestionFrame({
  exerciseId,
  position,
  domain,
  level,
  statement,
  children,
}: {
  /** The question's id, for the link to /exercice/:id; none: no link. */
  exerciseId?: string;
  position: number;
  domain: Domain;
  level: Level;
  /** Markdown + LaTeX. */
  statement: string;
  /** What follows the statement: its solution. */
  children?: ReactNode;
}) {
  const [expanded, setExpanded] = useState(true);
  return (
    <QuestionCard
      title={`Question ${position}`}
      expanded={expanded}
      onExpandedChange={setExpanded}
      meta={
        <>
          <Tag>{LEVEL_LABELS[level]}</Tag>
          <Tag tone={domainTone(domain)}>{DOMAIN_LABELS[domain]}</Tag>
          {exerciseId && (
            <Link href={`/exercice/${exerciseId}`} variant="reference" aria-label={`Question ${position} : voir l’exercice`}>
              Voir l’exercice
            </Link>
          )}
        </>
      }
      statement={
        <Md>{statement}</Md>
      }
    >
      {children}
    </QuestionCard>
  );
}
