import { Banner, Button, Divider, Link } from "@terramath/ui";
import { MessageCircle } from "lucide-react";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import styles from "./TutoringEntry.module.css";
import { useTutoring } from "./useTutoring.ts";

/**
 * Under the reference solution, the other way to work on the exercise: with Claude. A discreet
 * button opens the conversation ("Reprendre" once a session has begun); without a key, a banner
 * in its place leads to the settings in a new tab. The key's status is read again when the
 * student comes back to this tab, so a key just added there shows the button at once.
 */
export function TutoringEntry({ questionId, onOpen }: { questionId: string; onOpen: () => void }) {
  const { state: keyState } = useAnthropicKey();
  const { state } = useTutoring(questionId);
  if (keyState.kind === "loading") return null;

  const missingKey = keyState.kind === "ready" && !keyState.status.present;
  const started = state.kind === "ready" && state.session !== null && state.session.exchanges.length > 0;

  return (
    <div className={styles.entry}>
      <Divider>ou bien</Divider>
      {missingKey ? (
        <Banner
          variant="warning"
          title="Ajoute ta clé API Anthropic."
          action={
            <Link href="/parametres/compte" external tone="inherit">
              Ajouter ma clé
            </Link>
          }
        >
          Avec elle, Claude t'accompagne sur cet exercice : il te guide par des questions et des indices, sans te donner la réponse.
        </Banner>
      ) : (
        <div className={styles.action}>
          <Button size="sm" leadingIcon={<MessageCircle size={18} strokeWidth={1.75} aria-hidden="true" />} onClick={onOpen}>
            {started ? "Reprendre avec Claude" : "Travailler avec Claude"}
          </Button>
        </div>
      )}
    </div>
  );
}
