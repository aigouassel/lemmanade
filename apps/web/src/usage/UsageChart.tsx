import { type UsageBucket, type UsagePeriod } from "@terramath/sdk";
import { totalOf } from "./total.ts";
import { useState } from "react";
import { formatCost } from "../quiz/formatUsage.ts";
import { longBucketLabel, niceScale, shortBucketLabel, tickLabel } from "./format.ts";
import styles from "./UsageChart.module.css";

type Props = { period: UsagePeriod; buckets: UsageBucket[] };

/**
 * Cost per period, stacked: generation at the bottom, then grading, then tutoring on top. Hand-drawn in HTML/CSS
 * (no chart library): one column per period, a tooltip on hover or keyboard focus.
 */
export function UsageChart({ period, buckets }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const totals = buckets.map((b) => totalOf(b).costUsd);
  const { top, ticks } = niceScale(Math.max(...totals));
  const pct = (cost: number) => `${(cost / top) * 100}%`;
  const hovered = active === null ? undefined : buckets[active];

  return (
    <figure className={styles.figure}>
      <ul className={styles.legend} aria-label="Légende">
        <li>
          <span className={`${styles.swatch} ${styles.generation}`} aria-hidden="true" />
          Génération des quiz
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.grading}`} aria-hidden="true" />
          Correction des réponses
        </li>
        <li>
          <span className={`${styles.swatch} ${styles.tutoring}`} aria-hidden="true" />
          Tutorat
        </li>
      </ul>

      <div className={styles.chart}>
        <div className={styles.yAxis} aria-hidden="true">
          {ticks.map((t) => (
            <span key={t} style={{ bottom: pct(t) }}>
              {formatCost({ costUsd: t, inputTokens: 0, outputTokens: 0, webSearches: 0 })}
            </span>
          ))}
        </div>

        <div className={styles.plot} onMouseLeave={() => setActive(null)}>
          {ticks.map((t) => (
            <span key={t} className={styles.gridline} style={{ bottom: pct(t) }} aria-hidden="true" />
          ))}

          <div className={styles.columns}>
            {buckets.map((b, i) => (
              <button
                key={b.start}
                type="button"
                className={`${styles.column} ${active === i ? styles.activeColumn : ""}`}
                aria-label={`${longBucketLabel(period, b.start)} : ${formatCost(totalOf(b))}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
              >
                {b.generation.costUsd > 0 && (
                  <span className={`${styles.segment} ${styles.generation}`} style={{ height: pct(b.generation.costUsd) }} />
                )}
                {b.grading.costUsd > 0 && (
                  <span className={`${styles.segment} ${styles.grading}`} style={{ height: pct(b.grading.costUsd) }} />
                )}
                {b.tutoring.costUsd > 0 && (
                  <span className={`${styles.segment} ${styles.tutoring}`} style={{ height: pct(b.tutoring.costUsd) }} />
                )}
              </button>
            ))}
          </div>

          {hovered && active !== null && (
            <div
              className={styles.tooltip}
              role="status"
              // Beside the column, on the side with more room: it never hides the bar it describes.
              {...(active < buckets.length / 2
                ? { style: { left: `${((active + 1) / buckets.length) * 100}%` }, "data-side": "right" }
                : { style: { left: `${(active / buckets.length) * 100}%` }, "data-side": "left" })}
            >
              <strong>{longBucketLabel(period, hovered.start)}</strong>
              <span>
                <span className={`${styles.swatch} ${styles.generation}`} aria-hidden="true" /> Génération{" "}
                <b>{formatCost(hovered.generation)}</b>
              </span>
              <span>
                <span className={`${styles.swatch} ${styles.grading}`} aria-hidden="true" /> Correction{" "}
                <b>{formatCost(hovered.grading)}</b>
              </span>
              <span>
                <span className={`${styles.swatch} ${styles.tutoring}`} aria-hidden="true" /> Tutorat{" "}
                <b>{formatCost(hovered.tutoring)}</b>
              </span>
              <span className={styles.tooltipTotal}>
                Total <b>{formatCost(totalOf(hovered))}</b>
              </span>
            </div>
          )}
        </div>

        <div className={styles.xAxis} aria-hidden="true">
          {buckets.map((b, i) => {
            const tick = tickLabel(period, i, buckets.length);
            return (
              <span key={b.start} className={tick === "minor" ? styles.minorTick : undefined}>
                {tick ? shortBucketLabel(period, b.start) : ""}
              </span>
            );
          })}
        </div>
      </div>
    </figure>
  );
}
