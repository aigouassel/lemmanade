import {
  Banner,
  Button,
  GradeMark,
  Link,
  Page,
  PageTitle,
  RegistryItem,
  RegistryList,
  RegistryRow,
  Spinner,
  Tag,
  TextButton,
} from "@lemmanade/ui";
import { type QuizSummary, score } from "@lemmanade/shared";
import { Plus } from "lucide-react";
import { useState } from "react";
import { ApiError, apiRequest } from "../api.ts";
import { FailureAction } from "../byok/FailureAction.tsx";
import { useAnthropicKey } from "../byok/useAnthropicKey.ts";
import { apiErrorMessage, BADGE_LABELS, DOMAIN_LABELS, GENERATION_FAILURE_LABELS } from "../i18n/labels.ts";
import { domainTone } from "../quiz/domainColors.ts";
import { quizCost } from "../quiz/formatUsage.ts";
import { useRegistry } from "../quiz/useRegistry.ts";
import styles from "./HomePage.module.css";

const errorMessage = (err: unknown) =>
  err instanceof ApiError ? apiErrorMessage(err.code, err.status) : "Réponse inattendue du serveur.";

// `YYYY-MM-DD` dates are parsed as UTC midnight: format in UTC too, so the day doesn't shift.
const shortDate = new Intl.DateTimeFormat("fr-FR", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
const dateWithYear = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "ven. 11 déc.", with the year only when it isn't this one. */
function formatDate(isoDate: string): string {
  const date = new Date(isoDate);
  const thisYear = date.getUTCFullYear() === new Date().getFullYear();
  return (thisYear ? shortDate : dateWithYear).format(date);
}

/** "1,5 / 3", or "— / 3" while no question is corrected yet. Narrow no-break spaces around the slash. */
function formatScore(quiz: Extract<QuizSummary, { status: "ready" }>): string {
  const corrected = quiz.badges.some((b) => b !== "ungraded");
  const value = corrected ? String(score(quiz.badges)).replace(".", ",") : "—";
  return `${value} / 3`;
}

export function HomePage() {
  const { state, refresh, generating } = useRegistry();
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);
  const { state: keyState } = useAnthropicKey();
  // Generating a quiz needs the user's key: without one, invite them to add it instead.
  const missingKey = keyState.kind === "ready" && !keyState.status.present;

  async function startQuiz() {
    setStarting(true);
    setStartError(null);
    try {
      await apiRequest("POST", "/quizzes");
      // The new quiz appears as "generating"; the registry then polls until it is ready.
      await refresh();
    } catch (err) {
      setStartError(errorMessage(err));
    } finally {
      setStarting(false);
    }
  }

  async function removeQuiz(id: string) {
    try {
      await apiRequest("DELETE", `/quizzes/${id}`);
      await refresh();
    } catch (err) {
      setStartError(errorMessage(err));
    }
  }

  return (
    <Page>
      <PageTitle meta={state.kind === "ok" ? <Totals quizzes={state.quizzes} /> : undefined}>Registre</PageTitle>

      {missingKey && (
        <Banner
          variant="warning"
          title="Ajoute ta clé API Anthropic."
          action={
            <Link href="/parametres" tone="inherit">
              Ajouter ma clé
            </Link>
          }
        >
          Claude génère et corrige tes quiz avec ta propre clé. Elle est vérifiée et stockée chiffrée.
        </Banner>
      )}

      <Button
        variant="primary"
        block="narrow"
        leadingIcon={<Plus size={18} strokeWidth={1.75} aria-hidden="true" />}
        loading={starting}
        disabled={keyState.kind !== "ready" || missingKey || generating}
        onClick={() => void startQuiz()}
      >
        {generating ? "Quiz en préparation…" : "Nouveau quiz"}
      </Button>
      {startError && <Banner variant="critical">{startError}</Banner>}

      {state.kind === "loading" && (
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Chargement du registre…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de charger les quiz.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ok" && (
        <Registry quizzes={state.quizzes} missingKey={missingKey} onRemove={(id) => void removeQuiz(id)} />
      )}
    </Page>
  );
}

/** "12 soirs · 30 questions corrigées · 21 justes · 5 partielles": ready quizzes only. */
function Totals({ quizzes }: { quizzes: QuizSummary[] }) {
  const ready = quizzes.filter((q) => q.status === "ready");
  if (ready.length === 0) return null;
  const graded = ready.flatMap((q) => q.badges).filter((b) => b === "correct" || b === "partial" || b === "incorrect");
  const plural = (n: number, one: string, many: string) => `${n} ${n > 1 ? many : one}`;
  return (
    <>
      {[
        plural(ready.length, "soir", "soirs"),
        plural(graded.length, "question corrigée", "questions corrigées"),
        plural(graded.filter((b) => b === "correct").length, "juste", "justes"),
        plural(graded.filter((b) => b === "partial").length, "partielle", "partielles"),
      ].join(" · ")}
    </>
  );
}

function Registry({
  quizzes,
  missingKey,
  onRemove,
}: {
  quizzes: QuizSummary[];
  missingKey: boolean;
  onRemove: (id: string) => void;
}) {
  if (quizzes.length === 0) {
    return (
      <p className={styles.empty}>
        Aucun quiz pour l’instant.{" "}
        {missingKey
          ? "Une fois ta clé ajoutée, lance ton premier soir : trois questions, une par niveau."
          : "Lance ton premier soir : trois questions, une par niveau."}
      </p>
    );
  }

  return (
    <RegistryList label="Quiz">
      {quizzes.map((q) => (
        <RegistryItem key={q.id}>
          <Row quiz={q} onRemove={onRemove} />
        </RegistryItem>
      ))}
    </RegistryList>
  );
}

function Row({ quiz, onRemove }: { quiz: QuizSummary; onRemove: (id: string) => void }) {
  const date = formatDate(quiz.date);

  switch (quiz.status) {
    case "generating":
      return <RegistryRow status="generating" date={date} statusLabel="En préparation" />;
    case "failed":
      return (
        <RegistryRow
          status="failed"
          date={date}
          statusLabel="Échec"
          reason={
            <>
              {GENERATION_FAILURE_LABELS[quiz.failure]} <FailureAction failure={quiz.failure} />
            </>
          }
          actions={
            <TextButton tone="muted" onClick={() => onRemove(quiz.id)}>
              Retirer ce quiz
            </TextButton>
          }
        />
      );
    case "ready": {
      const cost = quizCost(quiz.usage, quiz.fromBank);
      return (
        <RegistryRow
          status="ready"
          date={date}
          href={`/quiz/${quiz.id}`}
          score={formatScore(quiz)}
          cost={cost?.amount ?? ""}
          {...(cost ? { costDetail: cost.detail } : {})}
          tags={quiz.domains.map((d) => (
            <Tag key={d} tone={domainTone(d)}>
              {DOMAIN_LABELS[d]}
            </Tag>
          ))}
          grades={quiz.badges.map((b, i) => (
            <GradeMark key={i} grade={b} label={`Question ${i + 1} : ${BADGE_LABELS[b]}`} />
          ))}
        />
      );
    }
  }
}
