import preview from "../../../.storybook/preview.tsx";
import { SectionTitle } from "./SectionTitle.tsx";

const meta = preview.meta({
  title: "Mise en page/SectionTitle",
  component: SectionTitle,
  args: { children: "Clé API Anthropic" },
});

export const Default = meta.story({ name: "Intertitre" });

export const InSection = meta.story({
  name: "Dans une section",
  render: (args) => (
    <section aria-labelledby="demo-title" style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", maxWidth: 560 }}>
      <SectionTitle {...args} id="demo-title" />
      <p style={{ margin: 0, color: "var(--color-text-muted)", fontSize: "var(--text-ui-lg)", lineHeight: "var(--leading-ui)" }}>
        Claude prépare et corrige tes quiz avec ta propre clé : les appels sont facturés sur ton compte Anthropic.
      </p>
    </section>
  ),
});

export const WithAnchor = meta.story({
  name: "Avec ancre",
  parameters: {
    docs: {
      description: {
        story:
          "`anchor` (avec un `id`) ajoute un « # » après le titre, visible au survol, au focus clavier, et toujours sur écran tactile. Un clic fait défiler jusqu’au titre, met l’ancre dans l’adresse et copie le lien ; « Lien copié » s’affiche et est annoncé aux lecteurs d’écran. Le « # » est posé à côté du titre, pas dedans : le nom du titre reste le titre seul.",
      },
    },
  },
  args: { id: "cle-api", anchor: true },
});

export const Part = meta.story({
  name: "Titre de partie",
  parameters: {
    docs: {
      description: {
        story: "`size=\"part\"` : une taille au-dessus, pour le titre d’une partie de page. C’est celle d’une `Section` en `variant=\"default\"`.",
      },
    },
  },
  args: { children: "Ton programme", size: "part", id: "programme", anchor: true },
});
