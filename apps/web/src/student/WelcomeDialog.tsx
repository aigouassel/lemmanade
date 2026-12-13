import type { Level } from "@lemmanade/shared";
import { Banner, Button, Dialog } from "@lemmanade/ui";
import { useState } from "react";
import { errorMessage } from "../i18n/labels.ts";
import { LevelField } from "./LevelField.tsx";
import { shouldWelcome, WELCOME_STORAGE_KEY } from "./level.ts";
import { useStudent } from "./useStudent.ts";

function wasDismissed(): boolean {
  try {
    return localStorage.getItem(WELCOME_STORAGE_KEY) !== null;
  } catch {
    // localStorage can throw (private browsing, blocked storage): greet, it can be closed.
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(WELCOME_STORAGE_KEY, new Date().toISOString());
  } catch {
    // Not remembered: the dialog will greet again on the next visit.
  }
}

/**
 * Greets a student on their first sign-in and asks the level they identify with. Answering is
 * optional: closing it any way leaves them without a level, and the app untailored. Shown only
 * to a signed-in student without a level who never closed it in this browser.
 */
export function WelcomeDialog() {
  const { state, declareLevel } = useStudent();
  const [dismissed, setDismissed] = useState(wasDismissed);
  const [level, setLevel] = useState<Level | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const open = state.kind === "ready" && shouldWelcome(state.student, dismissed);

  const close = () => {
    rememberDismissal();
    setDismissed(true);
  };

  async function save() {
    if (!level) return;
    setPending(true);
    setError(null);
    try {
      await declareLevel(level);
      close();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={close}
      title="Bienvenue sur lemmanade"
      description="Dis-nous à quel niveau tu t’identifies : l’app met en avant ce qui est de ton niveau, sans rien te cacher du reste."
      footer={
        <>
          <Button variant="invisible" onClick={close} disabled={pending}>
            Plus tard
          </Button>
          <Button variant="primary" onClick={() => void save()} disabled={!level} loading={pending}>
            Enregistrer
          </Button>
        </>
      }
    >
      {error && <Banner variant="critical">{error}</Banner>}
      <LevelField value={level} onChange={setLevel} hint="Facultatif. Tu pourras le choisir ou le changer dans les paramètres." />
    </Dialog>
  );
}
