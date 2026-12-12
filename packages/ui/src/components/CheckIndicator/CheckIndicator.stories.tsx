import preview from "../../../.storybook/preview.tsx";
import { CheckIndicator } from "./CheckIndicator.tsx";

const meta = preview.meta({
  title: "Composants/CheckIndicator",
  component: CheckIndicator,
  args: { checked: true, label: "Fiche de cours : disponible" },
});

export const Checked = meta.story({ name: "Présent" });

export const Empty = meta.story({ name: "Absent", args: { checked: false, label: "Fiche de cours : absente" } });
