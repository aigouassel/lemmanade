/**
 * Scrolls to a heading (smoothly, unless the user asked for reduced motion) and puts its id in
 * the address bar without a new history entry, keeping history.state (a router may store its
 * own key there). With `focus`, moves focus to the heading, so the next Tab continues in that
 * section, as a native anchor would. Returns false when there is no such heading.
 */
export function goToHeading(id: string, { focus = true }: { focus?: boolean } = {}): boolean {
  const target = document.getElementById(id);
  if (!target) return false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  window.history.replaceState(window.history.state, "", `#${id}`);
  if (focus) {
    if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  }
  return true;
}
