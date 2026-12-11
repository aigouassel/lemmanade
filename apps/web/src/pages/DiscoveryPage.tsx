import { AnswerField, Banner, Button, Link, Page, PageTitle, Spinner, TextButton } from "@lemmanade/ui";
import type { DiscoveryQuestion, Reveal } from "@lemmanade/shared";
import { useState } from "react";
import { authClient } from "../auth/client.ts";
import { MathText } from "../math/MathText.tsx";
import { QuestionFrame } from "../quiz/QuestionFrame.tsx";
import { Solution } from "../quiz/Solution.tsx";
import { revealDiscovery, useDiscovery } from "../quiz/useDiscovery.ts";
import { quizErrorMessage } from "../quiz/useQuiz.ts";
import styles from "./DiscoveryPage.module.css";

/**
 * Discovery mode, open to everyone: a quiz drawn from the question bank. No Claude: after each
 * answer, the reference solution is shown as is, without a verdict. Nothing is saved.
 */
export function DiscoveryPage() {
  const { state, redraw } = useDiscovery();
  const session = authClient.useSession();
  const visitor = !session.isPending && !session.data;

  return (
    <Page>
      <Banner variant="info" title="Mode découverte : rien n’est enregistré.">
        {visitor && (
          <>
            <Link href="/connexion?inscription" tone="inherit">
              Créer un compte
            </Link>
            {" · "}
          </>
        )}
        Un autre quiz ?{" "}
        <TextButton tone="inherit" onClick={redraw}>
          Tires-en un ici
        </TextButton>
        .
      </Banner>

      <PageTitle>Un quiz au hasard</PageTitle>

      {state.kind === "loading" && (
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Tirage d’un quiz…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de tirer un quiz.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ok" && state.quiz.questions.length === 0 && (
        <Banner variant="info" title="La banque est vide.">
          Aucune question n’a encore été générée. Reviens bientôt !
        </Banner>
      )}
      {state.kind === "ok" && state.quiz.questions.length > 0 && (
        <>
          {state.quiz.questions.length < 3 && (
            <p className={styles.muted}>
              La banque n’a pas encore de question pour tous les niveaux : ce quiz en compte{" "}
              {state.quiz.questions.length}.
            </p>
          )}
          {state.quiz.questions.map((q) => (
            // Keyed by question: a new draw starts with blank answers.
            <DiscoveryCard key={q.id} question={q} />
          ))}
        </>
      )}
    </Page>
  );
}

function DiscoveryCard({ question }: { question: DiscoveryQuestion }) {
  const [draft, setDraft] = useState("");
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
    <QuestionFrame
      position={question.position}
      domain={question.domain}
      level={question.level}
      statement={question.statement}
      summary={<p className={styles.muted}>{reveal ? "Solution affichée." : "Pas encore de réponse."}</p>}
    >
      <AnswerField
        id={`discovery-answer-${question.position}`}
        label="Ta réponse"
        hint="Markdown + LaTeX"
        rows={5}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Écris ta réponse. Formules entre $…$ (en ligne) ou $$…$$ (centrées)."
        preview={draft.trim() !== "" ? <MathText>{draft}</MathText> : undefined}
        previewPlaceholder="L’aperçu s’affiche ici."
        actions={
          !reveal && (
            <Button variant="primary" loading={busy} disabled={draft.trim() === "" || busy} onClick={() => void showSolution()}>
              Voir la solution
            </Button>
          )
        }
      />
      {error && <Banner variant="critical">{error}</Banner>}
      {/* Keyed by the reveal: it mounts open once the solution arrives. */}
      <Solution key={reveal ? "open" : "locked"} reveal={reveal} open lockedText="Écris ta réponse pour voir la solution." />
    </QuestionFrame>
  );
}
