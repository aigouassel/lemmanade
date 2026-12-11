import { cx } from "../../utils/cx.ts";
import styles from "./Logo.module.css";

/** The lemon, alone: favicon-sized mark. Decorative next to the wordmark. */
export function LemonMark({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={styles.mark}>
      <g transform="rotate(-32 12 12)">
        <ellipse cx="12" cy="12" rx="8.2" ry="6.4" fill="#EFC531" />
        <circle cx="3.6" cy="12" r="1.6" fill="#EFC531" />
        <circle cx="20.4" cy="12" r="1.6" fill="#EFC531" />
        <path d="M7 10.5c1.5-2 4-2.6 6-2" stroke="#FFF6CF" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  );
}

/** The lemon and the wordmark "lemmanade", in the serif. */
export function Logo({ size = "md", className }: { size?: "md" | "lg"; className?: string }) {
  return (
    <span className={cx(styles.logo, styles[size], className)}>
      <LemonMark size={size === "lg" ? 28 : 22} />
      lemmanade
    </span>
  );
}
