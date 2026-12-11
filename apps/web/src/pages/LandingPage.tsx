import { CheckCircleIcon, PencilIcon, SparkleFillIcon, type Icon } from "@primer/octicons-react";
import { Button, Heading, Text } from "@primer/react";
import { Link as RouterLink } from "react-router";
import styles from "./LandingPage.module.css";

const STEPS: { icon: Icon; title: string; text: string }[] = [
  { icon: SparkleFillIcon, title: "Claude prépare", text: "Trois questions courtes, du L1 au M1, dans trois domaines différents." },
  { icon: PencilIcon, title: "Tu réponds", text: "En texte libre, avec LaTeX et un aperçu en direct." },
  { icon: CheckCircleIcon, title: "Claude corrige", text: "Un verdict, une correction détaillée et des références pour aller plus loin." },
];

/** Home page for signed-out visitors. */
export function LandingPage() {
  return (
    <>
      <section className={styles.hero}>
        <Heading as="h1" className={styles.title}>
          Trois questions, un soir, un lemme.
        </Heading>
        <Text as="p" className={styles.subtitle}>
          Des quiz de maths courts et élégants pour garder la main. Pas de calcul fastidieux : des idées, des pièges
          classiques, et un professeur patient.
        </Text>
        <div className={styles.actions}>
          <Button as={RouterLink} to="/connexion" variant="primary" size="large">
            Se connecter
          </Button>
          <Button as={RouterLink} to="/decouverte" size="large">
            Essayer sans compte
          </Button>
        </div>
      </section>

      <ol className={styles.steps}>
        {STEPS.map(({ icon: StepIcon, title, text }) => (
          <li key={title} className={styles.step}>
            <StepIcon size={24} className={styles.icon} />
            <Text weight="semibold">{title}</Text>
            <Text className={styles.text}>{text}</Text>
          </li>
        ))}
      </ol>
    </>
  );
}
