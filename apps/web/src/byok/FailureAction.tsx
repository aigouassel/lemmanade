import { LinkExternalIcon } from "@primer/octicons-react";
import { Button } from "@primer/react";
import type { GenerationFailure } from "@lemmanade/shared";
import { Link as RouterLink } from "react-router";
import { CONSOLE_BILLING_URL } from "./console.ts";

/**
 * What the user can do about a failed Claude task (generation or correction), when it is
 * about their Anthropic account rather than something to simply retry.
 */
export function FailureAction({ failure }: { failure: GenerationFailure }) {
  switch (failure) {
    case "insufficient_credit":
      return (
        <Button as="a" size="small" href={CONSOLE_BILLING_URL} target="_blank" rel="noreferrer" trailingVisual={LinkExternalIcon}>
          Ajouter du crédit
        </Button>
      );
    case "key_rejected":
      return (
        <Button as={RouterLink} size="small" to="/parametres">
          Remplacer ma clé
        </Button>
      );
    default:
      return null;
  }
}
