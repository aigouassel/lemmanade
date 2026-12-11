import { addUsage, USAGE_PERIODS, type UsageAmount, type UsageBucket, type UsagePeriod } from "@lemmanade/shared";
import { Banner, Heading, SegmentedControl, Spinner, Text } from "@primer/react";
import { useState } from "react";
import { formatCost } from "../quiz/formatUsage.ts";
import { formatLongDate, longBucketLabel } from "../usage/format.ts";
import { UsageChart } from "../usage/UsageChart.tsx";
import { useUsageReport } from "../usage/useUsageReport.ts";
import styles from "./UsagePage.module.css";

const PERIOD_LABELS: Record<UsagePeriod, string> = { day: "Jour", week: "Semaine", month: "Mois" };
const PERIOD_SPANS: Record<UsagePeriod, string> = {
  day: "30 derniers jours",
  week: "12 dernières semaines",
  month: "12 derniers mois",
};
const count = new Intl.NumberFormat("fr-FR");

/** What Claude cost the user: all-time total, then per day / week / month. */
export function UsagePage() {
  const [period, setPeriod] = useState<UsagePeriod>("day");
  const state = useUsageReport(period);

  return (
    <>
      <Heading as="h1" className={styles.title}>
        Consommation
      </Heading>
      <Text as="p" className={styles.muted}>
        Ce que coûtent les appels à Claude, facturés sur ta clé API Anthropic. Le montant exact reste celui de la
        Console Anthropic : ces chiffres sont calculés avec la grille de prix du jour de chaque appel.
      </Text>

      {state.kind === "loading" && <Spinner size="medium" className={styles.loading} />}
      {state.kind === "error" && (
        <Banner variant="critical" title="Impossible de charger la consommation" description={state.message} />
      )}
      {state.kind === "ok" && (
        <>
          <section aria-labelledby="usage-total-title" className={styles.section}>
            <Heading as="h2" id="usage-total-title" className={styles.subhead}>
              Depuis la création de ton compte
            </Heading>
            <TotalTiles
              since={state.report.since}
              generation={state.report.total.generation}
              grading={state.report.total.grading}
            />
          </section>

          <section aria-labelledby="usage-history-title" className={styles.section}>
            <div className={styles.historyHeader}>
              <Heading as="h2" id="usage-history-title" className={styles.subheadInline}>
                Par période <span className={styles.span}>· {PERIOD_SPANS[period]}</span>
              </Heading>
              <SegmentedControl
                aria-label="Découpage"
                size="small"
                onChange={(i) => setPeriod(USAGE_PERIODS[i] ?? "day")}
              >
                {USAGE_PERIODS.map((p) => (
                  <SegmentedControl.Button key={p} selected={p === period}>
                    {PERIOD_LABELS[p]}
                  </SegmentedControl.Button>
                ))}
              </SegmentedControl>
            </div>
            <UsageChart period={state.report.period} buckets={state.report.buckets} />
            <UsageTable period={state.report.period} buckets={state.report.buckets} />
          </section>
        </>
      )}
    </>
  );
}

function TotalTiles({ since, generation, grading }: { since: string; generation: UsageAmount; grading: UsageAmount }) {
  const total = addUsage(generation, grading);
  return (
    <div className={styles.tiles}>
      <div className={`${styles.tile} ${styles.mainTile}`}>
        <span className={styles.tileLabel}>Total depuis le {formatLongDate(since)}</span>
        <span className={styles.hero}>{formatCost(total)}</span>
        <span className={styles.tileDetail}>
          {count.format(total.calls)} appels · {count.format(total.inputTokens)} tokens en entrée ·{" "}
          {count.format(total.outputTokens)} en sortie · {count.format(total.webSearches)} recherches web
        </span>
      </div>
      <div className={styles.tile}>
        <span className={styles.tileLabel}>Génération des quiz</span>
        <span className={styles.tileValue}>{formatCost(generation)}</span>
        <span className={styles.tileDetail}>{count.format(generation.calls)} appels</span>
      </div>
      <div className={styles.tile}>
        <span className={styles.tileLabel}>Correction des réponses</span>
        <span className={styles.tileValue}>{formatCost(grading)}</span>
        <span className={styles.tileDetail}>{count.format(grading.calls)} appels</span>
      </div>
    </div>
  );
}

/** The same data as the chart, as a table: only the periods with usage, newest first. */
function UsageTable({ period, buckets }: { period: UsagePeriod; buckets: UsageBucket[] }) {
  const rows = buckets.filter((b) => b.generation.calls + b.grading.calls > 0).reverse();
  if (rows.length === 0) {
    return <Text as="p" className={styles.muted}>Aucun appel à Claude sur cette période.</Text>;
  }
  return (
    <div className={styles.tableWrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">Période</th>
            <th scope="col">Génération</th>
            <th scope="col">Correction</th>
            <th scope="col">Total</th>
            <th scope="col">Tokens (entrée / sortie)</th>
            <th scope="col">Recherches web</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((b) => {
            const total = addUsage(b.generation, b.grading);
            return (
              <tr key={b.start}>
                <th scope="row">{longBucketLabel(period, b.start)}</th>
                <td>{formatCost(b.generation)}</td>
                <td>{formatCost(b.grading)}</td>
                <td className={styles.strong}>{formatCost(total)}</td>
                <td>
                  {count.format(total.inputTokens)} / {count.format(total.outputTokens)}
                </td>
                <td>{count.format(total.webSearches)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
