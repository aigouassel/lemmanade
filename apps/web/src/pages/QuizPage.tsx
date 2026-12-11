import { ArrowLeftIcon, LinkExternalIcon, LockIcon } from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Label, Link, Spinner, Text, Textarea } from "@primer/react";
import type { Grade, QuestionDetail, Reveal } from "@lemmanade/shared";
import { useState } from "react";
import { Link as RouterLink, useParams } from "react-router";
import { BADGE_LABELS, DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { MathText } from "../math/MathText.tsx";
import { formatCost, formatUsageDetail } from "../quiz/formatUsage.ts";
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
  const { state, saveAnswer } = useQuiz(id);

  return (
    <article className={styles.page}>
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
            {state.quiz.usage && (
              <Text as="p" className={styles.muted}>
                Coût de génération : <span className={styles.mono}>{formatCost(state.quiz.usage)}</span>
                <span className={styles.usageDetail}> — {formatUsageDetail(state.quiz.usage)}</span>
              </Text>
            )}
          </header>
          {state.quiz.questions.map((q) => (
            <QuestionCard key={q.position} question={q} onSave={(content) => saveAnswer(q.position, content)} />
          ))}
        </>
      )}
    </article>
  );
}

function QuestionCard({ question, onSave }: { question: QuestionDetail; onSave: (content: string) => Promise<void> }) {
  const headingId = `question-${question.position}`;
  return (
    <section className={styles.card} aria-labelledby={headingId}>
      <header className={styles.cardHeader}>
        <Heading as="h2" id={headingId} className={styles.cardTitle}>
          Question {question.position}
        </Heading>
        <Label variant="secondary">{DOMAIN_LABELS[question.domain]}</Label>
        <Label variant="accent">{LEVEL_LABELS[question.level]}</Label>
      </header>
      <div className={styles.cardBody}>
        <MathText className={styles.statement}>{question.statement}</MathText>
        <AnswerEditor question={question} onSave={onSave} />
        {question.answer?.grading && <GradingBlock grading={question.answer.grading} />}
        <SolutionBlock reveal={question.reveal} />
      </div>
    </section>
  );
}

function AnswerEditor({ question, onSave }: { question: QuestionDetail; onSave: (content: string) => Promise<void> }) {
  const saved = question.answer?.content ?? "";
  const [draft, setDraft] = useState(saved);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaId = `answer-${question.position}`;
  const dirty = draft.trim() !== saved;

  async function save() {
    setSaving(true);
    setError(null);
    try {
      await onSave(draft);
    } catch (err) {
      setError(quizErrorMessage(err));
    } finally {
      setSaving(false);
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
        <Button variant="primary" loading={saving} disabled={!dirty || draft.trim() === ""} onClick={() => void save()}>
          Enregistrer
        </Button>
        <Text className={styles.muted}>
          {dirty
            ? "Modifications non enregistrées."
            : question.answer && `Enregistrée le ${formatSavedAt.format(new Date(question.answer.updatedAt))}.`}
        </Text>
      </div>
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

/** The reference solution: only sent by the API once the question has been answered. */
function SolutionBlock({ reveal }: { reveal: Reveal | null }) {
  if (!reveal) {
    return (
      <p className={styles.locked}>
        <LockIcon size={16} /> La solution s'affiche une fois ta réponse enregistrée.
      </p>
    );
  }
  return (
    <details className={styles.solution}>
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
