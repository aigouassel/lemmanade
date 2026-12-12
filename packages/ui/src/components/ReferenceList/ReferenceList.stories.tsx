import preview from "../../../.storybook/preview.tsx";
import { ReferenceList } from "./ReferenceList.tsx";

const meta = preview.meta({
  title: "Composites/ReferenceList",
  component: ReferenceList,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

const REFERENCES = [
  {
    title: "Intégrale de Serret",
    url: "https://fr.wikipedia.org/wiki/Int%C3%A9grale_de_Serret",
    note: "Wikipédia — le calcul complet par la même symétrie.",
  },
  {
    title: "Changement de variable",
    url: "https://math.stackexchange.com/questions/155941",
    note: "Math StackExchange — plusieurs méthodes comparées.",
  },
];

export const Default = meta.story({
  name: "Pour aller plus loin",
  args: {
    title: "Pour aller plus loin",
    references: REFERENCES,
  },
});

export const PageSection = meta.story({
  name: "Section de page",
  parameters: {
    docs: {
      description: {
        story:
          "`placement=\"page\"` : la liste est une section de la page, au même rang que les autres. Son titre est un `SectionTitle`, de la même taille que les autres intertitres (et pas un titre de carte, un cran en dessous).",
      },
    },
  },
  args: { title: "Pour aller plus loin", references: REFERENCES, placement: "page", headingLevel: 2, headingId: "pour-aller-plus-loin" },
});
