import preview from "../../../.storybook/preview.tsx";
import { Link } from "../Link/Link.tsx";
import { Banner } from "./Banner.tsx";

const meta = preview.meta({
  title: "Composants/Banner",
  component: Banner,
  argTypes: { variant: { control: "inline-radio", options: ["warning", "critical", "info"] } },
});

export const Warning = meta.story({
  name: "Avertissement",
  args: {
    variant: "warning",
    title: "Ajoute ta clé API Anthropic.",
    children: "Claude génère et corrige tes quiz avec ta propre clé. Elle est vérifiée et stockée chiffrée.",
    action: (
      <Link href="#parametres" tone="inherit">
        Ajouter ma clé
      </Link>
    ),
  },
});

export const Critical = meta.story({
  name: "Erreur",
  args: { variant: "critical", children: "Trop d’essais : demande un nouveau code." },
});

export const Info = meta.story({
  name: "Information",
  args: {
    variant: "info",
    children: "Mode découverte : Claude ne corrige pas et rien n’est enregistré.",
    action: (
      <Link href="#inscription" tone="inherit">
        Créer un compte
      </Link>
    ),
  },
});
