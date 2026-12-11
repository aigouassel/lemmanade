import { CheckIcon, DashIcon, PlusIcon, QuestionIcon, XIcon, type Icon } from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Label, Spinner, Text } from "@primer/react";
import { type Pastille, QuizResume, score } from "@lemmanade/shared";
import { useEffect, useState } from "react";
import styles from "./HomePage.module.css";

type Etat =
  | { kind: "chargement" }
  | { kind: "erreur"; message: string }
  | { kind: "ok"; quiz: QuizResume[] };

const PASTILLES: Record<Pastille, { icon: Icon | null; label: string; className: string | undefined }> = {
  juste: { icon: CheckIcon, label: "juste", className: styles.juste },
  partiel: { icon: DashIcon, label: "partiel", className: styles.partiel },
  faux: { icon: XIcon, label: "faux", className: styles.faux },
  "non-corrigee": { icon: QuestionIcon, label: "non corrigée", className: styles.nonCorrigee },
  vide: { icon: null, label: "pas de réponse", className: styles.vide },
};

// Les dates `AAAA-MM-JJ` sont parsées en minuit UTC : on formate aussi en UTC pour ne pas décaler d'un jour.
const formatDate = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export function HomePage() {
  const [etat, setEtat] = useState<Etat>({ kind: "chargement" });
  const [creationDemandee, setCreationDemandee] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/quizzes", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      // On valide la réponse avec le schéma partagé : si l'API dérive, on le voit ici.
      .then((data) => setEtat({ kind: "ok", quiz: QuizResume.array().parse(data) }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setEtat({ kind: "erreur", message: err instanceof Error ? err.message : String(err) });
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <section className={styles.hero}>
        <Heading as="h1" className={styles.heroTitle}>
          Trois questions, un soir, un lemme.
        </Heading>
        <Text as="p" className={styles.heroSubtitle}>
          Des quiz de maths courts et élégants, du niveau L1 au M1. Tu réponds, Claude corrige.
        </Text>
        <Button variant="primary" size="large" leadingVisual={PlusIcon} onClick={() => setCreationDemandee(true)}>
          Nouveau quiz
        </Button>
        {creationDemandee && (
          <Flash className={styles.heroFlash}>La génération par Claude arrive à la prochaine étape.</Flash>
        )}
      </section>

      <section aria-labelledby="registre-titre">
        <Heading as="h2" id="registre-titre" className={styles.sectionTitle}>
          Registre
        </Heading>

        {etat.kind === "chargement" && <Spinner size="medium" />}
        {etat.kind === "erreur" && (
          <Banner variant="critical" title="API injoignable" description={`Impossible de charger les quiz (${etat.message}).`} />
        )}
        {etat.kind === "ok" && <Registre quiz={etat.quiz} />}
      </section>
    </>
  );
}

function Registre({ quiz }: { quiz: QuizResume[] }) {
  if (quiz.length === 0) {
    return <Text className={styles.muted}>Aucun quiz pour l'instant.</Text>;
  }

  const toutes = quiz.flatMap((q) => q.pastilles);
  const corrigees = toutes.filter((p) => p === "juste" || p === "partiel" || p === "faux");

  return (
    <>
      <p className={styles.bilan}>
        <strong>{quiz.length}</strong> soirs · <strong>{corrigees.length}</strong> questions corrigées ·{" "}
        <strong>{corrigees.filter((p) => p === "juste").length}</strong> justes ·{" "}
        <strong>{corrigees.filter((p) => p === "partiel").length}</strong> partielles
      </p>
      <ul className={styles.liste}>
        {quiz.map((q) => (
          <li key={q.id} className={styles.ligne}>
            <div className={styles.ligneTexte}>
              <Text weight="semibold">{formatDate.format(new Date(q.date))}</Text>
              <div className={styles.domaines}>
                {q.domaines.map((d) => (
                  <Label key={d} variant="secondary">
                    {d}
                  </Label>
                ))}
              </div>
            </div>
            <div className={styles.pastilles}>
              {q.pastilles.map((p, i) => (
                <PastilleBadge key={i} pastille={p} numero={i + 1} />
              ))}
              <Text className={styles.score}>{String(score(q.pastilles)).replace(".", ",")}/3</Text>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function PastilleBadge({ pastille, numero }: { pastille: Pastille; numero: number }) {
  const { icon: PastilleIcon, label, className } = PASTILLES[pastille];
  return (
    <span className={`${styles.pastille} ${className}`} title={`Q${numero} : ${label}`} aria-label={`Question ${numero} : ${label}`}>
      {PastilleIcon && <PastilleIcon size={12} />}
    </span>
  );
}
