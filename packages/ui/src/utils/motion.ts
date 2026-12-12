/**
 * Whether to avoid motion: the system setting (prefers-reduced-motion), or the reader's own
 * choice in the app, written on <html> as data-motion="reduce".
 */
export function prefersReducedMotion(): boolean {
  return (
    document.documentElement.dataset.motion === "reduce" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
