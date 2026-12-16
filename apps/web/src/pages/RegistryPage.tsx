import {
  Banner,
  Button,
  GradeMark,
  Link,
  RegistryItem,
  RegistryList,
  RegistryRow,
  SectionTitle,
  Spinner,
  Tag,
  TextButton,
} from "@terramath/ui";
import { type QuizSummary, score } from "@terramath/sdk";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { FailureAction } from "../byok/FailureAction.tsx";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { criteriaFromParams } from "../quiz/customQuiz.ts";
import { NewQuizDialog } from "../quiz/NewQuizDialog.tsx";
import { useStudent } from "../student/useStudent.ts";
import {
  BADGE_LABELS,
  DOMAIN_LABELS,
  errorMessage,
  GENERATION_FAILURE_LABELS,
} from "../i18n/labels.ts";
import { domainTone } from "../quiz/domainColors.ts";
import { quizCost } from "../quiz/formatUsage.ts";
import { useRegistry } from "../quiz/useRegistry.ts";
import styles from "./RegistryPage.module.css";
import { shownBadge } from "../quiz/shownBadge.ts";

// `YYYY-MM-DD` dates are parsed as UTC midnight: format in UTC too, so the day doesn't shift.
const shortDate = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const dateWithYear = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "ven. 11 déc.", with the year only when it isn't this one. */
function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  const thisYear = date.getUTCFullYear() === new Date().getFullYear();
  return (thisYear ? shortDate : dateWithYear).format(date);
}

/** "1,5 / 3", or "— / 3" while no question is corrected yet. Narrow no-break spaces around the slash. */
function formatScore(quiz: Extract<QuizSummary, { status: "ready" }>): string {
  const corrected = quiz.badges.some((b) => b !== "ungraded");
  const value = corrected ? String(score(quiz.badges)).replace(".", ",") : "—";
  return `${value} / 3`;
}

/**
 * The signed-in user's quizzes, by day, and the "Nouveau quiz" button, which opens the custom
 * quiz form; discovery is offered beside it, set back: the "Quiz" tab of the exercises page (/quiz).
 */
export function QuizRegistry() {
  const {
    state,
    generating,
    startQuiz,
    removeQuiz: deleteQuiz,
  } = useRegistry();
  const [startError, setStartError] = useState<string | null>(null);
  // Each opening mounts a fresh form, which starts again from the profile.
  const [opened, setOpened] = useState(0);
  const [open, setOpen] = useState(false);
  const { state: studentState } = useStudent();
  const { state: keyState } = useAnthropicKey();
  // Generating a quiz needs the user's key: without one, invite them to add it instead.
  const missingKey = keyState.kind === "ready" && !keyState.status.present;
  const canStart = keyState.kind === "ready" && studentState.kind === "ready" && !missingKey && !generating;

  // `/quiz?domaine=…&niveau=…` (from a domain in focus) opens the form on those criteria, once
  // the page can start a quiz; closing the form takes them out of the address.
  const [params, setParams] = useSearchParams();
  const asked = criteriaFromParams(params);
  const askedKey = params.toString();
  useEffect(() => {
    if (!criteriaFromParams(new URLSearchParams(askedKey)) || !canStart) return;
    setOpened((n) => n + 1);
    setOpen(true);
  }, [askedKey, canStart]);

  const openForm = () => {
    setOpened((n) => n + 1);
    setOpen(true);
  };
  const closeForm = () => {
    setOpen(false);
    if (asked) setParams({}, { replace: true });
  };

  async function removeQuiz(id: string) {
    try {
      await deleteQuiz(id);
    } catch (err) {
      setStartError(errorMessage(err));
    }
  }

  return (
    <>
      {missingKey && (
        <Banner
          variant="warning"
          title="Ajoute ta clé API Anthropic."
          action={
            <Link href="/parametres/compte" tone="inherit">
              Ajouter ma clé
            </Link>
          }
        >
          Claude génère et corrige tes quiz avec ta propre clé. Elle est
          vérifiée et stockée chiffrée.
        </Banner>
      )}

      <div className={styles.start}>
        <Button
          variant="primary"
          block="narrow"
          leadingIcon={<Plus size={18} strokeWidth={1.75} aria-hidden="true" />}
          disabled={!canStart}
          onClick={openForm}
        >
          {generating ? "Quiz en préparation…" : "Nouveau quiz"}
        </Button>
        <p className={styles.discovery}>
          Ou feuillette un quiz déjà fait, tiré au hasard, sans Claude :{" "}
          <Link href="/decouverte">mode découverte</Link>.
        </p>
      </div>
      {startError && <Banner variant="critical">{startError}</Banner>}
      {studentState.kind === "ready" && (
        <NewQuizDialog
          key={opened}
          open={open}
          onClose={closeForm}
          student={studentState.student}
          initial={asked}
          // The new quiz appears as "generating"; the registry then polls until it is ready.
          onStart={startQuiz}
        />
      )}

      {state.kind === "loading" && (
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Chargement des quiz…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de charger les quiz.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ok" && <Totals quizzes={state.quizzes} />}
      {state.kind === "ok" && (
        <Registry
          quizzes={state.quizzes}
          missingKey={missingKey}
          onRemove={(id) => void removeQuiz(id)}
        />
      )}
    </>
  );
}

/** "12 soirs · 30 questions corrigées · 21 justes · 5 partielles": ready quizzes only. */
function Totals({ quizzes }: { quizzes: QuizSummary[] }) {
  const ready = quizzes.filter((q) => q.status === "ready");
  if (ready.length === 0) return null;
  const graded = ready
    .flatMap((q) => q.badges)
    .filter((b) => b === "correct" || b === "partial" || b === "incorrect" || b === "off_topic");
  const plural = (n: number, one: string, many: string) =>
    `${n} ${n > 1 ? many : one}`;
  return (
    <p className={styles.totals}>
      {[
        plural(ready.length, "soir", "soirs"),
        plural(graded.length, "question corrigée", "questions corrigées"),
        plural(graded.filter((b) => b === "correct").length, "juste", "justes"),
        plural(
          graded.filter((b) => b === "partial").length,
          "partielle",
          "partielles",
        ),
      ].join(" · ")}
    </p>
  );
}

function Registry({
  quizzes,
  missingKey,
  onRemove,
}: {
  quizzes: QuizSummary[];
  missingKey: boolean;
  onRemove: (id: string) => void;
}) {
  if (quizzes.length === 0) {
    return (
      <p className={styles.empty}>
        Aucun quiz pour l’instant.{" "}
        {missingKey
          ? "Une fois ta clé ajoutée, lance ton premier soir : trois questions, dans les domaines et aux niveaux de ton choix."
          : "Lance ton premier soir : trois questions, dans les domaines et aux niveaux de ton choix."}
      </p>
    );
  }

  // The API sends the quizzes newest first: the days come out in order, and so do a day's quizzes.
  const days = new Map<string, QuizSummary[]>();
  for (const q of quizzes) days.set(q.date, [...(days.get(q.date) ?? []), q]);
  return (
    <div className={styles.days}>
      {[...days].map(([day, dayQuizzes]) => {
        const label = formatDate(day);
        return (
          <section
            key={day}
            className={styles.day}
            aria-labelledby={`day-${day}`}
          >
            <SectionTitle id={`day-${day}`}>{label}</SectionTitle>
            <RegistryList label={`Quiz du ${label}`}>
              {dayQuizzes.map((q) => (
                <RegistryItem key={q.id}>
                  <Row quiz={q} onRemove={onRemove} />
                </RegistryItem>
              ))}
            </RegistryList>
          </section>
        );
      })}
    </div>
  );
}

function Row({
  quiz,
  onRemove,
}: {
  quiz: QuizSummary;
  onRemove: (id: string) => void;
}) {
  const title = quiz.title;

  switch (quiz.status) {
    case "generating":
      return (
        <RegistryRow
          status="generating"
          title={title}
          statusLabel="En préparation"
        />
      );
    case "failed":
      return (
        <RegistryRow
          status="failed"
          title={title}
          statusLabel="Échec"
          reason={
            <>
              {GENERATION_FAILURE_LABELS[quiz.failure]}{" "}
              <FailureAction failure={quiz.failure} />
            </>
          }
          actions={
            <TextButton tone="muted" onClick={() => onRemove(quiz.id)}>
              Retirer ce quiz
            </TextButton>
          }
        />
      );
    case "ready": {
      const cost = quizCost(quiz.usage, quiz.fromBank);
      return (
        <RegistryRow
          status="ready"
          title={title}
          href={`/quiz/${quiz.slug}`}
          score={formatScore(quiz)}
          cost={cost?.amount ?? ""}
          {...(cost ? { costDetail: cost.detail } : {})}
          tags={quiz.domains.map((d) => (
            <Tag key={d} tone={domainTone(d)}>
              {DOMAIN_LABELS[d]}
            </Tag>
          ))}
          grades={quiz.badges.map((b, i) => (
            <GradeMark
              key={i}
              grade={shownBadge(b)}
              label={`Question ${i + 1} : ${BADGE_LABELS[b]}`}
            />
          ))}
        />
      );
    }
  }
}
