import { GradeMark, Prose, QuestionCard, Tag, type Grade } from "@lemmanade/ui";
import type { Domain, Level } from "@lemmanade/shared";
import { useState, type ReactNode } from "react";
import { BADGE_LABELS, DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { MathText } from "../math/MathText.tsx";
import { domainTone } from "./domainColors.ts";

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "Partiel", "Non corrigée": a badge's label at the start of a line. */
export const badgeLabel = (badge: Grade) => capitalize(BADGE_LABELS[badge]);

/**
 * A question as a card (quiz page, discovery): its grade (when there is one), level and domain,
 * the statement always visible, and the rest folded away under the chevron.
 * Open by default; folded, the `summary` line stands in for the body.
 */
export function QuestionFrame({
  position,
  domain,
  level,
  statement,
  badge,
  summary,
  children,
}: {
  position: number;
  domain: Domain;
  level: Level;
  /** Markdown + LaTeX. */
  statement: string;
  /** The question's grade; none in discovery mode. */
  badge?: Grade;
  summary?: ReactNode;
  children: ReactNode;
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
        </>
      }
      statement={
        <Prose>
          <MathText>{statement}</MathText>
        </Prose>
      }
      summary={summary}
    >
      {children}
    </QuestionCard>
  );
}
