import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import { Skeleton } from "../Skeleton/Skeleton.tsx";
import { Spinner } from "../Spinner/Spinner.tsx";
import styles from "./RegistryRow.module.css";

type Common = {
  /** The quiz's name on the row: "Silent Orbit". The day goes in the list's heading. */
  title: string;
  className?: string;
};

export type RegistryRowProps = Common &
  (
    | {
        status: "ready";
        /** The quiz page: the whole row is the link. */
        href: string;
        /** "1,5 / 3", or "— / 3" before any correction. */
        score: string;
        /** "0,51 $US" */
        cost: string;
        /** The detail shown on hover: "Génération 0,22 $US · Correction 0,29 $US". */
        costDetail?: string;
        /** The domain tags. */
        tags: ReactNode;
        /** One GradeMark per question. */
        grades: ReactNode;
      }
    | {
        status: "generating";
        /** "En préparation" */
        statusLabel: string;
      }
    | {
        status: "failed";
        /** "Échec" */
        statusLabel: string;
        /** Why, and what to do: the reason, then a Link ("Paramètres"). */
        reason: ReactNode;
        /** Actions on the failed quiz (remove it). */
        actions?: ReactNode;
      }
  );

/**
 * One quiz in the registry. Ready, the whole row links to the quiz; in preparation, skeleton
 * tags stand in for the domains; failed, the reason and its fix replace them.
 */
export function RegistryRow(props: RegistryRowProps) {
  const Link = useLinkComponent();
  const { title, className } = props;

  if (props.status === "ready") {
    return (
      <Link href={props.href} className={cx(styles.row, styles.link, className)}>
        <div className={styles.line}>
          <span className={styles.title}>{title}</span>
          <span className={styles.figures}>
            <span className={styles.score}>{props.score}</span>
            <span className={styles.cost} {...(props.costDetail ? { title: props.costDetail } : {})}>
              {props.cost}
            </span>
          </span>
        </div>
        <div className={styles.line}>
          <div className={styles.tags}>{props.tags}</div>
          <div className={styles.grades}>{props.grades}</div>
        </div>
      </Link>
    );
  }

  if (props.status === "generating") {
    return (
      <div className={cx(styles.row, className)} aria-busy="true">
        <div className={styles.line}>
          <span className={styles.title}>{title}</span>
          <span className={styles.pending}>
            <Spinner size={14} />
            {props.statusLabel}
          </span>
        </div>
        <div className={styles.tags}>
          <Skeleton shape="tag" width={64} />
          <Skeleton shape="tag" width={72} />
          <Skeleton shape="tag" width={84} />
        </div>
      </div>
    );
  }

  return (
    <div className={cx(styles.row, styles.failedRow, className)}>
      <div className={styles.line}>
        <span className={styles.title}>{title}</span>
        <span className={styles.failed}>
          <TriangleAlert size={15} strokeWidth={2} aria-hidden="true" />
          {props.statusLabel}
        </span>
      </div>
      <p className={styles.reason}>{props.reason}</p>
      {props.actions && <div className={styles.actions}>{props.actions}</div>}
    </div>
  );
}

/** The registry's list: hairlines between rows, one above the first. */
export function RegistryList({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <ul className={styles.list} aria-label={label}>
      {children}
    </ul>
  );
}

export function RegistryItem({ children }: { children: ReactNode }) {
  return <li className={styles.item}>{children}</li>;
}
