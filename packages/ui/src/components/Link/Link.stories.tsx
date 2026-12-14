import { fn } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { Link, TextButton } from "./Link.tsx";

const meta = preview.meta({
  title: "Composants/Link",
  component: Link,
  parameters: {
    docs: {
      description: {
        component:
          "Un lien texte, dans l’un de trois rôles. **Dans le texte** (`inline`, par défaut) : un lien au fil d’une phrase, souligné. **Navigation** (`nav`) : une entrée de barre, texte nu. **Référence** (`reference`) : un lien autonome, en bleu. Une adresse externe (http, https) ajoute la flèche ↗ et s’ouvre dans un nouvel onglet, quel que soit le rôle.",
      },
    },
  },
});

export const Inline = meta.story({
  name: "Dans le texte",
  parameters: {
    docs: {
      description: {
        story:
          "Pour un lien au milieu d’une phrase : un bandeau, un paragraphe, une aide. Toujours souligné, c’est ce qui le distingue du texte autour (la couleur seule n’y suffirait pas). `tone=\"inherit\"` prend la couleur du bandeau, `muted` est plus discret.",
      },
    },
  },
  render: () => (
    <p style={{ margin: 0, maxWidth: 520, fontSize: "var(--text-ui-lg)", lineHeight: "var(--leading-ui)" }}>
      Ajoute ta clé dans les <Link href="#parametres">Paramètres</Link>, puis vérifie ton crédit sur la{" "}
      <Link href="https://console.anthropic.com/settings/billing">console Anthropic</Link>.
    </p>
  ),
});

export const Nav = meta.story({
  name: "Navigation",
  parameters: {
    docs: {
      description: {
        story:
          "Pour une entrée de barre de navigation (le centre de l’`AppHeader`). Texte nu, aussi haut qu’une cible tactile ; souligné au survol. `current` marque la page affichée (`aria-current=\"page\"`) : elle reste soulignée, c’est le trait et non une couleur qui dit où l’on est. `size` choisit un rôle typographique : `sm` (ui), `md` (ui-lg, par défaut), `lg` (lead).",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--space-6)", alignItems: "center" }}>
      <Link variant="nav" size="sm" href="#citron">
        Petit
      </Link>
      <Link variant="nav" href="#citron">
        Le citron
      </Link>
      <Link variant="nav" href="#citron" current>
        Page courante
      </Link>
      <Link variant="nav" size="lg" href="#citron">
        Grand
      </Link>
    </div>
  ),
});

export const Reference = meta.story({
  name: "Référence",
  parameters: {
    docs: {
      description: {
        story:
          "Pour un lien autonome : une liste de références, une ligne qui n’est qu’un lien. Il ne se distingue que par sa couleur, `--color-link`, et se souligne au survol et au focus clavier. Il prend la police de son contexte (le titre serif d’une référence). Jamais au fil d’une phrase : en thème sombre, aucun bleu ne contraste assez avec le texte pour s’en distinguer sans soulignement (préférer alors « Dans le texte »).",
      },
    },
  },
  render: () => (
    <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      <li>
        <Link variant="reference" href="https://fr.wikipedia.org/wiki/Vesica_piscis">
          Vesica piscis
        </Link>
      </li>
      <li>
        <Link variant="reference" href="#volume">
          Le volume du citron (lien interne, sans flèche)
        </Link>
      </li>
    </ul>
  ),
});

export const LooksLikeALink = meta.story({
  name: "Bouton en forme de lien",
  parameters: {
    docs: {
      description: {
        story:
          "`TextButton` a l’apparence d’un lien dans le texte, mais agit sur place (tirer un nouveau quiz) : c’est un `<button>`, pas une navigation.",
      },
    },
  },
  render: () => (
    <p style={{ margin: 0, fontSize: "var(--text-meta)", color: "var(--color-text-muted)" }}>
      Rafraîchir la page donne un nouveau quiz, ou <TextButton onClick={fn()}>tires-en un ici</TextButton>.
    </p>
  ),
});

export const DisabledTextButton = meta.story({
  name: "Bouton en forme de lien, désactivé",
  parameters: {
    docs: {
      description: {
        story:
          "Un `TextButton` dont l’action ne changerait rien reste affiché, `disabled` : atténué et sans soulignement (ce n’est pas la couleur seule qui le dit).",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "var(--space-2)" }}>
      <TextButton onClick={fn()}>Effacer les filtres</TextButton>
      <TextButton disabled onClick={fn()}>
        Revenir à mes filtres
      </TextButton>
    </div>
  ),
});
