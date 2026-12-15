import { AnswerField, Banner, Button, Link, Page, PageTitle, Spinner, TextButton } from "@terramath/ui";
import type { DiscoveryQuestion, Reveal } from "@terramath/sdk";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { ApiError } from "@terramath/sdk";
import { signInPath } from "../auth/returnPath.ts";
import { useCurrentUser } from "../auth/useCurrentUser.ts";
import { MathText } from "../math/MathText.tsx";
import { QuestionFrame } from "../quiz/QuestionFrame.tsx";
import { Solution } from "../quiz/Solution.tsx";
import { formatDay } from "../quiz/formatDay.ts";
import { drawDiscoveryQuiz, revealDiscovery, useDiscoveryQuiz } from "../quiz/useDiscovery.ts";
import { errorMessage } from "../i18n/labels.ts";
import styles from "./DiscoveryPage.module.css";

/**
 * Discovery mode, open to everyone: an existing quiz, someone's, read by its slug
 * (/decouverte/:slug, so it can be shared). No Claude: after each answer, the reference
 * solution is shown as is, without a verdict. Nothing is saved.
 */
export function DiscoveryPage() {
  const { slug = "" } = useParams();
  const state = useDiscoveryQuiz(slug);

  return (
    <Page>
      <DiscoveryBanner />
      {state.kind === "loading" && (
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Chargement du quiz…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible d’ouvrir ce quiz.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ok" && (
        <>
          <PageTitle meta={formatDay(state.quiz.date)}>{state.quiz.title}</PageTitle>
          {state.quiz.questions.map((q) => (
            // Keyed by question: another quiz starts with blank answers.
            <DiscoveryCard key={q.id} question={q} />
          ))}
        </>
      )}
    </Page>
  );
}

/**
 * /decouverte, without a slug: draws a ready quiz at random, then puts its slug in the URL
 * (`replace`: "back" doesn't land on the draw again).
 */
export function DiscoveryDrawPage() {
  const draw = useDrawQuiz({ replace: true });
  const started = useRef(false);
  useEffect(() => {
    // Once, even under StrictMode's double effect in development.
    if (started.current) return;
    started.current = true;
    void draw.run();
  }, [draw]);

  return (
    <Page>
      <DiscoveryBanner />
      {draw.error === null ? (
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Tirage d’un quiz…
        </p>
      ) : (
        <Banner variant="info" title="Aucun quiz à tirer pour l’instant.">
          {draw.error}
        </Banner>
      )}
    </Page>
  );
}

/** Draws a quiz and opens it; `error` once a draw failed (no quiz yet, network…). */
function useDrawQuiz({ replace }: { replace: boolean }) {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const run = useCallback(async () => {
    setError(null);
    try {
      navigate(`/decouverte/${await drawDiscoveryQuiz()}`, { replace });
    } catch (err) {
      setError(err instanceof ApiError && err.status === 404 ? "Aucun quiz n’a encore été préparé. Reviens bientôt !" : errorMessage(err));
    }
  }, [navigate, replace]);
  return useMemo(() => ({ run, error }), [run, error]);
}

function DiscoveryBanner() {
  const visitor = useCurrentUser().current.kind === "visitor";
  const { pathname, search } = useLocation();
  const draw = useDrawQuiz({ replace: false });
  return (
    <Banner variant="info" title="Mode découverte : rien n’est enregistré.">
      {visitor && (
        <>
          <Link href={signInPath(pathname + search, { signUp: true })} tone="inherit">
            Créer un compte
          </Link>
          {" · "}
        </>
      )}
      Un autre quiz ?{" "}
      <TextButton tone="inherit" onClick={() => void draw.run()}>
        Tires-en un ici
      </TextButton>
      .{draw.error && ` ${draw.error}`}
    </Banner>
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
      setError(errorMessage(err));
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
