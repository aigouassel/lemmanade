import type { Badge } from "@lemmanade/shared";
import type { Grade as ShownGrade } from "@lemmanade/ui";

/**
 * The badge as the design system draws it. An off-topic answer ("quel temps fait-il ?") is
 * shown as wrong for now: how to show it properly is issue #50.
 */
export function shownBadge(badge: Badge): ShownGrade {
  return badge === "off_topic" ? "incorrect" : badge;
}

/** The same, for a grade only (a correction). */
export function shownGrade(grade: Exclude<Badge, "ungraded" | "empty">): Exclude<ShownGrade, "ungraded" | "empty"> {
  return grade === "off_topic" ? "incorrect" : grade;
}
