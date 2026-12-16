import {
  AnimatedLogo,
  Conversation,
  ConversationMessage,
  LinkButton,
  Page,
  PageTitle,
  SectionTitle,
  Tag,
} from "@terramath/ui";
import { ArrowDown } from "lucide-react";
import type { ReactNode } from "react";
import { MathText } from "../math/MathText.tsx";
import { Md } from "../math/Md.tsx";
import { domainTone } from "../quiz/domainColors.ts";
import { DOMAIN_LABELS } from "../i18n/labels.ts";
import styles from "./LandingPage.module.css";

const STEPS: { title: string; text: string; example: ReactNode }[] = [
  {
    title: "Explore",
    text: "Une carte de plus de 300 notions du L1 au M1, reliées par leurs prérequis.",
    example: (
      <div className={styles.path}>
        {(
          [
            ["Valeurs propres", "L1–L2"],
            ["Diagonalisation", "L1–L2"],
            ["Réduction de Jordan", "L3"],
          ] as const
        ).map(([notion, level], index) => (
          <div key={notion} className={styles.tags}>
            {index > 0 && (
              <ArrowDown
                size={14}
                strokeWidth={1.75}
                className={styles.arrow}
              />
            )}
            <span className={styles.notion}>{notion}</span>
            <Tag>{level}</Tag>
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Étudie",
    text: "Pour chaque notion, une fiche de cours et une fiche méthode, avec leurs pièges.",
    example: (
      <>
        <div className={styles.tags}>
          <Tag tone={domainTone("linear-algebra")}>
            {DOMAIN_LABELS["linear-algebra"]}
          </Tag>
          <Tag>Fiche méthode</Tag>
        </div>
        <Md tone="ink">
          {"Si $\\chi_A$ est scindé à racines simples, $A$ est diagonalisable."}
        </Md>
      </>
    ),
  },
  {
    title: "Entraîne-toi",
    text: "Des exercices avec leur corrigé, et Claude qui te guide sans te donner la réponse.",
    example: (
      <Conversation label="Exemple d’échange avec Claude">
        <ConversationMessage author="self" authorLabel="Toi">
          <MathText>{"Je bloque : comment montrer que $\\sum \\frac{1}{n \\ln n}$ diverge ?"}</MathText>
        </ConversationMessage>
        <ConversationMessage author="other" authorLabel="Claude">
          <MathText>{"Que peux-tu dire de $t \\mapsto \\frac{1}{t \\ln t}$ sur $[2, +\\infty[$ ?"}</MathText>
        </ConversationMessage>
      </Conversation>
    ),
  },
];

/** Home page for signed-out visitors. */
export function LandingPage() {
  return (
    <Page width="wide" className={styles.page}>
      <div className={styles.intro}>
        {/* Decoration behind the pitch: the logo building itself (hidden from screen readers). */}
        <div className={styles.decor}>
          <AnimatedLogo />
        </div>
        <div className={styles.hero}>
          <PageTitle size="hero">
            Étudier les maths, une notion à la fois.
          </PageTitle>
          <p className={styles.lede}>
            Du L1 au M1 : une carte des notions pour se repérer, des fiches pour
            revoir le cours et la méthode, des exercices et des quiz courts, et
            Claude pour te guider.
          </p>
        </div>
        <div className={styles.actions}>
          <LinkButton
            variant="primary"
            block="narrow"
            href="/connexion?inscription"
          >
            Créer un compte
          </LinkButton>
          <LinkButton block="narrow" href="/bibliotheque">
            Parcourir la bibliothèque
          </LinkButton>
          <LinkButton block="narrow" href="/decouverte">
            Mode découverte
          </LinkButton>
        </div>
        <p className={styles.note}>
          La carte et la bibliothèque sont libres d'accès. Les quiz utilisent ta
          propre clé Anthropic.
        </p>
      </div>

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
