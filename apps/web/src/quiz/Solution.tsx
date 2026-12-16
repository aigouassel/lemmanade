import { ReferenceList, SolutionBox } from "@terramath/ui";
import type { Reveal } from "@terramath/sdk";
import { useState } from "react";
import { Md } from "../math/Md.tsx";
import styles from "./Solution.module.css";

/**
 * The reference solution, then "Pour aller plus loin". It comes with the question: folded by
 * default, so trying first stays the reader's choice; the page of an exercise shows it open (`open`).
 */
export function Solution({ reveal, open = false }: { reveal: Reveal; open?: boolean }) {
  const [expanded, setExpanded] = useState(open);

  return (
    <>
      <SolutionBox title="Solution de référence" expanded={expanded} onExpandedChange={setExpanded}>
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
