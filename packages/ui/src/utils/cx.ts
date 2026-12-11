/** Joins the truthy class names: `cx(styles.button, block && styles.block)`. */
export function cx(...names: Array<string | false | null | undefined>): string {
  return names.filter(Boolean).join(" ");
}
