import { Banner, Card, SectionTitle, SegmentedControl, Spinner } from "@terramath/ui";
import { type UsageBucket, type UsagePeriod, type UsageSplit } from "@terramath/sdk";
import { useState } from "react";
import { formatCost } from "../quiz/formatUsage.ts";
import { formatLongDate, longBucketLabel } from "./format.ts";
import { UsageChart } from "./UsageChart.tsx";
import { totalOf } from "./total.ts";
import { useUsageReport } from "./useUsageReport.ts";
import styles from "./UsageSection.module.css";

const PERIOD_OPTIONS = [
  { value: "day", label: "Jour" },
  { value: "week", label: "Semaine" },
  { value: "month", label: "Mois" },
] as const satisfies ReadonlyArray<{ value: UsagePeriod; label: string }>;

const PERIOD_TITLES: Record<UsagePeriod, string> = {
  day: "Par jour · 30 derniers jours",
  week: "Par semaine · 12 dernières semaines",
  month: "Par mois · 12 derniers mois",
};
const PERIOD_CAPTIONS: Record<UsagePeriod, string> = {
  day: "Coût par jour",
  week: "Coût par semaine",
  month: "Coût par mois",
};
const count = new Intl.NumberFormat("fr-FR");

/** What Claude cost the user: all-time total, then per day / week / month. A section of the settings. */
export function UsageSection() {
  const [period, setPeriod] = useState<UsagePeriod>("day");
  const state = useUsageReport(period);

  return (
    <section aria-labelledby="usage-title" className={styles.page}>
      <header className={styles.header}>
        <SectionTitle id="usage-title">Consommation</SectionTitle>
        {state.kind === "ok" && (
          <p className={styles.since}>Depuis la création du compte, le {formatLongDate(state.report.since)}</p>
        )}
      </header>

      {state.kind === "loading" && (
        <p className={styles.muted} role="status">
          <Spinner size={14} />
          Chargement de la consommation…
        </p>
      )}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de charger la consommation.">
          {state.message}
        </Banner>
      )}
      {state.kind === "ok" && (
        <>
          <Total split={state.report.total} />

          <section aria-labelledby="usage-history-title" className={styles.section}>
            <SegmentedControl aria-label="Découpage" value={period} onChange={setPeriod} options={PERIOD_OPTIONS} />
            <SectionTitle as="h3" id="usage-history-title">
              {PERIOD_TITLES[period]}
            </SectionTitle>
            <UsageChart period={state.report.period} buckets={state.report.buckets} />
            <UsageTable period={state.report.period} buckets={state.report.buckets} />
          </section>

          <p className={styles.note}>
            Ces montants sont facturés sur ta clé API Anthropic, calculés avec la grille de prix du jour de chaque appel.
            Le montant exact reste celui de la Console Anthropic.
          </p>
        </>
      )}
    </section>
  );
}

function Total({ split }: { split: UsageSplit }) {
  const total = totalOf(split);
  return (
    <Card className={styles.total}>
      <span className={styles.amount}>{formatCost(total)}</span>
      <dl className={styles.split}>
        <div>
          <dt>Génération</dt>
          <dd>{formatCost(split.generation)}</dd>
        </div>
        <div>
          <dt>Correction</dt>
          <dd>{formatCost(split.grading)}</dd>
        </div>
        <div>
          <dt>Tutorat</dt>
          <dd>{formatCost(split.tutoring)}</dd>
        </div>
      </dl>
      <p className={styles.detail}>
        {count.format(total.calls)} appels · {count.format(total.inputTokens)} tokens en entrée ·{" "}
        {count.format(total.outputTokens)} en sortie · {count.format(total.webSearches)} recherches web
      </p>
    </Card>
  );
}

const amount = new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** Amounts in the table: the unit is in the caption, "< 0,01" for a non-zero cent fraction. */
const cell = (usage: { costUsd: number }) =>
  usage.costUsd > 0 && usage.costUsd < 0.01 ? `< ${amount.format(0.01)}` : amount.format(usage.costUsd);

/** The same data as the chart, as a table: only the periods with usage, newest first. */
function UsageTable({ period, buckets }: { period: UsagePeriod; buckets: UsageBucket[] }) {
  const rows = buckets.filter((b) => totalOf(b).calls > 0).reverse();
  if (rows.length === 0) return <p className={styles.muted}>Aucun appel à Claude sur cette période.</p>;

  const generation = rows.reduce((sum, b) => sum + b.generation.costUsd, 0);
  const grading = rows.reduce((sum, b) => sum + b.grading.costUsd, 0);
  const tutoring = rows.reduce((sum, b) => sum + b.tutoring.costUsd, 0);
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <caption>{PERIOD_CAPTIONS[period]}, en dollars US</caption>
        <thead>
          <tr>
            <th scope="col">Période</th>
            <th scope="col">Génération</th>
            <th scope="col">Correction</th>
            <th scope="col">Tutorat</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b) => (
            <tr key={b.start}>
              <th scope="row">{longBucketLabel(period, b.start)}</th>
              <td>{cell(b.generation)}</td>
              <td>{cell(b.grading)}</td>
              <td>{cell(b.tutoring)}</td>
              <td>{cell(totalOf(b))}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total ($US)</th>
            <td>{cell({ costUsd: generation })}</td>
            <td>{cell({ costUsd: grading })}</td>
            <td>{cell({ costUsd: tutoring })}</td>
            <td>{cell({ costUsd: generation + grading + tutoring })}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
