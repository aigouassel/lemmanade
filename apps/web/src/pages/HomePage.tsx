import { CheckIcon, DashIcon, PlusIcon, QuestionIcon, XIcon, type Icon } from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Label, Spinner, Text } from "@primer/react";
import { Link as RouterLink } from "react-router";
import { type Badge, QuizSummary, score } from "@lemmanade/shared";
import { useEffect, useState } from "react";
import { ApiError, apiGet } from "../api.ts";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { apiErrorMessage, BADGE_LABELS, DOMAIN_LABELS } from "../i18n/labels.ts";
import styles from "./HomePage.module.css";

type State = { kind: "loading" } | { kind: "error"; message: string } | { kind: "ok"; quizzes: QuizSummary[] };

const BADGE_STYLES: Record<Badge, { icon: Icon | null; className: string | undefined }> = {
  correct: { icon: CheckIcon, className: styles.correct },
  partial: { icon: DashIcon, className: styles.partial },
  incorrect: { icon: XIcon, className: styles.incorrect },
  ungraded: { icon: QuestionIcon, className: styles.ungraded },
  empty: { icon: null, className: styles.empty },
};

// `YYYY-MM-DD` dates are parsed as UTC midnight: format in UTC too, so the day doesn't shift.
const formatDate = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function HomePage() {
  const [state, setState] = useState<State>({ kind: "loading" });
  const [creationRequested, setCreationRequested] = useState(false);
  const { state: keyState } = useAnthropicKey();
  // Generating a quiz needs the user's key: without one, invite them to add it instead.
  const missingKey = keyState.kind === "ready" && !keyState.status.present;

  useEffect(() => {
    const controller = new AbortController();
    apiGet("/quizzes", controller.signal)
      // Validate the response with the shared schema: if the API drifts, it shows up here.
      .then((data) => setState({ kind: "ok", quizzes: QuizSummary.array().parse(data) }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message =
          err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";
        setState({ kind: "error", message });
      });
    return () => controller.abort();
  }, []);

  return (
    <>
      <section className={styles.hero}>
        <Heading as="h1" className={styles.heroTitle}>
          Prêt·e pour un lemme ?
        </Heading>
        <Text as="p" className={styles.heroSubtitle}>
          Trois questions, du L1 au M1, dans trois domaines différents. Tu réponds, Claude corrige.
        </Text>
        {missingKey ? (
          <Banner
            className={styles.heroFlash}
            title="Ajoute ta clé API Anthropic"
            description="Claude génère et corrige tes quiz avec ta propre clé. Elle est vérifiée et stockée chiffrée."
            primaryAction={
              <Banner.PrimaryAction as={RouterLink} to="/parametres">
                Ajouter ma clé
              </Banner.PrimaryAction>
            }
          />
        ) : (
          <Button
            variant="primary"
            size="large"
            leadingVisual={PlusIcon}
            disabled={keyState.kind !== "ready"}
            onClick={() => setCreationRequested(true)}
          >
            Nouveau quiz
          </Button>
        )}
        {creationRequested && (
          <Flash className={styles.heroFlash}>La génération par Claude arrive à la prochaine étape.</Flash>
        )}
      </section>

      <section aria-labelledby="registry-title">
        <Heading as="h2" id="registry-title" className={styles.sectionTitle}>
          Registre
        </Heading>

        {state.kind === "loading" && <Spinner size="medium" />}
        {state.kind === "error" && (
          <Banner variant="critical" title="Impossible de charger les quiz" description={state.message} />
        )}
        {state.kind === "ok" && <Registry quizzes={state.quizzes} />}
      </section>
    </>
  );
}

function Registry({ quizzes }: { quizzes: QuizSummary[] }) {
  if (quizzes.length === 0) {
    return <Text className={styles.muted}>Aucun quiz pour l'instant.</Text>;
  }

  const graded = quizzes.flatMap((q) => q.badges).filter((b) => b === "correct" || b === "partial" || b === "incorrect");

  return (
    <>
      <p className={styles.summary}>
        <strong>{quizzes.length}</strong> soirs · <strong>{graded.length}</strong> questions corrigées ·{" "}
        <strong>{graded.filter((b) => b === "correct").length}</strong> justes ·{" "}
        <strong>{graded.filter((b) => b === "partial").length}</strong> partielles
      </p>
      <ul className={styles.list}>
        {quizzes.map((q) => (
          <li key={q.id} className={styles.row}>
            <div className={styles.rowText}>
              <Text weight="semibold">{formatDate.format(new Date(q.date))}</Text>
              <div className={styles.domains}>
                {q.domains.map((d) => (
                  <Label key={d} variant="secondary">
                    {DOMAIN_LABELS[d]}
                  </Label>
                ))}
              </div>
            </div>
            <div className={styles.badges}>
              {q.badges.map((b, i) => (
                <QuestionBadge key={i} badge={b} position={i + 1} />
              ))}
              <Text className={styles.score}>{String(score(q.badges)).replace(".", ",")}/3</Text>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function QuestionBadge({ badge, position }: { badge: Badge; position: number }) {
  const { icon: BadgeIcon, className } = BADGE_STYLES[badge];
  const label = BADGE_LABELS[badge];
  return (
    <span
      className={`${styles.badge} ${className}`}
      title={`Q${position} : ${label}`}
      aria-label={`Question ${position} : ${label}`}
    >
      {BadgeIcon && <BadgeIcon size={12} />}
    </span>
  );
}
