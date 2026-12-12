import preview from "../../../.storybook/preview.tsx";
import { Prose } from "../Prose/Prose.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { CardGrid, CardGridItem } from "./CardGrid.tsx";

const meta = preview.meta({
  title: "Composites/CardGrid",
  component: CardGrid,
  parameters: {
    docs: {
      description: {
        component:
          "Des cartes côte à côte, trois par ligne à partir de 720 px, empilées sur téléphone : une liste (`<ul>`). Chaque `CardGridItem` a des tags facultatifs, un titre de carte (`h3` par défaut) et son texte, déjà rendu par l’app. Les cartes d’une ligne ont la même hauteur.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const ITEMS = [
  { tag: "a = 0", title: "La sphère", text: "L’arc est un demi-cercle : plus de pointes." },
  { tag: "a = r/2", title: "La vesica piscis", text: "Chaque cercle passe par le centre de l’autre : la figure des vitraux." },
  { tag: "a → r", title: "Le fuseau", text: "L’arc rétrécit, le citron s’effile jusqu’à l’aiguille." },
];

export const Default = meta.story({
  name: "Trois cartes",
  render: () => (
    <CardGrid>
      {ITEMS.map(({ tag, title, text }) => (
        <CardGridItem key={title} title={title} tags={<Tag tone="geometry">{tag}</Tag>}>
          <Prose>
            <p>{text}</p>
          </Prose>
        </CardGridItem>
      ))}
    </CardGrid>
  ),
});
