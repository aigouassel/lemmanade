import { CheckCircleFillIcon, KeyIcon, LinkExternalIcon } from "@primer/octicons-react";
import { Banner, Button, Flash, FormControl, Heading, Link, Spinner, Text, TextInput } from "@primer/react";
import { useState, type FormEvent } from "react";
import { CONSOLE_BILLING_URL, CONSOLE_KEYS_URL } from "../byok/console.ts";
import { errorMessage, useAnthropicKey } from "../byok/useAnthropicKey.ts";
import styles from "./SettingsPage.module.css";


const formatDate = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/** Account settings. For now: the user's own Anthropic API key (BYOK). */
export function SettingsPage() {
  return (
    <>
      <Heading as="h1" className={styles.title}>
        Paramètres
      </Heading>
      <AnthropicKeySection />
    </>
  );
}

function AnthropicKeySection() {
  const { state, save, remove } = useAnthropicKey();
  const [replacing, setReplacing] = useState(false);

  return (
    <section aria-labelledby="anthropic-key-title" className={styles.section}>
      <Heading as="h2" id="anthropic-key-title" className={styles.subhead}>
        Clé API Anthropic
      </Heading>
      <Text as="p" className={styles.muted}>
        lemmanade utilise ta propre clé pour générer et corriger tes quiz : les appels sont facturés sur ton compte
        Anthropic. Elle est vérifiée auprès d'Anthropic, stockée chiffrée, et ne t'est jamais réaffichée.
      </Text>
      <Text as="p" className={styles.muted}>
        L'API se paie à part de l'abonnement Claude (Pro, Max) : ton compte API doit avoir du crédit, sinon la clé
        est acceptée mais la génération échoue.{" "}
        <Link href={CONSOLE_BILLING_URL} target="_blank" rel="noreferrer">
          Voir mon crédit dans la Console <LinkExternalIcon size={12} />
        </Link>
      </Text>

      {state.kind === "loading" && <Spinner size="small" />}
      {state.kind === "error" && <Banner variant="critical" title="Impossible de charger ta clé" description={state.message} />}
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
      {error && <Flash variant="danger">{error}</Flash>}
      <div className={styles.keyRow}>
        <KeyIcon size={24} className={styles.keyIcon} />
        <div className={styles.keyText}>
          <code className={styles.hint}>{props.hint}</code>
          <Text className={styles.verified}>
            <CheckCircleFillIcon size={12} /> Vérifiée le {formatDate.format(new Date(props.verifiedAt))}
          </Text>
        </div>
        <div className={styles.keyActions}>
          {confirming ? (
            <>
              <Button size="small" onClick={() => setConfirming(false)} disabled={pending}>
                Annuler
              </Button>
              <Button size="small" variant="danger" onClick={remove} loading={pending}>
                Confirmer la suppression
              </Button>
            </>
          ) : (
            <>
              <Button size="small" onClick={props.onReplace}>
                Remplacer
              </Button>
              <Button size="small" variant="danger" onClick={() => setConfirming(true)}>
                Supprimer
              </Button>
            </>
          )}
        </div>
      </div>
    </>
  );
}

function KeyForm(props: { onSave: (key: string) => Promise<void>; onCancel?: () => void }) {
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
    <form onSubmit={submit} className={styles.form}>
      <FormControl required>
        <FormControl.Label>Clé API</FormControl.Label>
        <TextInput
          type="password"
          autoComplete="off"
          spellCheck={false}
          placeholder="sk-ant-…"
          block
          value={key}
          onChange={(e) => setKey(e.target.value)}
          leadingVisual={KeyIcon}
          className={styles.keyInput}
        />
        {error ? (
          <FormControl.Validation variant="error">{error}</FormControl.Validation>
        ) : (
          <FormControl.Caption>
            Pas encore de clé ?{" "}
            <Link href={CONSOLE_KEYS_URL} target="_blank" rel="noreferrer">
              Crée-la dans la Console Anthropic <LinkExternalIcon size={12} />
            </Link>
          </FormControl.Caption>
        )}
      </FormControl>
      <div className={styles.formActions}>
        <Button type="submit" variant="primary" loading={pending}>
          Vérifier et enregistrer
        </Button>
        {props.onCancel && (
          <Button type="button" onClick={props.onCancel} disabled={pending}>
            Annuler
          </Button>
        )}
      </div>
    </form>
  );
}
