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

/** What a quiz cost to the user, with the detail behind it; `null` when nothing is known. */
export type QuizCost = { amount: string; detail: string };

/**
 * The cost of a quiz, bank questions included: they were already generated, so they cost
 * nothing. A quiz taken entirely from the bank shows "0,00 $US", even with no Claude call.
 */
export function quizCost(usage: QuizUsage | null, fromBank: number): QuizCost | null {
  const bank =
    fromBank === 3
      ? "Quiz issu de la banque de questions : rien à générer, rien à payer"
      : fromBank > 0
        ? `${fromBank} question${fromBank > 1 ? "s issues" : " issue"} de la banque, sans coût`
        : null;
  if (usage) return { amount: formatCost(usage), detail: [formatUsageDetail(usage), bank].filter(Boolean).join(" · ") };
  if (bank && fromBank === 3) return { amount: usd.format(0), detail: bank };
  return null;
}
