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
