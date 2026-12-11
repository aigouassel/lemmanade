import { CheckCircleIcon, PencilIcon, SparkleFillIcon, type Icon } from "@primer/octicons-react";
import { Button, Heading, Text } from "@primer/react";
import { Link as RouterLink } from "react-router";
import styles from "./LandingPage.module.css";

const ETAPES: { icon: Icon; titre: string; texte: string }[] = [
  { icon: SparkleFillIcon, titre: "Claude prépare", texte: "Trois questions courtes, du L1 au M1, dans trois domaines différents." },
  { icon: PencilIcon, titre: "Tu réponds", texte: "En texte libre, avec LaTeX et un aperçu en direct." },
  { icon: CheckCircleIcon, titre: "Claude corrige", texte: "Un verdict, une correction détaillée et des références pour aller plus loin." },
];

/** Page d'accueil des visiteurs non connectés. */
export function LandingPage() {
  return (
    <>
      <section className={styles.hero}>
        <Heading as="h1" className={styles.titre}>
          Trois questions, un soir, un lemme.
        </Heading>
        <Text as="p" className={styles.sousTitre}>
          Des quiz de maths courts et élégants pour garder la main. Pas de calcul fastidieux : des idées, des pièges
          classiques, et un professeur patient.
        </Text>
        <Button as={RouterLink} to="/connexion" variant="primary" size="large">
          Se connecter
        </Button>
      </section>

      <ol className={styles.etapes}>
        {ETAPES.map(({ icon: EtapeIcon, titre, texte }) => (
          <li key={titre} className={styles.etape}>
            <EtapeIcon size={24} className={styles.icone} />
            <Text weight="semibold">{titre}</Text>
            <Text className={styles.texte}>{texte}</Text>
          </li>
        ))}
      </ol>
    </>
  );
}
