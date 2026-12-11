import preview from "../../../.storybook/preview.tsx";
import { Divider } from "./Divider.tsx";

const meta = preview.meta({
  title: "Composants/Divider",
  component: Divider,
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
});

export const Rule = meta.story({ name: "Filet" });

export const WithLabel = meta.story({ name: "Avec texte", args: { children: "ou" } });
