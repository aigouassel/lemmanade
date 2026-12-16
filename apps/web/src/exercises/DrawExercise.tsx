import type { NotionNode } from "@terramath/sdk";
import { Banner, Button, Link, Spinner } from "@terramath/ui";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { useLocation } from "react-router";
import { signInPath } from "../auth/returnPath.ts";
import { useCurrentUser } from "../auth/useCurrentUser.ts";
import { FailureAction } from "../byok/FailureAction.tsx";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { DRAW_FAILURE_LABELS, errorMessage } from "../i18n/labels.ts";
import { formatCost } from "../quiz/formatUsage.ts";
import styles from "./DrawExercise.module.css";
import { useDraw } from "./useDraw.ts";

/**
 * Drawing an exercise on a notion: Claude writes a new one and verifies it, with the student's
 * own Anthropic key. A visitor is told what an account brings.
 */
export function DrawExercise({ notion }: { notion: NotionNode }) {
  const { current } = useCurrentUser();
  const { pathname, search } = useLocation();
  if (current.kind === "loading") return null;
  if (current.kind !== "signedIn") {
    return (
      <p className={styles.note}>
        Avec un compte et ta clé API Anthropic, Claude rédige pour toi un nouvel exercice sur cette notion.{" "}
        <Link href={signInPath(pathname + search)}>Se connecter</Link>
      </p>
    );
  }
  return <Draw notion={notion} />;
}

/** The button, the wait, and how the draw this page followed ended. */
function Draw({ notion }: { notion: NotionNode }) {
  const { draw, followed, start } = useDraw();
  const { state: keyState } = useAnthropicKey();
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // A draw needs the user's key: without one, invite them to add it instead.
  const missingKey = keyState.kind === "ready" && !keyState.status.present;

  async function startDraw() {
    setStarting(true);
    setError(null);
    try {
      await start(notion.slug);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setStarting(false);
    }
  }

  // One draw at a time: while Claude writes, here or on another notion, nothing else starts.
  if (draw?.status === "generating") {
    return (
      <p className={styles.waiting} role="status">
        <Spinner size={14} />
        {draw.notion.slug === notion.slug ? (
          <span>
            Claude rédige un exercice sur cette notion, puis le vérifie. Cela peut prendre quelques minutes : tu peux quitter la page, il
            rejoindra cette liste.
          </span>
        ) : (
          <span>
            Claude rédige déjà un exercice sur <Link href={`/notions/${draw.notion.slug}`}>{draw.notion.title}</Link>. Un tirage à la fois.
          </span>
        )}
      </p>
    );
  }

  // The outcome of the draw this page followed, on this notion.
  const ended = draw && followed && draw.notion.slug === notion.slug ? draw : null;
  const cost = ended?.usage ? formatCost(ended.usage) : null;

  return (
    <div className={styles.draw}>
      {ended?.status === "ready" && (
        <Banner title="Ton exercice est prêt." action={<Link href={`/exercice/${ended.exerciseId}`} tone="inherit">Ouvrir l'exercice</Link>}>
          Vérifié, il a rejoint la banque et la liste de cette notion.{cost && ` Ce tirage a coûté ${cost}.`}
        </Banner>
      )}
      {ended?.status === "failed" && (
        <Banner variant="critical" title="Le tirage n'a pas abouti.">
          {DRAW_FAILURE_LABELS[ended.failure]} <FailureAction failure={ended.failure} />
          {cost && ` Ce tirage a coûté ${cost}.`}
        </Banner>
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
          Claude rédige et vérifie un exercice avec ta propre clé.
        </Banner>
      )}
      {error && <Banner variant="critical">{error}</Banner>}
      <Button
        block="narrow"
        leadingIcon={<Sparkles size={18} strokeWidth={1.75} aria-hidden="true" />}
        loading={starting}
        disabled={keyState.kind !== "ready" || missingKey}
        onClick={() => void startDraw()}
      >
        {ended?.status === "failed" ? "Réessayer" : "Tirer un exercice"}
      </Button>
      <p className={styles.note}>
        Claude rédige un nouvel exercice sur cette notion, puis le vérifie, avec ta clé API Anthropic. Son coût s'affiche ici une fois le tirage
        terminé.
      </p>
    </div>
  );
}
