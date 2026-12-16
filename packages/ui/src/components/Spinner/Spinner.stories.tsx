import preview from "../../../.storybook/preview.tsx";
import { Spinner } from "./Spinner.tsx";

const meta = preview.meta({
  title: "Composants/Spinner",
  component: Spinner,
  args: { size: 16 },
});

export const Default = meta.story({});

