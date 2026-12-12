import { AnimatedLogo, GradeMark, Link, LinkButton, Page, PageTitle, Prose, SectionTitle, Tag } from "@lemmanade/ui";
import type { ReactNode } from "react";
import { MathText } from "../math/MathText.tsx";
import { domainTone } from "../quiz/domainColors.ts";
import { DOMAIN_LABELS } from "../i18n/labels.ts";
import styles from "./LandingPage.module.css";

const STEPS: { title: string; text: string; example: ReactNode }[] = [
  {
    title: "Claude prépare",
    text: "Trois questions courtes, du L1 au M1, dans trois domaines différents.",
    example: (
      <div className={styles.levels}>
        {(
          [
            ["L1–L2", "real-analysis"],
            ["L3", "linear-algebra"],
            ["M1", "probability"],
          ] as const
        ).map(([level, domain]) => (
          <div key={level} className={styles.tags}>
            <Tag>{level}</Tag>
            <Tag tone={domainTone(domain)}>{DOMAIN_LABELS[domain]}</Tag>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Tu réponds",
    text: "En texte libre, avec LaTeX et un aperçu en direct.",
    example: (
      <>
        <Prose tone="ink">
          <MathText>{"Par symétrie, $I = \\frac{\\pi}{8}\\ln 2$."}</MathText>
        </Prose>
        <code className={styles.source}>{"$I = \\frac{\\pi}{8}\\ln 2$"}</code>
      </>
    ),
  },
  {
    title: "Claude corrige",
    text: "Un verdict, une correction détaillée et des références pour aller plus loin.",
    example: (
      <div className={styles.grading}>
        <GradeMark grade="correct" label="Juste" size="sm" showLabel />
        <Prose tone="verdict">Juste, et joliment justifié.</Prose>
      </div>
    ),
  },
];

/** Home page for signed-out visitors. */
export function LandingPage() {
  return (
    <Page width="wide" className={styles.page}>
      {/* Decoration behind the pitch: the logo building itself (hidden from screen readers). */}
      <div className={styles.decor}>
        <AnimatedLogo />
      </div>
      <div className={styles.hero}>
        <PageTitle size="hero">Un zeste de maths, le soir.</PageTitle>
        <p className={styles.lede}>
          Trois questions allant du L1 au M1. Claude les prépare, tu réponds, et il corrige comme un
          professeur.
        </p>
      </div>
      <div className={styles.actions}>
        <LinkButton variant="primary" block="narrow" href="/connexion?inscription">
          Créer un compte
        </LinkButton>
        <LinkButton block="narrow" href="/decouverte">
          Mode découverte
        </LinkButton>
      </div>
      <p className={styles.why}>
        Pourquoi un citron ? <Link href="/citron">Les maths derrière le logo</Link>.
      </p>

      <ol className={styles.steps}>
        {STEPS.map(({ title, text, example }, index) => (
          <li key={title} className={styles.step}>
            <div className={styles.stepTitle}>
              <span className={styles.number} aria-hidden="true">
                {index + 1}.
              </span>
              <SectionTitle>{title}</SectionTitle>
            </div>
            <p className={styles.text}>{text}</p>
            <div className={styles.example} aria-hidden="true">
              {example}
            </div>
          </li>
        ))}
      </ol>
    </Page>
  );
}
