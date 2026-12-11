import { InfoIcon } from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Link, Spinner, Text, Textarea } from "@primer/react";
import type { DiscoveryQuestion, Reveal } from "@lemmanade/shared";
import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { authClient } from "../auth/client.ts";
import { MathText } from "../math/MathText.tsx";
import { QuestionCardShell } from "../quiz/QuestionCardShell.tsx";
import { revealDiscovery, useDiscovery } from "../quiz/useDiscovery.ts";
import { quizErrorMessage } from "../quiz/useQuiz.ts";
import styles from "./DiscoveryPage.module.css";
import quizStyles from "./QuizPage.module.css";
import { SolutionBlock } from "./QuizPage.tsx";

/**
 * Discovery mode, open to everyone: a quiz drawn from the question bank. No Claude: after each
 * answer, the reference solution is shown as is, without a verdict. Nothing is saved.
 */
export function DiscoveryPage() {
  const { state, redraw } = useDiscovery();
  const session = authClient.useSession();

  return (
    <article className={quizStyles.page} data-layout="wide">
      {/* The header's "Découverte" label says where we are; the heading stays for screen readers. */}
      <Heading as="h1" className={styles.visuallyHidden}>
        Mode découverte
      </Heading>

      <p className={styles.notice}>
        <InfoIcon size={16} className={styles.noticeIcon} />
        <span>
          {!session.isPending && !session.data && (
            <>
              Sans compte, Claude ne corrige pas tes réponses et rien n'est enregistré.{" "}
              <Link as={RouterLink} to="/connexion" state={{ signUp: true }}>
                Créer un compte
              </Link>
              .{" "}
            </>
          )}
          Pour un nouveau quiz, rafraîchis la page ou{" "}
          <Link as="button" type="button" className={styles.inlineButton} onClick={redraw}>
            tires-en un ici
          </Link>
          .
        </span>
      </p>

      {state.kind === "loading" && <Spinner size="medium" />}
      {state.kind === "error" && <Banner variant="critical" title="Impossible de tirer un quiz" description={state.message} />}
      {state.kind === "ok" && state.quiz.questions.length === 0 && (
        <Banner title="La banque est vide" description="Aucune question n'a encore été générée. Reviens bientôt !" />
      )}
      {state.kind === "ok" && state.quiz.questions.length > 0 && (
        <>
          {state.quiz.questions.length < 3 && (
            <Text as="p" className={quizStyles.muted}>
              La banque n'a pas encore de question pour tous les niveaux : ce quiz en compte{" "}
              {state.quiz.questions.length}.
            </Text>
          )}
          {state.quiz.questions.map((q) => (
            // Keyed by question: a new draw starts with blank answers.
            <DiscoveryCard key={q.id} question={q} />
          ))}
        </>
      )}
    </article>
  );
}

function DiscoveryCard({ question }: { question: DiscoveryQuestion }) {
  const [draft, setDraft] = useState("");
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaId = `discovery-answer-${question.position}`;

  async function showSolution() {
    setBusy(true);
    setError(null);
    try {
      setReveal(await revealDiscovery(question.id, draft));
    } catch (err) {
      setError(quizErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <QuestionCardShell
      id={`discovery-${question.position}`}
      position={question.position}
      domain={question.domain}
      level={question.level}
    >
      <MathText className={quizStyles.statement}>{question.statement}</MathText>
      <div className={quizStyles.answer}>
        <label htmlFor={textareaId} className={quizStyles.answerLabel}>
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
          className={quizStyles.answerInput}
        />
        {draft.trim() !== "" && (
          <div className={quizStyles.preview} aria-label="Aperçu de ta réponse">
            <span className={quizStyles.previewLabel}>Aperçu</span>
            <MathText>{draft}</MathText>
          </div>
        )}
        {!reveal && (
          <div className={quizStyles.answerActions}>
            <Button variant="primary" loading={busy} disabled={draft.trim() === "" || busy} onClick={() => void showSolution()}>
              Voir la solution
            </Button>
          </div>
        )}
        {error && <Flash variant="danger">{error}</Flash>}
      </div>
      <SolutionBlock reveal={reveal} open lockedText="Écris ta réponse pour voir la solution." />
    </QuestionCardShell>
  );
}
