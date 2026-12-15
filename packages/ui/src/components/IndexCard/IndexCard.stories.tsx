import preview from "../../../.storybook/preview.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { IndexCard, IndexGrid } from "./IndexCard.tsx";

const meta = preview.meta({
  title: "Composites/IndexCard",
  component: IndexCard,
  parameters: {
    docs: {
      description: {
        component:
          "Une entrée d’un index, dans une `IndexGrid` : un surtitre, puis un nom qui mène quelque part. Toute la cellule est le lien : rien à l’intérieur n’en est un. Le trait prend le ton de l’entrée (la branche d’un domaine), que la couleur ne porte jamais seule.",
      },
    },
  },
});

/** Une entrée : le surtitre, puis le nom. */
export const Default = meta.story({
  render: () => (
    <IndexGrid label="Domaines">
      <IndexCard href="#algebre-lineaire" title="Algèbre linéaire" tone="algebra" eyebrow="33 notions" />
    </IndexGrid>
  ),
});

/** `mark` met une entrée à part : une `Tag` ou un petit symbole, épinglé dans le coin de la cellule, sans prendre de place. */
export const WithMark = meta.story({
  name: "Avec une marque",
  render: () => (
    <IndexGrid label="Domaines">
      <IndexCard href="#probabilites" title="Probabilités" tone="probability" eyebrow="25 notions" mark={<Tag>Domaine préféré · L3</Tag>} />
    </IndexGrid>
  ),
});

/** La grille : une entrée par ligne sur un téléphone, deux dès 560 px, trois dès 900 px. */
export const Grid = meta.story({
  name: "La grille",
  render: () => (
    <IndexGrid label="Domaines">
      <IndexCard href="#a" title="Algèbre linéaire" tone="algebra" eyebrow="33 notions" mark={<Tag>Domaine préféré · L1–L2</Tag>} />
      <IndexCard href="#b" title="Analyse complexe" tone="analysis" eyebrow="23 notions" />
      <IndexCard href="#c" title="Arithmétique" tone="arithmetic" eyebrow="24 notions" />
      <IndexCard href="#d" title="Combinatoire" tone="arithmetic" eyebrow="26 notions" />
      <IndexCard href="#e" title="Géométrie" tone="geometry" eyebrow="22 notions" />
    </IndexGrid>
  ),
});
