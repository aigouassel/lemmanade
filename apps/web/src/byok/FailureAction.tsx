import { Link } from "@terramath/ui";
import type { GenerationFailure } from "@terramath/shared";
import { CONSOLE_BILLING_URL } from "./console.ts";

/**
 * What the user can do about a failed Claude task (generation or correction), when it is
 * about their Anthropic account rather than something to simply retry: a link that ends the
 * failure's sentence.
 */
export function FailureAction({ failure }: { failure: GenerationFailure }) {
  switch (failure) {
    case "insufficient_credit":
      return (
        <Link href={CONSOLE_BILLING_URL} external tone="inherit">
          Ajouter du crédit
        </Link>
      );
    case "key_rejected":
      return (
        <Link href="/parametres/compte" tone="inherit">
          Remplacer ma clé
        </Link>
      );
    default:
      return null;
  }
}
