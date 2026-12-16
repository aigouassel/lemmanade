import { Banner, Page, PageTitle, Spinner } from "@terramath/ui";
import type { PublicQuiz, QuizDetail } from "@terramath/sdk";
import { useParams } from "react-router";
import { formatDay } from "../quiz/formatDay.ts";
import { quizCost } from "../quiz/formatUsage.ts";
import { QuestionFrame } from "../quiz/QuestionFrame.tsx";
import { Solution } from "../quiz/Solution.tsx";
import { useQuiz } from "../quiz/useQuiz.ts";
import styles from "./QuizPage.module.css";

/**
 * A quiz by its slug: its three statements, each with its solution (folded) and a link to its
 * page as an exercise, where the student works on it with Claude. Nothing is answered here.
 * Its owner also reads what it cost; anyone else is told where its questions are worked on.
 */
export function QuizPage() {
  const { slug = "" } = useParams();
  const { state } = useQuiz(slug);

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
  return state.kind === "owner" ? <OwnerQuizView quiz={state.quiz} /> : <PublicQuizView quiz={state.quiz} />;
}

/** The owner's quiz: its day and what it cost. */
function OwnerQuizView({ quiz }: { quiz: QuizDetail }) {
  const cost = quizCost(quiz.usage, quiz.fromBank);
  return (
    <Page>
      <PageTitle
        meta={
          <span className={styles.meta}>
            <span>{formatDay(quiz.date)}</span>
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
      <Questions questions={quiz.questions} />
    </Page>
  );
}

/** Someone else's quiz, opened from its shared URL: its statements and their solutions, never its cost. */
function PublicQuizView({ quiz }: { quiz: PublicQuiz }) {
  return (
    <Page>
      <PageTitle meta={formatDay(quiz.date)}>{quiz.title}</PageTitle>
      <Banner variant="info" title="Un quiz partagé.">
        Chaque question se travaille avec Claude sur sa page d’exercice : « Voir l’exercice ».
      </Banner>
      <Questions questions={quiz.questions} />
    </Page>
  );
}

function Questions({ questions }: { questions: PublicQuiz["questions"] }) {
  return questions.map((q) => (
    <QuestionFrame key={q.position} exerciseId={q.id} position={q.position} domain={q.domain} level={q.level} statement={q.statement}>
      <Solution reveal={q.reveal} />
    </QuestionFrame>
  ));
}
