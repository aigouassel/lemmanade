import preview from "../../../.storybook/preview.tsx";
import { ReferenceList } from "./ReferenceList.tsx";

const meta = preview.meta({
  title: "Composites/ReferenceList",
  component: ReferenceList,
  decorators: [(Story) => <div style={{ maxWidth: "var(--measure)" }}>{Story()}</div>],
});

export const Default = meta.story({
  name: "Pour aller plus loin",
  args: {
    title: "Pour aller plus loin",
    references: [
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
    ],
  },
});
