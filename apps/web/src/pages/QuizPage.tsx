import { ArrowLeftIcon, LinkExternalIcon, LockIcon } from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Label, Link, Spinner, Text, Textarea } from "@primer/react";
import type { Grade, QuestionDetail, Reveal } from "@lemmanade/shared";
import { useState } from "react";
import { Link as RouterLink, useParams } from "react-router";
import { FailureAction } from "../byok/FailureAction.tsx";
import { domainLabelVariant } from "../quiz/domainColors.ts";
import { BADGE_LABELS, DOMAIN_LABELS, GRADING_FAILURE_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { MathText } from "../math/MathText.tsx";
import { quizCost } from "../quiz/formatUsage.ts";
import { quizErrorMessage, useQuiz } from "../quiz/useQuiz.ts";
import styles from "./QuizPage.module.css";

// `YYYY-MM-DD` dates are parsed as UTC midnight: format in UTC too, so the day doesn't shift.
const formatDate = new Intl.DateTimeFormat("fr-FR", { dateStyle: "full", timeZone: "UTC" });
const formatSavedAt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });

const GRADE_STYLES: Record<Grade, string | undefined> = {
  correct: styles.correct,
  partial: styles.partial,
  incorrect: styles.incorrect,
};

export function QuizPage() {
  const { id = "" } = useParams();
  const { state, saveAnswer, requestGrading } = useQuiz(id);
  const cost = state.kind === "ok" ? quizCost(state.quiz.usage, state.quiz.fromBank) : null;

  return (
    <article className={styles.page} data-layout="wide">
      <Link as={RouterLink} to="/" className={styles.back}>
        <ArrowLeftIcon size={16} /> Registre
      </Link>

      {state.kind === "loading" && <Spinner size="medium" />}
      {state.kind === "error" && <Banner variant="critical" title="Impossible d'ouvrir ce quiz" description={state.message} />}
      {state.kind === "ok" && (
        <>
          <header className={styles.header}>
            <Heading as="h1" className={styles.title}>
              Quiz du {formatDate.format(new Date(state.quiz.date))}
            </Heading>
            {cost && (
              <Text as="p" className={styles.muted}>
                Coût : <span className={styles.mono}>{cost.amount}</span>
                <span className={styles.usageDetail}> — {cost.detail}</span>
              </Text>
            )}
          </header>
          {state.quiz.questions.map((q) => (
            <QuestionCard
              key={q.position}
              question={q}
              onSave={(content) => saveAnswer(q.position, content)}
              onGrade={() => requestGrading(q.position)}
            />
          ))}
        </>
      )}
    </article>
  );
}

type AnswerActions = { onSave: (content: string) => Promise<void>; onGrade: () => Promise<void> };

function QuestionCard({ question, onSave, onGrade }: { question: QuestionDetail } & AnswerActions) {
  const headingId = `question-${question.position}`;
  return (
    <section className={styles.card} aria-labelledby={headingId}>
      <header className={styles.cardHeader}>
        <Heading as="h2" id={headingId} className={styles.cardTitle}>
          Question {question.position}
        </Heading>
        <Label variant={domainLabelVariant(question.domain)}>{DOMAIN_LABELS[question.domain]}</Label>
        <Label variant="secondary">{LEVEL_LABELS[question.level]}</Label>
      </header>
      <div className={styles.cardBody}>
        <MathText className={styles.statement}>{question.statement}</MathText>
        <AnswerEditor question={question} onSave={onSave} onGrade={onGrade} />
        {question.answer?.grading && <GradingBlock grading={question.answer.grading} />}
        <SolutionBlock reveal={question.reveal} />
      </div>
    </section>
  );
}

function AnswerEditor({ question, onSave, onGrade }: { question: QuestionDetail } & AnswerActions) {
  const answer = question.answer;
  const saved = answer?.content ?? "";
  const [draft, setDraft] = useState(saved);
  const [busy, setBusy] = useState<"saving" | "grading" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const textareaId = `answer-${question.position}`;
  const dirty = draft.trim() !== saved;
  // One correction per version of the answer: offered once saved, unchanged and not graded.
  const gradable = answer !== null && !dirty && answer.grading === null && answer.gradingStatus !== "grading";

  async function run(kind: "saving" | "grading", action: () => Promise<void>) {
    setBusy(kind);
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(quizErrorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className={styles.answer}>
      <label htmlFor={textareaId} className={styles.answerLabel}>
        Ta réponse
      </label>
      <Textarea
        id={textareaId}
        block
        rows={5}
        resize="vertical"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Écris ta réponse. Formules entre $…$ (en ligne) ou $$…$$ (centrées)."
        className={styles.answerInput}
      />
      {draft.trim() !== "" && (
        <div className={styles.preview} aria-label="Aperçu de ta réponse">
          <span className={styles.previewLabel}>Aperçu</span>
          <MathText>{draft}</MathText>
        </div>
      )}
      <div className={styles.answerActions}>
        <Button
          variant={gradable ? "default" : "primary"}
          loading={busy === "saving"}
          disabled={!dirty || draft.trim() === "" || busy !== null}
          onClick={() => void run("saving", () => onSave(draft))}
        >
          Enregistrer
        </Button>
        {gradable && (
          <Button
            variant="primary"
            loading={busy === "grading"}
            disabled={busy !== null}
            onClick={() => void run("grading", onGrade)}
          >
            {answer.gradingStatus === "failed" ? "Relancer la correction" : "Faire corriger"}
          </Button>
        )}
        <Text className={styles.muted}>
          {dirty ? "Modifications non enregistrées." : answer && `Enregistrée le ${formatSavedAt.format(new Date(answer.updatedAt))}.`}
        </Text>
      </div>
      {!dirty && answer?.gradingStatus === "grading" && (
        <p className={styles.gradingNow} role="status">
          <Spinner size="small" /> Claude corrige ta réponse : compte de dix secondes à une minute.
        </p>
      )}
      {!dirty && answer?.gradingStatus === "failed" && answer.gradingFailure && (
        <Flash variant="warning" className={styles.gradingFailed}>
          <span>{GRADING_FAILURE_LABELS[answer.gradingFailure]}</span>
          <FailureAction failure={answer.gradingFailure} />
        </Flash>
      )}
      {error && <Flash variant="danger">{error}</Flash>}
    </div>
  );
}

function GradingBlock({ grading }: { grading: NonNullable<NonNullable<QuestionDetail["answer"]>["grading"]> }) {
  return (
    <div className={`${styles.grading} ${GRADE_STYLES[grading.grade]}`}>
      <Text weight="semibold" className={styles.gradingTitle}>
        Correction : {BADGE_LABELS[grading.grade]}
      </Text>
      <MathText>{grading.verdict}</MathText>
      <MathText className={styles.feedback}>{grading.feedback}</MathText>
    </div>
  );
}

/**
 * The reference solution: only sent by the API once the question has been answered.
 * Discovery mode shows it unfolded at once (`open`), with its own locked message.
 */
export function SolutionBlock({
  reveal,
  open = false,
  lockedText = "La solution s'affiche une fois ta réponse enregistrée.",
}: {
  reveal: Reveal | null;
  open?: boolean;
  lockedText?: string;
}) {
  if (!reveal) {
    return (
      <p className={styles.locked}>
        <LockIcon size={16} /> {lockedText}
      </p>
    );
  }
  return (
    <details className={styles.solution} open={open}>
      <summary>Solution</summary>
      <div className={styles.solutionBody}>
        <MathText className={styles.solutionAnswer}>{reveal.solution}</MathText>
        <MathText>{reveal.explanation}</MathText>
        {reveal.references.length > 0 && (
          <>
            <Heading as="h3" className={styles.furtherTitle}>
              Pour aller plus loin
            </Heading>
            <ul className={styles.references}>
              {reveal.references.map((r) => (
                <li key={r.url}>
                  <Link href={r.url} target="_blank" rel="noreferrer">
                    {r.title} <LinkExternalIcon size={12} />
                  </Link>{" "}
                  <span className={styles.muted}>· {r.source}</span>
                  {r.note && <p className={styles.referenceNote}>{r.note}</p>}
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </details>
  );
}
