import { RotateCw } from "lucide-react";
import preview from "../../../.storybook/preview.tsx";
import { Button } from "../Button/Button.tsx";
import { EmptyState } from "./EmptyState.tsx";

const meta = preview.meta({
  title: "Composants/EmptyState",
  component: EmptyState,
  args: {
    icon: <RotateCw size={32} strokeWidth={1.5} aria-hidden="true" />,
    title: "Tourne ton téléphone pour explorer la carte.",
    children: "La carte se lit à l'horizontale. En attendant, la liste présente les mêmes notions.",
    action: <Button variant="secondary">Voir la liste</Button>,
  },
});

/** In place of the notion map on an upright phone. */
export const Default = meta.story({ name: "Avec action" });

export const TitleOnly = meta.story({
  name: "Titre seul",
  args: { icon: undefined, children: undefined, action: undefined, title: "Aucune notion ne correspond à ces filtres." },
});
