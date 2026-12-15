import { Banner, Button, Card, Link, Page, PageTitle, SectionTitle, SegmentedControl, SideNav, Spinner, TextField } from "@terramath/ui";
import { CircleCheck, KeyRound } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Navigate, useParams } from "react-router";
import { useCurrentUser } from "../auth/useCurrentUser.ts";
import { CONSOLE_BILLING_URL, CONSOLE_KEYS_URL } from "../byok/console.ts";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { errorMessage, LEVEL_LABELS } from "../i18n/labels.ts";
import { useMapPreferences } from "../notions/useMapPreferences.ts";
import { DomainLevelsField } from "../student/DomainLevelsField.tsx";
import { FavouriteDomainsField } from "../student/FavouriteDomainsField.tsx";
import { LevelField } from "../student/LevelField.tsx";
import { useStudent } from "../student/useStudent.ts";
import { UsageSection } from "../usage/UsageSection.tsx";
import styles from "./SettingsPage.module.css";

const verifiedAt = new Intl.DateTimeFormat("fr-FR", { dateStyle: "medium", timeStyle: "short" });

/*
 * The sections of the settings: the student (who studies, at what level, which domains), how
 * their map of notions starts, the account (who signs in, with which Anthropic key), and what
 * that key was charged. Each has its own address,
 * `/parametres/<slug>`.
 */
type SectionProps = {
  /** Opens the "Affichage" dialog (theme, contrast, motion, text size, colours). */
  onOpenDisplay: () => void;
};

const SECTIONS: ReadonlyArray<{ slug: string; label: string; Content: (props: SectionProps) => ReactNode }> = [
  { slug: "profil", label: "Profil", Content: ProfileSection },
  { slug: "carte", label: "Carte", Content: MapSection },
  { slug: "compte", label: "Compte", Content: AccountSection },
  { slug: "consommation", label: "Consommation", Content: UsageSection },
];

export const SETTINGS_HOME = "/parametres/profil";

/** The settings: the sections on the left (above, on a phone), the chosen one beside them. */
export function SettingsPage({ onOpenDisplay }: SectionProps) {
  const { section } = useParams();
  const shown = SECTIONS.find((s) => s.slug === section);
  // `/parametres` alone, or a section that does not exist, leads to the first one.
  if (!shown) return <Navigate to={SETTINGS_HOME} replace />;

  return (
    <Page width="wide">
      <PageTitle>Paramètres</PageTitle>
      <div className={styles.layout}>
        <SideNav
          aria-label="Paramètres"
          current={`/parametres/${shown.slug}`}
          items={SECTIONS.map((s) => ({ label: s.label, href: `/parametres/${s.slug}` }))}
        />
        <shown.Content onOpenDisplay={onOpenDisplay} />
      </div>
    </Page>
  );
}

/**
 * The student: the level they identify with and the domains they prefer, chosen or changed in
 * place, saved at once.
 */
function ProfileSection() {
  const { state, declareLevel, chooseFavouriteDomains, setDomainLevel } = useStudent();
  const [error, setError] = useState<string | null>(null);

  async function save(action: () => Promise<void>) {
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(errorMessage(err));
    }
  }

  return (
    <div className={styles.blocks}>
      <section aria-labelledby="profile-title" className={styles.section}>
        <SectionTitle id="profile-title">Profil</SectionTitle>
        <p className={styles.text}>
          Le niveau auquel tu t’identifies. L’app met en avant ce qui est de ton niveau, sur la carte des notions
          par exemple, sans rien te cacher du reste. Tant que tu n’en as pas choisi, rien n’est personnalisé.
        </p>
        {state.kind === "loading" && (
          <p className={styles.text} role="status">
            <Spinner size={14} /> Chargement…
          </p>
        )}
        {state.kind === "error" && (
          <Banner variant="critical" title="Impossible de charger ton profil.">
            {state.message}
          </Banner>
        )}
        {state.kind === "ready" && (
          <>
            {error && <Banner variant="critical">{error}</Banner>}
            <LevelField
              value={state.student.level}
              onChange={(level) => void save(() => declareLevel(level))}
              hint={state.student.level ? `Tu t’identifies au niveau ${LEVEL_LABELS[state.student.level]}.` : "Tu n’as pas encore choisi de niveau."}
            />
          </>
        )}
      </section>

      {state.kind === "ready" && (
        <section aria-labelledby="favourite-domains-title" className={styles.section}>
          <SectionTitle id="favourite-domains-title">Domaines préférés</SectionTitle>
          <p className={styles.text}>
            Les domaines que tu travailles en ce moment. La page de chacun s’ouvre sur ton niveau, avec de quoi le
            travailler, et la carte des notions s’ouvre sur eux ; tu peux toujours en choisir d’autres sur place.
            Sans aucun domaine coché, elle les montre tous.
          </p>
          <FavouriteDomainsField
            value={state.student.favouriteDomains}
            onChange={(domains) => void save(() => chooseFavouriteDomains(domains))}
          />
        </section>
      )}

      {state.kind === "ready" && state.student.favouriteDomains.length > 0 && (
        <section aria-labelledby="domain-levels-title" className={styles.section}>
          <SectionTitle id="domain-levels-title">Niveau par domaine</SectionTitle>
          <p className={styles.text}>
            Chaque domaine préféré suit ton niveau, tant que tu ne lui en choisis pas un autre : tu peux être en L3
            et reprendre un domaine au niveau L1–L2. Ce choix est gardé si tu retires le domaine de tes préférés.
          </p>
          <DomainLevelsField
            domains={state.student.favouriteDomains}
            level={state.student.level}
            value={state.student.domainLevels}
            onChange={(domain, level) => void save(() => setDomainLevel(domain, level))}
          />
        </section>
      )}
    </div>
  );
}

const SET_ASIDE_OPTIONS = [
  { value: "veiled", label: "Voilé" },
  { value: "hidden", label: "Masqué" },
] as const;

const REACH_OPTIONS = [
  { value: "neighbours", label: "Voisins" },
  { value: "chain", label: "Chaîne" },
] as const;

/**
 * How the map of notions starts, for what is not the student's (level, favourite domains: in
 * the profile). Kept on this device, saved at once; the map's panel still changes each of them
 * for the visit.
 */
function MapSection() {
  const { preferences, update } = useMapPreferences();
  return (
    <section aria-labelledby="map-title" className={styles.section}>
      <SectionTitle id="map-title">Carte</SectionTitle>
      <p className={styles.text}>
        Comment la carte des notions s’ouvre. Ces réglages sont gardés sur cet appareil, pas sur ton compte ; tu peux
        toujours les changer sur la carte, le temps d’une visite. Ton niveau et tes domaines préférés se choisissent
        dans le <Link href="/parametres/profil">Profil</Link>.
      </p>
      <SegmentedControl
        label="Ce qui est écarté"
        hint="Les notions hors de tes filtres : voilées sous la brume, ou retirées de la carte."
        options={SET_ASIDE_OPTIONS}
        value={preferences.setAside}
        onChange={(setAside) => update({ setAside })}
      />
      <SegmentedControl
        label="Portée d’un focus"
        hint="Ce que garde « Voir ses chemins » : les voisins directs d’une notion, ou toute sa chaîne."
        options={REACH_OPTIONS}
        value={preferences.reach}
        onChange={(reach) => update({ reach })}
      />
    </section>
  );
}

/** The account: the address the user signs in with, their Anthropic API key (BYOK), and the display. */
function AccountSection({ onOpenDisplay }: SectionProps) {
  const { current } = useCurrentUser();
  const email = current.kind === "signedIn" ? current.user.email : undefined;

  return (
    <div className={styles.blocks}>
      <section aria-labelledby="account-title" className={styles.section}>
        <SectionTitle id="account-title">Compte</SectionTitle>
        {email && (
          <p className={styles.text}>
            Tu es connecté·e avec l’adresse <span className={styles.email}>{email}</span>.
          </p>
        )}
      </section>
      <section aria-labelledby="display-title" className={styles.section}>
        <SectionTitle as="h3" id="display-title">
          Affichage
        </SectionTitle>
        <p className={styles.text}>
          Thème, taille du texte, contraste, animations et couleurs. Ces réglages sont gardés sur cet appareil
          seulement, pas sur ton compte.
        </p>
        <div className={styles.actions}>
          <Button onClick={onOpenDisplay}>Régler l’affichage</Button>
        </div>
      </section>
      <AnthropicKeySection />
    </div>
  );
}

function AnthropicKeySection() {
  const { state, save, remove } = useAnthropicKey();
  const [replacing, setReplacing] = useState(false);

  return (
    <section aria-labelledby="anthropic-key-title" className={styles.section}>
      <SectionTitle as="h3" id="anthropic-key-title">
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
