import type { TutoringExchange } from "@terramath/sdk";
import { AnswerField, Banner, Button, Card, Conversation, ConversationMessage, Link, ProgressNote, Prose, Spinner, TextButton } from "@terramath/ui";
import { Send } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router";
import { signInPath } from "../auth/returnPath.ts";
import { FailureAction } from "../byok/FailureAction.tsx";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { errorMessage, TUTORING_FAILURE_LABELS, TUTORING_OFF_TOPIC } from "../i18n/labels.ts";
import { MathText } from "../math/MathText.tsx";
import styles from "./Tutoring.module.css";
import { isReplying, useTutoring } from "./useTutoring.ts";

/**
 * Working on an exercise with Claude (docs/tutoring.md): the student writes where they stand,
 * Claude guides them with questions and hints, on the student's own key. Signed-in students only:
 * the page shows a visitor the `TutoringInvitation` instead.
 */
export function Tutoring({ questionId }: { questionId: string }) {
  return <SignedInTutoring questionId={questionId} />;
}

/** What working with Claude brings, told to a visitor, with the way to sign in. */
export function TutoringInvitation() {
  const { pathname, search } = useLocation();
  return (
    <Card>
      <Prose>
        <p>
          Avec un compte et ta clé API Anthropic, Claude t'accompagne sur cet exercice : il te guide par des questions et des indices, sans
          te donner la réponse. <Link href={signInPath(pathname + search)}>Se connecter</Link>
        </p>
      </Prose>
    </Card>
  );
}

/** The thread, what follows its last message, and the field to write the next one. */
function SignedInTutoring({ questionId }: { questionId: string }) {
  const { state, send, retry, restart } = useTutoring(questionId);
  const { state: keyState } = useAnthropicKey();
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState<"send" | "retry" | "restart" | null>(null);
  const [error, setError] = useState<string | null>(null);
  // A reply needs the user's key: without one, invite them to add it instead.
  const missingKey = keyState.kind === "ready" && !keyState.status.present;

  if (state.kind === "loading") {
    return (
      <p className={styles.note} role="status">
        <Spinner size={14} /> Chargement de ta séance…
      </p>
    );
  }
  if (state.kind === "error") {
    return (
      <Banner variant="critical" title="Ta séance n'a pas pu être chargée.">
        {errorMessage(state.error)}
      </Banner>
    );
  }

  const session = state.session;
  const last = session?.exchanges.at(-1);
  const replying = isReplying(session);
  const failed = last?.reply.status === "failed" ? last.reply.failure : null;

  async function run(action: "send" | "retry" | "restart", task: () => Promise<void>) {
    setBusy(action);
    setError(null);
    try {
      await task();
      if (action === "send") setDraft("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(null);
    }
  }

  const canWrite = !missingKey && keyState.kind === "ready" && !replying && failed === null;

  return (
    <div className={styles.tutoring}>
      {session && session.exchanges.length > 0 && (
        <Conversation label="Ta séance avec Claude">
          {session.exchanges.map((exchange) => (
            <Exchange key={exchange.position} exchange={exchange} />
          ))}
          {replying && <ProgressNote title="Claude réfléchit…">Quelques secondes, parfois une minute.</ProgressNote>}
          {failed && (
            <Banner
              variant="critical"
              title="Claude n'a pas pu répondre."
              action={
                <TextButton onClick={() => void run("retry", retry)} disabled={busy !== null || missingKey}>
                  Réessayer
                </TextButton>
              }
            >
              {TUTORING_FAILURE_LABELS[failed]} <FailureAction failure={failed} />
            </Banner>
          )}
        </Conversation>
      )}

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
          Claude te répond avec ta propre clé.
        </Banner>
      )}
      {error && <Banner variant="critical">{error}</Banner>}

      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault();
          if (draft.trim() !== "") void run("send", () => send(draft));
        }}
      >
        <AnswerField
          id={`tutoring-${questionId}`}
          label={session && session.exchanges.length > 0 ? "Ton message" : "Où en es-tu ?"}
          hint="Markdown + LaTeX"
          rows={4}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          disabled={!canWrite}
          placeholder="Une tentative, une question, « je bloque »… Formules entre $…$ ou $$…$$."
          preview={draft.trim() !== "" ? <MathText>{draft}</MathText> : undefined}
          previewPlaceholder="L’aperçu de ton message s’affiche ici."
        />
        <div className={styles.actions}>
          <Button
            type="submit"
            leadingIcon={<Send size={18} strokeWidth={1.75} aria-hidden="true" />}
            loading={busy === "send"}
            disabled={!canWrite || draft.trim() === "" || busy !== null}
          >
            Envoyer
          </Button>
          {session && session.exchanges.length > 0 && (
            <TextButton onClick={() => void run("restart", restart)} disabled={busy !== null}>
              Recommencer
            </TextButton>
          )}
        </div>
      </form>

      <p className={styles.note}>
        Claude te guide par des questions et des indices, sans te donner la réponse : le corrigé est juste en dessous. Chaque réplique
        utilise ta clé API Anthropic.
      </p>
    </div>
  );
}

/** One turn: the student's message, then the tutor's reply once it is written. */
function Exchange({ exchange }: { exchange: TutoringExchange }) {
  const { reply } = exchange;
  return (
    <>
      <ConversationMessage author="self" authorLabel="Toi">
        <MathText>{exchange.message}</MathText>
      </ConversationMessage>
      {reply.status === "ready" &&
        (reply.offTopic ? (
          <ConversationMessage author="other" authorLabel="Claude" notice>
            <p>{TUTORING_OFF_TOPIC}</p>
          </ConversationMessage>
        ) : (
          <ConversationMessage author="other" authorLabel="Claude">
            <MathText>{reply.text}</MathText>
          </ConversationMessage>
        ))}
    </>
  );
}

