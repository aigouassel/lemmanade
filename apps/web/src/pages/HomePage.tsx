import { EmptyState, LinkButton } from "@lemmanade/ui";
import { House } from "lucide-react";

/**
 * "/" for a signed-in user: a placeholder for now. The registry has its own page
 * (/registre), linked in the bar.
 */
export function HomePage() {
  return (
    <EmptyState
      as="h1"
      icon={<House size={32} strokeWidth={1.5} aria-hidden="true" />}
      title="Ton accueil arrive bientôt."
      action={<LinkButton href="/registre">Voir le registre</LinkButton>}
    >
      En attendant, tes quiz sont dans le registre, et les fiches dans la bibliothèque.
    </EmptyState>
  );
}
