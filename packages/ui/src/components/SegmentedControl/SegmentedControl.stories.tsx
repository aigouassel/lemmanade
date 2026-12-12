import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { SegmentedControl } from "./SegmentedControl.tsx";

const meta = preview.meta({
  title: "Composants/SegmentedControl",
  component: SegmentedControl,
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
});

export const Period = meta.story({
  name: "Période",
  render: function Render() {
    const [value, setValue] = useState<"day" | "week" | "month">("week");
    return (
      <SegmentedControl
        aria-label="Période"
        value={value}
        onChange={setValue}
        options={[
          { value: "day", label: "Jour" },
          { value: "week", label: "Semaine" },
          { value: "month", label: "Mois" },
        ]}
      />
    );
  },
});

export const Theme = meta.story({
  name: "Thème (petit)",
  render: function Render() {
    const [value, setValue] = useState<"light" | "dark" | "auto">("light");
    return (
      <SegmentedControl
        aria-label="Thème"
        size="sm"
        value={value}
        onChange={setValue}
        options={[
          { value: "light", label: "Clair" },
          { value: "dark", label: "Sombre" },
          { value: "auto", label: "Auto" },
        ]}
      />
    );
  },
});

export const AsField = meta.story({
  name: "Champ de réglage (libellé et aide)",
  parameters: {
    docs: {
      description: {
        story:
          "Avec `label` (et `hint`), le sélecteur devient un champ de formulaire de réglages : le libellé visible nomme le groupe (`aria-labelledby`) et l’aide est lue avec lui (`aria-describedby`). Sans `label`, `aria-label` reste obligatoire.",
      },
    },
  },
  render: function Render() {
    const [value, setValue] = useState<"system" | "more">("system");
    return (
      <SegmentedControl
        label="Contraste"
        hint="Renforcé : textes secondaires plus foncés, filets plus visibles, liens soulignés."
        value={value}
        onChange={setValue}
        options={[
          { value: "system", label: "Système" },
          { value: "more", label: "Renforcé" },
        ]}
      />
    );
  },
});
