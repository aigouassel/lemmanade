import { Plus } from "lucide-react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { Button, LinkButton } from "./Button.tsx";

const meta = preview.meta({
  title: "Composants/Button",
  component: Button,
  args: { children: "Enregistrer", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "invisible"] },
    block: { control: "inline-radio", options: [false, true, "narrow"] },
  },
});

export const Primary = meta.story({
  name: "Principal",
  args: { variant: "primary", children: "Nouveau quiz", leadingIcon: <Plus size={18} strokeWidth={1.75} /> },
});

export const Secondary = meta.story({ name: "Secondaire", args: { variant: "secondary" } });

export const Invisible = meta.story({ name: "Discret", args: { variant: "invisible", children: "Annuler" } });

export const Text = meta.story({
  name: "Texte",
  parameters: {
    docs: {
      description: {
        story:
          "Texte nu, sans fond ni cadre ni marge intérieure : souligné au survol. Pour une entrée de navigation dans une barre (« Le citron »). Avec `current`, le lien de la page affichée reste souligné (`aria-current=\"page\"`) : c'est le trait, pas une couleur, qui dit où l'on est.",
      },
    },
  },
  render: () => (
    <div style={{ display: "flex", gap: "var(--space-6)", alignItems: "center" }}>
      <LinkButton variant="text" href="#citron">
        Le citron
      </LinkButton>
      <LinkButton variant="text" href="#citron" current>
        Page courante
      </LinkButton>
    </div>
  ),
});

export const Disabled = meta.story({
  name: "Désactivé",
  args: { variant: "primary", disabled: true, children: "Nouveau quiz", leadingIcon: <Plus size={18} strokeWidth={1.75} /> },
});

export const Loading = meta.story({
  name: "Chargement",
  args: { variant: "primary", loading: true, children: "Quiz en préparation…" },
});

export const NarrowBlock = meta.story({
  name: "Pleine largeur sous 544 px",
  args: { variant: "primary", block: "narrow", children: "Nouveau quiz" },
  globals: { viewport: { value: "mobile1" } },
});

export const AsLink = meta.story({
  name: "Lien en forme de bouton",
  render: () => (
    <LinkButton variant="primary" href="#inscription">
      Créer un compte
    </LinkButton>
  ),
});

export const AllVariants = meta.story({
  name: "Toutes les variantes",
  render: () => (
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Button variant="primary" leadingIcon={<Plus size={18} strokeWidth={1.75} />}>
        Nouveau quiz
      </Button>
      <Button variant="secondary">Enregistrer</Button>
      <Button variant="invisible">Annuler</Button>
      <LinkButton variant="text" href="#citron">
        Le citron
      </LinkButton>
      <Button variant="primary" loading>
        Quiz en préparation…
      </Button>
    </div>
  ),
});
