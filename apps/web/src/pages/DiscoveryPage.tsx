import { SyncIcon } from "@primer/octicons-react";
import { Banner, Button, Flash, Heading, Label, Spinner, Text, Textarea } from "@primer/react";
import type { DiscoveryQuestion, Reveal } from "@lemmanade/shared";
import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { authClient } from "../auth/client.ts";
import { DOMAIN_LABELS, LEVEL_LABELS } from "../i18n/labels.ts";
import { MathText } from "../math/MathText.tsx";
import { domainLabelVariant } from "../quiz/domainColors.ts";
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
      <header className={styles.header}>
        <div>
          <Heading as="h1" className={quizStyles.title}>
            Mode découverte
          </Heading>
          <Text as="p" className={quizStyles.muted}>
            Trois questions tirées au hasard de la banque. Réponds, puis compare avec la solution.
          </Text>
        </div>
        <Button leadingVisual={SyncIcon} onClick={redraw} disabled={state.kind === "loading"}>
          Un autre quiz
        </Button>
      </header>

      {!session.isPending && !session.data && (
        <Banner
          title="Sans compte, pas de correction"
          description="Claude ne corrige pas tes réponses et rien n'est enregistré. Avec un compte et ta clé API Anthropic, Claude corrige chaque réponse et suit tes progrès."
          primaryAction={
            <Banner.PrimaryAction as={RouterLink} to="/connexion">
              Créer un compte
            </Banner.PrimaryAction>
          }
        />
      )}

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
  const headingId = `discovery-${question.position}`;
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
    <section className={quizStyles.card} aria-labelledby={headingId}>
      <header className={quizStyles.cardHeader}>
        <Heading as="h2" id={headingId} className={quizStyles.cardTitle}>
          Question {question.position}
        </Heading>
        <Label variant={domainLabelVariant(question.domain)}>{DOMAIN_LABELS[question.domain]}</Label>
        <Label variant="secondary">{LEVEL_LABELS[question.level]}</Label>
      </header>
      <div className={quizStyles.cardBody}>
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
      </div>
    </section>
  );
}
