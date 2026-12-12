import type { ReactNode } from "react";
import { useLinkComponent } from "../../provider/LinkProvider.tsx";
import { cx } from "../../utils/cx.ts";
import styles from "./DataTable.module.css";

export type DataTableColumn<T> = {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  /** A share of the table ("40%"), so columns stay put as rows change. */
  width?: string;
  /** The column that names the row: a row header (<th scope="row">) for screen readers. */
  rowHeader?: boolean;
};

export type DataTableProps<T> = {
  columns: ReadonlyArray<DataTableColumn<T>>;
  rows: ReadonlyArray<T>;
  rowKey: (row: T) => string;
  /** Names the table (a <caption>, visually hidden): "Fiches de la bibliothèque". */
  caption: string;
  /** Shown in place of the rows when there are none. */
  empty?: ReactNode;
  /** A line above the table ("3 fiches sur 4"), announced when it changes (a live region). */
  summary?: ReactNode;
  /** `compact`: tighter rows and smaller text, to see more rows at once (a long list to scan). */
  density?: "comfortable" | "compact";
  /**
   * Makes the whole row lead somewhere. The row header's content becomes the link (one target
   * for the keyboard and screen readers, named by that content), stretched over the row for a
   * pointer. The other cells must then hold nothing interactive.
   */
  rowHref?: (row: T) => string;
  className?: string;
};

/**
 * Rows of data with column headers: one item per row. On a narrow screen the table keeps its
 * columns and scrolls sideways, in a region that can take focus (keyboard scrolling).
 */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  caption,
  empty,
  summary,
  density = "comfortable",
  rowHref,
  className,
}: DataTableProps<T>) {
  const RouterLink = useLinkComponent();
  return (
    <div className={cx(styles.root, className)}>
      {summary !== undefined && (
        <p className={styles.summary} aria-live="polite">
          {summary}
        </p>
      )}
      <div className={styles.scroll} role="region" aria-label={caption} tabIndex={0}>
        <table className={cx(styles.table, density === "compact" && styles.compact)}>
          <caption className={styles.caption}>{caption}</caption>
          <colgroup>
            {columns.map((c) => (
              <col key={c.key} {...(c.width ? { style: { width: c.width } } : {})} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} scope="col" className={styles.header}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && empty !== undefined ? (
              <tr>
                <td colSpan={columns.length} className={styles.empty}>
                  {empty}
                </td>
              </tr>
            ) : (
              rows.map((row) => (
                <tr key={rowKey(row)} className={cx(styles.row, rowHref && styles.linkedRow)}>
                  {columns.map((c) =>
                    c.rowHeader ? (
                      <th key={c.key} scope="row" className={cx(styles.cell, styles.rowHeader)}>
                        {rowHref ? (
                          <RouterLink href={rowHref(row)} className={styles.rowLink}>
                            {c.cell(row)}
                          </RouterLink>
                        ) : (
                          c.cell(row)
                        )}
                      </th>
                    ) : (
                      <td key={c.key} className={styles.cell}>
                        {c.cell(row)}
                      </td>
                    ),
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
