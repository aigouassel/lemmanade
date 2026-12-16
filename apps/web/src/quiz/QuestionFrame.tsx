import { GradeMark, Link, QuestionCard, Tag, type Grade } from "@terramath/ui";
import type { Domain, Level } from "@terramath/sdk";
import { useState, type ReactNode } from "react";
import { BADGE_LABELS, DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { Md } from "../math/Md.tsx";
import { domainTone } from "./domainColors.ts";

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "Partiel", "Non corrigée": a badge's label at the start of a line. */
export const badgeLabel = (badge: Grade) => capitalize(BADGE_LABELS[badge]);

/**
 * A question as a card (quiz page, discovery): its grade (when there is one), level and domain,
 * the statement always visible, and the rest folded away under the chevron.
 * Open by default; folded, the `summary` line stands in for the body.
 * With an `exerciseId`, a link leads to the question's own page, as an exercise.
 */
export function QuestionFrame({
  exerciseId,
  position,
  domain,
  level,
  statement,
  badge,
  summary,
  children,
}: {
  /** The question's id, for the link to /exercice/:id; none: no link. */
  exerciseId?: string;
  position: number;
  domain: Domain;
  level: Level;
  /** Markdown + LaTeX. */
  statement: string;
  /** The question's grade; none in discovery mode. */
  badge?: Grade;
  summary?: ReactNode;
  /** The answer area; none for a read-only statement. */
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
          {badge && <GradeMark grade={badge} label={badgeLabel(badge)} showLabel size="sm" />}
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
      summary={summary}
    >
      {children}
    </QuestionCard>
  );
}
