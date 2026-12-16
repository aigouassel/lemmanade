import {
  AnswerField,
  AnswerStatus,
  Banner,
  Button,
  GradeMark,
  GradingBlock,
  Link,
  Page,
  PageTitle,
  ProgressNote,
  Spinner,
  type Grade,
} from "@terramath/ui";
import { score, type PublicQuiz, type QuestionDetail } from "@terramath/sdk";
import { useState } from "react";
import { useParams } from "react-router";
import { FailureAction } from "../byok/FailureAction.tsx";
import { GRADING_FAILURE_LABELS } from "../i18n/labels.ts";
import { MathText } from "../math/MathText.tsx";
import { Md } from "../math/Md.tsx";
import { formatDay } from "../quiz/formatDay.ts";
import { quizCost } from "../quiz/formatUsage.ts";
import { badgeLabel, QuestionFrame } from "../quiz/QuestionFrame.tsx";
import { Solution } from "../quiz/Solution.tsx";
import { errorMessage } from "../i18n/labels.ts";
import { shownBadge, shownGrade } from "../quiz/shownBadge.ts";
import { useQuiz } from "../quiz/useQuiz.ts";
import styles from "./QuizPage.module.css";

const savedAt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

/** Same rule as the registry: no answer is "empty", an answer not graded yet "ungraded". */
function badgeOf(question: QuestionDetail): Grade {
  if (!question.answer) return "empty";
  return shownBadge(question.answer.grading?.grade ?? "ungraded");
}

export function QuizPage() {
  const { slug = "" } = useParams();
  const { state, saveAnswer, requestGrading } = useQuiz(slug);

  if (state.kind === "loading") {
    return (
      <Page>
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Chargement du quiz…
        </p>
      </Page>
    );
  }
  if (state.kind === "error") {
    return (
      <Page>
        <Banner variant="critical" title="Impossible d’ouvrir ce quiz.">
          {state.message}
        </Banner>
      </Page>
    );
  }

  if (state.kind === "public") return <PublicQuizView quiz={state.quiz} />;

  const { quiz } = state;
  const badges = quiz.questions.map(badgeOf);
  const corrected = badges.some((b) => b !== "ungraded");
  const cost = quizCost(quiz.usage, quiz.fromBank);

  return (
    <Page>
      <PageTitle
        meta={
          <span className={styles.meta}>
            <span>{formatDay(quiz.date)}</span>
            <span aria-hidden="true">·</span>
            <span className={styles.grades}>
              {badges.map((b, i) => (
                <GradeMark key={i} grade={b} label={`Question ${i + 1} : ${badgeLabel(b)}`} size="sm" />
              ))}
            </span>
            <span>
              {corrected ? String(score(badges)).replace(".", ",") : "—"}
              {" / 3"}
            </span>
            {cost && (
              <>
                <span aria-hidden="true">·</span>
                <span className={styles.cost} title={cost.detail}>
                  {cost.amount}
                </span>
              </>
            )}
          </span>
        }
      >
        {quiz.title}
      </PageTitle>

      {quiz.questions.map((q, i) => (
        <QuizQuestion
          key={q.position}
          question={q}
          badge={badges[i] ?? "empty"}
          onSave={(content) => saveAnswer(q.position, content)}
          onGrade={() => requestGrading(q.position)}
        />
      ))}
    </Page>
  );
}

type AnswerActions = { onSave: (content: string) => Promise<void>; onGrade: () => Promise<void> };

function QuizQuestion({ question, badge, onSave, onGrade }: { question: QuestionDetail; badge: Grade } & AnswerActions) {
  const { answer } = question;
  const grading = answer?.grading;
  const summary =
    answer?.gradingStatus === "grading" ? (
      <ProgressNote tone="pen" title="Claude corrige…">
        Quelques dizaines de secondes.
      </ProgressNote>
    ) : grading ? (
      <Md tone="verdict">{grading.verdict}</Md>
    ) : (
      <p className={styles.muted}>{answer ? "Réponse enregistrée, pas encore corrigée." : "Pas encore de réponse."}</p>
    );

  return (
    <QuestionFrame
      exerciseId={question.id}
      position={question.position}
      domain={question.domain}
      level={question.level}
      statement={question.statement}
      badge={badge}
      summary={summary}
    >
      <AnswerEditor question={question} onSave={onSave} onGrade={onGrade} />
      {grading && (
        <GradingBlock
          grade={shownGrade(grading.grade)}
          gradeLabel={badgeLabel(shownGrade(grading.grade))}
          title={`Correction : ${badgeLabel(shownGrade(grading.grade))}`}
          verdict={<MathText>{grading.verdict}</MathText>}
        >
          <MathText>{grading.feedback}</MathText>
        </GradingBlock>
      )}
      <Solution reveal={question.reveal} />
    </QuestionFrame>
  );
}

function AnswerEditor({ question, onSave, onGrade }: { question: QuestionDetail } & AnswerActions) {
  const answer = question.answer;
  const saved = answer?.content ?? "";
  const [draft, setDraft] = useState(saved);
  const [busy, setBusy] = useState<"saving" | "grading" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const dirty = draft.trim() !== saved;
  // One correction per version of the answer: offered once saved, unchanged and not graded.
  const gradable = answer !== null && !dirty && answer.grading === null && answer.gradingStatus !== "grading";

  async function run(kind: "saving" | "grading", action: () => Promise<void>) {
    setBusy(kind);
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  return (
    <>
      <AnswerField
        id={`answer-${question.position}`}
        label="Ta réponse"
        hint="Markdown + LaTeX"
        rows={5}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Écris ta réponse. Formules entre $…$ (en ligne) ou $$…$$ (centrées)."
        preview={draft.trim() !== "" ? <MathText>{draft}</MathText> : undefined}
        previewPlaceholder="L’aperçu de ta réponse s’affiche ici."
        status={
          dirty ? (
            <AnswerStatus state="dirty">Modifications non enregistrées.</AnswerStatus>
          ) : answer ? (
            <AnswerStatus state="saved">Enregistrée le {savedAt.format(new Date(answer.updatedAt))}.</AnswerStatus>
          ) : undefined
        }
        actions={
          <>
            <Button
              variant={gradable ? "secondary" : "primary"}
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
          </>
        }
      />
      {!dirty && answer?.gradingStatus === "grading" && (
        <ProgressNote tone="pen" title="Claude corrige…">
          Quelques dizaines de secondes.
        </ProgressNote>
      )}
      {!dirty && answer?.gradingStatus === "failed" && answer.gradingFailure && (
        <Banner variant="warning" title="La correction a échoué." action={<FailureAction failure={answer.gradingFailure} />}>
          {GRADING_FAILURE_LABELS[answer.gradingFailure]}
        </Banner>
      )}
      {error && <Banner variant="critical">{error}</Banner>}
    </>
  );
}

/**
 * Someone else's quiz, opened from its shared URL: the statements only, never its owner's
 * answers or the solutions. Trying it, with the solutions, is discovery mode's job.
 */
function PublicQuizView({ quiz }: { quiz: PublicQuiz }) {
  return (
    <Page>
      <PageTitle meta={formatDay(quiz.date)}>{quiz.title}</PageTitle>
      <Banner
        variant="info"
        title="Un quiz partagé."
        action={
          <Link href={`/decouverte/${quiz.slug}`} tone="inherit">
            L’essayer en mode découverte
          </Link>
        }
      >
        Tu vois ses questions et leurs solutions ; ses réponses restent à son auteur.
      </Banner>
      {quiz.questions.map((q) => (
        <QuestionFrame key={q.position} exerciseId={q.id} position={q.position} domain={q.domain} level={q.level} statement={q.statement}>
          <Solution reveal={q.reveal} />
        </QuestionFrame>
      ))}
    </Page>
  );
}
