import preview from "../../../.storybook/preview.tsx";
import { Spinner } from "./Spinner.tsx";

const meta = preview.meta({
  title: "Composants/Spinner",
  component: Spinner,
  args: { size: 16, tone: "current" },
});

export const Default = meta.story({});

export const Pen = meta.story({
  name: "Stylo (correction en cours)",
  args: { tone: "pen", size: 18 },
});
