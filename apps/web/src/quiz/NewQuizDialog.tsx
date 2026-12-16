import { DOMAINS, LEVELS, startingQuizCriteria, type Level, type QuizInput } from "@terramath/sdk";
import { Banner, Button, Checkbox, CheckboxGroup, Dialog, Switch, TextButton } from "@terramath/ui";
import { useState } from "react";
import { DOMAIN_LABELS, errorMessage, LEVEL_LABELS } from "../i18n/labels.ts";
import { capitalized } from "../notions/filters.ts";
import { formCriteria, formLevels, toggled, type QuizForm } from "./customQuiz.ts";
import styles from "./NewQuizDialog.module.css";

/** The fifteen domains, in the order of their French names. */
const SORTED = [...DOMAINS].sort((a, b) => DOMAIN_LABELS[a].localeCompare(DOMAIN_LABELS[b], "fr"));

type Props = {
  open: boolean;
  onClose: () => void;
  /** The student's profile, where the form starts from each time it opens: nothing is remembered. */
  student: { level: Level | null; favouriteDomains: readonly (typeof DOMAINS)[number][] };
  /** Criteria to start from instead of the profile's (a link from a domain in focus). */
  initial?: QuizInput | null;
  /** Asks for the quiz; throws on failure (the dialog then says why and stays open). */
  onStart: (criteria: QuizInput) => Promise<void>;
};

/**
 * A custom quiz: the student chooses its domains and its levels, starting from their profile.
 * Give it a new `key` each time it opens, so that it starts again from the profile.
 */
export function NewQuizDialog({ open, onClose, student, initial, onStart }: Props) {
  const [form, setForm] = useState<QuizForm>(() => ({ ...(initial ?? startingQuizCriteria(student)), onlyMyLevel: false }));
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { level } = student;
  const criteria = formCriteria(form, level);
  const levels = formLevels(form, level);
  const allDomains = form.domains.length === DOMAINS.length;

  async function start() {
    if (!criteria) return;
    setPending(true);
    setError(null);
    try {
      await onStart(criteria);
      onClose();
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      width="wide"
      title="Nouveau quiz"
      description="Trois questions dans les domaines et aux niveaux de ton choix. Elles viennent de la banque quand elle en a, gratuitement ; sinon Claude les rédige, sur ta clé."
      footer={
        <>
          <Button variant="invisible" onClick={onClose} disabled={pending}>
            Annuler
          </Button>
          <Button variant="primary" onClick={() => void start()} disabled={!criteria} loading={pending}>
            Lancer le quiz
          </Button>
        </>
      }
    >
      <div className={styles.form}>
        {error && <Banner variant="critical">{error}</Banner>}
        <div className={styles.domains}>
          <CheckboxGroup legend="Domaines" density="compact" columns={3}>
            {SORTED.map((domain) => (
              <Checkbox
                key={domain}
                label={capitalized(DOMAIN_LABELS[domain])}
                checked={form.domains.includes(domain)}
                onChange={(on) => setForm({ ...form, domains: toggled(form.domains, domain, on) })}
              />
            ))}
          </CheckboxGroup>
          <TextButton tone="muted" onClick={() => setForm({ ...form, domains: allDomains ? [] : [...DOMAINS] })}>
            {allDomains ? "Tout décocher" : "Tous les domaines"}
          </TextButton>
        </div>
        <CheckboxGroup legend="Niveaux" inline>
          {LEVELS.map((l) => (
            <Checkbox
              key={l}
              label={LEVEL_LABELS[l]}
              checked={levels.includes(l)}
              disabled={form.onlyMyLevel && level !== null}
              onChange={(on) => setForm({ ...form, levels: toggled(form.levels, l, on) })}
            />
          ))}
        </CheckboxGroup>
        {level !== null && (
          <Switch
            label="Mon niveau seulement"
            hint={`Seulement des questions ${LEVEL_LABELS[level]}, sans les niveaux en dessous.`}
            checked={form.onlyMyLevel}
            onChange={(onlyMyLevel) => setForm({ ...form, onlyMyLevel })}
          />
        )}
      </div>
    </Dialog>
  );
}
