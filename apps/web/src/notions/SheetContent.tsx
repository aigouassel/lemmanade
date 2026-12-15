import type { CourseSheetContent, MethodSheetContent } from "@terramath/sdk";
import { Banner, Proof, Section, Spinner, Statement } from "@terramath/ui";
import { Md } from "../math/Md.tsx";
import { useSheet } from "./useSheet.ts";
import styles from "./SheetContent.module.css";

/**
 * A sheet of the bank, read on its notion's page: a course or a method. It loads on its own,
 * so the page around it (title, links in the graph) shows at once.
 */
export function SheetContent({ id }: { id: string }) {
  const state = useSheet(id);
  if (state.kind === "loading") {
    return (
      <div className={styles.status} role="status" aria-label="Chargement de la fiche">
        <Spinner size={24} />
      </div>
    );
  }
  if (state.kind !== "ok") {
    return (
      <Banner variant="critical" title="La fiche n'a pas pu être chargée.">
        {state.kind === "error" ? state.message : "Elle n'existe plus."}
      </Banner>
    );
  }
  const sheet = state.data;
  return sheet.kind === "course" ? <Course content={sheet.content} /> : <Method content={sheet.content} />;
}

function Course({ content }: { content: CourseSheetContent }) {
  return (
    <>
      <Md>{content.intro}</Md>
      <Section variant="study" title="Définitions">
        {content.definitions.map((d) => (
          <Statement key={d.term}>
            <Md>{`**${d.term}.** ${d.statement}`}</Md>
          </Statement>
        ))}
      </Section>
      {content.theorems.length > 0 && (
        <Section variant="study" title="Théorèmes">
          {content.theorems.map((t) => (
            <div key={t.name} className={styles.block}>
              <Statement>
                <Md>{`**${t.name}.** ${t.statement}`}</Md>
              </Statement>
              {t.proofIdea && (
                <Proof title="Idée de la preuve" label={`Idée de la preuve : ${t.name}`}>
                  <Md>{t.proofIdea}</Md>
                </Proof>
              )}
            </div>
          ))}
        </Section>
      )}
      {content.examples.length > 0 && (
        <Section variant="study" title="Exemples">
          {content.examples.map((e) => (
            <div key={e.statement} className={styles.block}>
              <Md>{`**${e.statement}**`}</Md>
              <Md>{e.explanation}</Md>
            </div>
          ))}
        </Section>
      )}
    </>
  );
}

function Method({ content }: { content: MethodSheetContent }) {
  return (
    <>
      <Md>{content.goal}</Md>
      <Section variant="study" title="Quand l'utiliser">
        <Md>{content.whenToUse}</Md>
      </Section>
      <Section variant="study" title="Les étapes">
        <ol className={styles.steps}>
          {content.steps.map((s, i) => (
            <li key={s.title}>
              <Md>{`**${i + 1}. ${s.title}.** ${s.detail}`}</Md>
            </li>
          ))}
        </ol>
      </Section>
      {content.pitfalls.length > 0 && (
        <Section variant="study" title="Les pièges">
          {content.pitfalls.map((p) => (
            <div key={p.statement} className={styles.block}>
              <Md>{`**${p.statement}**`}</Md>
              {p.counterexample && <Md>{`*Contre-exemple.* ${p.counterexample}`}</Md>}
            </div>
          ))}
        </Section>
      )}
      <Section variant="study" title="Exemple traité">
        <Statement>
          <Md>{content.workedExample.statement}</Md>
        </Statement>
        <Proof title="Solution" label="Solution de l'exemple traité">
          <Md>{content.workedExample.solution}</Md>
        </Proof>
      </Section>
    </>
  );
}
