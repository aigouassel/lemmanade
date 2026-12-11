import {
  AlertIcon,
  CheckIcon,
  DashIcon,
  LinkExternalIcon,
  PlusIcon,
  QuestionIcon,
  XIcon,
  type Icon,
} from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Label, Link, Spinner, Text } from "@primer/react";
import { Link as RouterLink } from "react-router";
import { type Badge, type GenerationFailure, type QuizSummary, score } from "@lemmanade/shared";
import type { ReactNode } from "react";
import { useState } from "react";
import { ApiError, apiRequest } from "../api.ts";
import { CONSOLE_BILLING_URL } from "../byok/console.ts";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { apiErrorMessage, BADGE_LABELS, DOMAIN_LABELS, GENERATION_FAILURE_LABELS } from "../i18n/labels.ts";
import { formatCost, formatUsageDetail } from "../quiz/formatUsage.ts";
import { useRegistry } from "../quiz/useRegistry.ts";
import styles from "./HomePage.module.css";

/** What the user can do about a failure, when there is something to do besides retrying. */
const FAILURE_ACTIONS: Partial<Record<GenerationFailure, ReactNode>> = {
  insufficient_credit: (
    <Button as="a" size="small" href={CONSOLE_BILLING_URL} target="_blank" rel="noreferrer" trailingVisual={LinkExternalIcon}>
      Ajouter du crédit
    </Button>
  ),
  key_rejected: (
    <Button as={RouterLink} size="small" to="/parametres">
      Remplacer ma clé
    </Button>
  ),
};

const errorMessage = (err: unknown) =>
  err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";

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
  const { state, refresh, generating } = useRegistry();
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const { state: keyState } = useAnthropicKey();
  // Generating a quiz needs the user's key: without one, invite them to add it instead.
  const missingKey = keyState.kind === "ready" && !keyState.status.present;

  async function startQuiz() {
    setStarting(true);
    setStartError(null);
    try {
      await apiRequest("POST", "/quizzes");
      // The new quiz appears as "generating"; the registry then polls until it is ready.
      await refresh();
    } catch (err) {
      setStartError(errorMessage(err));
    } finally {
      setStarting(false);
    }
  }

  async function removeQuiz(id: string) {
    try {
      await apiRequest("DELETE", `/quizzes/${id}`);
      await refresh();
    } catch (err) {
      setStartError(errorMessage(err));
    }
  }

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
            loading={starting}
            disabled={keyState.kind !== "ready" || generating}
            onClick={() => void startQuiz()}
          >
            {generating ? "Quiz en préparation…" : "Nouveau quiz"}
          </Button>
        )}
        {startError && (
          <Flash variant="danger" className={styles.heroFlash}>
            {startError}
          </Flash>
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
        {state.kind === "ok" && <Registry quizzes={state.quizzes} onRemove={(id) => void removeQuiz(id)} />}
      </section>
    </>
  );
}

function Registry({ quizzes, onRemove }: { quizzes: QuizSummary[]; onRemove: (id: string) => void }) {
  if (quizzes.length === 0) {
    return <Text className={styles.muted}>Aucun quiz pour l'instant.</Text>;
  }

  // The tally only counts quizzes that have questions.
  const ready = quizzes.filter((q) => q.status === "ready");
  const graded = ready.flatMap((q) => q.badges).filter((b) => b === "correct" || b === "partial" || b === "incorrect");

  return (
    <>
      <p className={styles.summary}>
        <strong>{ready.length}</strong> soirs · <strong>{graded.length}</strong> questions corrigées ·{" "}
        <strong>{graded.filter((b) => b === "correct").length}</strong> justes ·{" "}
        <strong>{graded.filter((b) => b === "partial").length}</strong> partielles
      </p>
      <ul className={styles.list}>
        {quizzes.map((q) => (
          <li key={q.id} className={styles.row}>
            <RegistryRow quiz={q} onRemove={onRemove} />
          </li>
        ))}
      </ul>
    </>
  );
}

function RegistryRow({ quiz, onRemove }: { quiz: QuizSummary; onRemove: (id: string) => void }) {
  const usage = quiz.status === "generating" ? null : quiz.usage;
  const dateText = formatDate.format(new Date(quiz.date));
  const date = (
    <span className={styles.rowHeading}>
      {quiz.status === "ready" ? (
        // Only a ready quiz has a page to open.
        <Link as={RouterLink} to={`/quiz/${quiz.id}`} className={styles.rowLink}>
          {dateText}
        </Link>
      ) : (
        <Text weight="semibold">{dateText}</Text>
      )}
      {usage && (
        <span className={styles.cost} title={formatUsageDetail(usage)} aria-label={formatUsageDetail(usage)}>
          {formatCost(usage)}
        </span>
      )}
    </span>
  );

  switch (quiz.status) {
    case "generating":
      return (
        <div className={styles.rowText}>
          {date}
          <span className={styles.status}>
            <Spinner size="small" srText={null} />
            Claude prépare ce quiz, puis le vérifie : compte une à trois minutes.
          </span>
        </div>
      );
    case "failed":
      return (
        <>
          <div className={styles.rowText}>
            {date}
            <span className={`${styles.status} ${styles.failed}`}>
              <AlertIcon size={16} />
              {GENERATION_FAILURE_LABELS[quiz.failure]}
            </span>
          </div>
          <div className={styles.rowActions}>
            {FAILURE_ACTIONS[quiz.failure]}
            <Button size="small" onClick={() => onRemove(quiz.id)}>
              Retirer
            </Button>
          </div>
        </>
      );
    case "ready":
      return (
        <>
          <div className={styles.rowText}>
            {date}
            <div className={styles.domains}>
              {quiz.domains.map((d) => (
                <Label key={d} variant="secondary">
                  {DOMAIN_LABELS[d]}
                </Label>
              ))}
            </div>
          </div>
          <div className={styles.badges}>
            {quiz.badges.map((b, i) => (
              <QuestionBadge key={i} badge={b} position={i + 1} />
            ))}
            <Text className={styles.score}>{String(score(quiz.badges)).replace(".", ",")}/3</Text>
          </div>
        </>
      );
  }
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
