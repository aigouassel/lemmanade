import preview from "../../../.storybook/preview.tsx";
import { Card } from "./Card.tsx";

const meta = preview.meta({
  title: "Composants/Card",
  component: Card,
  args: { children: "Depuis la création du compte, le 9 nov. 2026" },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
});

export const Surface = meta.story({ name: "Surface" });

export const Sunk = meta.story({ name: "Creuse", args: { tone: "sunk" } });
