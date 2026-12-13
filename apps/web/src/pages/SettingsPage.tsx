import { Banner, Button, Card, Link, Page, PageTitle, SectionTitle, Spinner, TextField } from "@lemmanade/ui";
import { CircleCheck, KeyRound } from "lucide-react";
import { useState, type FormEvent } from "react";
import { LevelField } from "../student/LevelField.tsx";
import { useStudent } from "../student/useStudent.ts";
import { CONSOLE_BILLING_URL, CONSOLE_KEYS_URL } from "../byok/console.ts";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { errorMessage, LEVEL_LABELS } from "../i18n/labels.ts";
import styles from "./SettingsPage.module.css";

const verifiedAt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });

/** Account settings: the level the user identifies with, and their own Anthropic API key (BYOK). */
export function SettingsPage() {
  return (
    <Page>
      <PageTitle>Paramètres</PageTitle>
      <LevelSection />
      <AnthropicKeySection />
    </Page>
  );
}

/** The level the student identifies with: chosen, changed or withdrawn in place, saved at once. */
function LevelSection() {
  const { state, declareLevel } = useStudent();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function declare(level: Parameters<typeof declareLevel>[0]) {
    setPending(true);
    setError(null);
    try {
      await declareLevel(level);
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <section aria-labelledby="level-title" className={styles.section}>
      <SectionTitle id="level-title">Niveau</SectionTitle>
      <p className={styles.text}>
        Le niveau auquel tu t’identifies. L’app met en avant ce qui est de ton niveau, sur la carte des notions
        par exemple, sans rien te cacher du reste. Sans niveau, rien n’est personnalisé.
      </p>
      {state.kind === "loading" && (
        <p className={styles.text} role="status">
          <Spinner size={14} /> Chargement…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de charger ton niveau.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ready" && (
        <>
          {error && <Banner variant="critical">{error}</Banner>}
          <LevelField
            value={state.student.level}
            onChange={(level) => void declare(level)}
            hint={state.student.level ? `Tu t’identifies au niveau ${LEVEL_LABELS[state.student.level]}.` : "Tu n’as pas encore choisi de niveau."}
          />
          {state.student.level && (
            <div className={styles.actions}>
              <Button variant="invisible" onClick={() => void declare(null)} disabled={pending}>
                Retirer mon niveau
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

function AnthropicKeySection() {
  const { state, save, remove } = useAnthropicKey();
  const [replacing, setReplacing] = useState(false);

  return (
    <section aria-labelledby="anthropic-key-title" className={styles.section}>
      <SectionTitle id="anthropic-key-title">
        Clé API Anthropic
      </SectionTitle>
      <p className={styles.text}>
        Claude prépare et corrige tes quiz avec ta propre clé : les appels sont facturés sur ton compte Anthropic. Elle
        est vérifiée auprès d’Anthropic, puis stockée chiffrée ; elle n’est jamais réaffichée en entier.
      </p>
      <p className={styles.text}>
        L’API se paie à part de l’abonnement Claude (Pro, Max) : ton compte API doit avoir du crédit, sinon la clé est
        acceptée mais la génération échoue.{" "}
        <Link href={CONSOLE_BILLING_URL} external>
          Voir mon crédit dans la Console
        </Link>
      </p>

      {state.kind === "loading" && (
        <p className={styles.text} role="status">
          <Spinner size={14} /> Chargement…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de charger ta clé.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ready" &&
        (state.status.present && !replacing ? (
          <SavedKey
            hint={state.status.hint}
            verifiedAt={state.status.verifiedAt}
            onReplace={() => setReplacing(true)}
            onRemove={remove}
          />
        ) : (
          <KeyForm
            replacing={replacing}
            onSave={async (key) => {
              await save(key);
              setReplacing(false);
            }}
            {...(replacing && { onCancel: () => setReplacing(false) })}
          />
        ))}
    </section>
  );
}

function SavedKey(props: { hint: string; verifiedAt: string; onReplace: () => void; onRemove: () => Promise<void> }) {
  // Two-step delete instead of a browser confirm() dialog.
  const [confirming, setConfirming] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setPending(true);
    setError(null);
    try {
      await props.onRemove();
    } catch (err) {
      setError(errorMessage(err));
      setPending(false);
      setConfirming(false);
    }
  }

  return (
    <>
      {error && <Banner variant="critical">{error}</Banner>}
      <Card className={styles.key}>
        <KeyRound size={20} strokeWidth={1.75} className={styles.keyIcon} aria-hidden="true" />
        <div className={styles.keyText}>
          <code className={styles.hint}>{props.hint}</code>
          <span className={styles.verified}>
            <CircleCheck size={14} strokeWidth={2} aria-hidden="true" />
            Vérifiée le {verifiedAt.format(new Date(props.verifiedAt))}
          </span>
        </div>
      </Card>
      {confirming && (
        <Banner variant="warning" title="Supprimer cette clé ?">
          Tu ne pourras plus lancer de quiz ni faire corriger tes réponses avant d’en ajouter une autre.
        </Banner>
      )}
      <div className={styles.actions}>
        {confirming ? (
          <>
            <Button variant="primary" onClick={() => void remove()} loading={pending}>
              Confirmer la suppression
            </Button>
            <Button onClick={() => setConfirming(false)} disabled={pending}>
              Annuler
            </Button>
          </>
        ) : (
          <>
            <Button onClick={props.onReplace}>Remplacer</Button>
            <Button variant="invisible" onClick={() => setConfirming(true)}>
              Supprimer
            </Button>
          </>
        )}
      </div>
    </>
  );
}

function KeyForm(props: { replacing: boolean; onSave: (key: string) => Promise<void>; onCancel?: () => void }) {
  const [key, setKey] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setPending(true);
    setError(null);
    try {
      await props.onSave(key.trim());
      setKey("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={(e) => void submit(e)} className={styles.form}>
      <TextField
        label={props.replacing ? "Nouvelle clé" : "Clé API"}
        type="password"
        autoComplete="off"
        spellCheck={false}
        placeholder="sk-ant-…"
        mono
        required
        value={key}
        onChange={(e) => setKey(e.target.value)}
        error={error ?? undefined}
        hint="Tu la trouves dans la console Anthropic, rubrique API Keys."
      />
      <Link href={CONSOLE_KEYS_URL} external className={styles.console}>
        Créer une clé dans la Console Anthropic
      </Link>
      <div className={styles.actions}>
        <Button type="submit" variant="primary" loading={pending}>
          {pending ? "Vérification en cours…" : "Vérifier et enregistrer"}
        </Button>
        {props.onCancel && (
          <Button onClick={props.onCancel} disabled={pending}>
            Annuler
          </Button>
        )}
      </div>
    </form>
  );
}
