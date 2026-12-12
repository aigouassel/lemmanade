import { ReferenceList, SolutionBox } from "@lemmanade/ui";
import type { Reveal } from "@lemmanade/shared";
import { useState } from "react";
import { Md } from "../math/Md.tsx";
import styles from "./Solution.module.css";

/**
 * The reference solution, then "Pour aller plus loin". The API only sends it once the question
 * has been answered: until then, the box is locked and says why.
 * Folded by default on the quiz page; discovery mode shows it open at once (`open`).
 */
export function Solution({
  reveal,
  open = false,
  lockedText = "La solution s’affiche une fois ta réponse enregistrée.",
}: {
  reveal: Reveal | null;
  open?: boolean;
  lockedText?: string;
}) {
  const [expanded, setExpanded] = useState(open);

  if (!reveal) return <SolutionBox title="Solution de référence" locked lockedText={lockedText} />;

  return (
    <>
      <SolutionBox
        title="Solution de référence"
        expanded={expanded}
        onExpandedChange={setExpanded}
      >
        <Md className={styles.answer}>{reveal.solution}</Md>
        <Md>{reveal.explanation}</Md>
      </SolutionBox>
      {expanded && reveal.references.length > 0 && (
        <ReferenceList
          title="Pour aller plus loin"
          references={reveal.references.map((r) => ({
            title: r.title,
            url: r.url,
            note: r.note ? `${r.source} — ${r.note}` : r.source,
          }))}
        />
      )}
    </>
  );
}
