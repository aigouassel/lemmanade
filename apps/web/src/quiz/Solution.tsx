import { ReferenceList, SolutionBox } from "@terramath/ui";
import type { Reveal } from "@terramath/sdk";
import { useState } from "react";
import { Md } from "../math/Md.tsx";
import styles from "./Solution.module.css";

/**
 * The reference solution, folded by default so that trying first stays the reader's choice,
 * then "Pour aller plus loin" once it is unfolded. `withReferences={false}` leaves the readings
 * out, for a page that shows them in a section of their own (the page of an exercise).
 */
export function Solution({ reveal, withReferences = true }: { reveal: Reveal; withReferences?: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <SolutionBox title="Solution de référence" expanded={expanded} onExpandedChange={setExpanded}>
        <Md className={styles.answer}>{reveal.solution}</Md>
        <Md>{reveal.explanation}</Md>
      </SolutionBox>
      {withReferences && expanded && <References reveal={reveal} />}
    </>
  );
}

/**
 * The readings of a solution, "Pour aller plus loin": under it, in its card (`card`), or as a
 * section of the page, peer of the others (`page`). Nothing when there are none.
 */
export function References({ reveal, placement = "card" }: { reveal: Reveal; placement?: "card" | "page" }) {
  if (reveal.references.length === 0) return null;
  return (
    <ReferenceList
      title="Pour aller plus loin"
      placement={placement}
      {...(placement === "page" && { headingLevel: 2 as const })}
      references={reveal.references.map((r) => ({
        title: r.title,
        url: r.url,
        note: r.note ? `${r.source} — ${r.note}` : r.source,
      }))}
    />
  );
}
