import { fn } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { Link, TextButton } from "./Link.tsx";

const meta = preview.meta({
  title: "Composants/Link",
  component: Link,
  args: { href: "#parametres", children: "Paramètres" },
  argTypes: { tone: { control: "inline-radio", options: ["default", "inherit", "muted"] } },
});

export const Internal = meta.story({ name: "Lien interne" });

export const External = meta.story({
  name: "Lien externe",
  args: { href: "https://fr.wikipedia.org/wiki/Lemme_de_Zorn", external: true, children: "Lemme de Zorn — Wikipédia" },
});

export const InASentence = meta.story({
  name: "Bouton en forme de lien",
  render: () => (
    <p style={{ margin: 0, fontSize: 13, color: "var(--color-text-muted)" }}>
      Rafraîchir la page donne un nouveau quiz, ou <TextButton onClick={fn()}>tires-en un ici</TextButton>.
    </p>
  ),
});
