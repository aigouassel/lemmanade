import { Page, PageTitle, Prose, SectionTitle } from "@lemmanade/ui";
import { useId } from "react";
// The single source: the page reads the repository's doc as is (Vite `?raw`), never a copy.
import lemonDoc from "../../../../docs/citron-mathematique.md?raw";
import { MathText } from "../math/MathText.tsx";
import { splitMarkdownSections } from "../math/markdownSections.ts";
import styles from "./LemonPage.module.css";

const DOC = splitMarkdownSections(lemonDoc);

/** "/citron", open to everyone: the mathematics behind the holed-lemon logo. */
export function LemonPage() {
  const idPrefix = useId();

  return (
    <Page className={styles.page}>
      <PageTitle>{DOC.title}</PageTitle>
      {DOC.intro && (
        <Prose>
          <MathText>{DOC.intro}</MathText>
        </Prose>
      )}
      {DOC.sections.map(({ heading, body }, index) => {
        const headingId = `${idPrefix}-section-${index}`;
        return (
          <section key={heading} aria-labelledby={headingId} className={styles.section}>
            <SectionTitle id={headingId}>{heading}</SectionTitle>
            <Prose>
              <MathText>{body}</MathText>
            </Prose>
          </section>
        );
      })}
    </Page>
  );
}
