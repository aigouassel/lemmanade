import type { QuizUsage } from "@lemmanade/shared";

const usd = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "USD", minimumFractionDigits: 2 });
const count = new Intl.NumberFormat("fr-FR");

/** "0,42 $US"; below one cent, "< 0,01 $US" rather than a misleading "0,00". */
export function formatCost(usage: QuizUsage): string {
  return usage.costUsd > 0 && usage.costUsd < 0.01 ? `< ${usd.format(0.01)}` : usd.format(usage.costUsd);
}

/** The detail behind the cost, for a tooltip or a details line. */
export function formatUsageDetail(usage: QuizUsage): string {
  const parts = [
    `${count.format(usage.inputTokens)} tokens en entrée`,
    `${count.format(usage.outputTokens)} en sortie (réflexion comprise)`,
  ];
  if (usage.webSearches > 0) parts.push(`${count.format(usage.webSearches)} recherches web`);
  return `Coût Claude, facturé sur ta clé : ${parts.join(" · ")}`;
}
