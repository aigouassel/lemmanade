import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Tag } from "../Tag/Tag.tsx";
import { SelectMenu, type SelectMenuOption } from "./SelectMenu.tsx";

type Chosen = Exclude<Domain, "all">;

type Domain = "all" | "linear-algebra" | "real-analysis" | "topology";

const OPTIONS: SelectMenuOption<Domain>[] = [
  { value: "all", label: "Tous les domaines", count: 4 },
  { value: "linear-algebra", label: <Tag tone="algebra">algèbre linéaire</Tag>, count: 2 },
  { value: "real-analysis", label: <Tag tone="analysis">analyse réelle</Tag>, count: 2 },
  { value: "topology", label: <Tag tone="geometry">topologie</Tag>, count: 0 },
];

const meta = preview.meta({
  title: "Composants/SelectMenu",
  component: SelectMenu<Domain>,
});

/** One choice: rich options (tags) with their counts. */
export const Default = meta.story({
  name: "Sélection",
  render: function Render() {
    const [value, setValue] = useState<Domain>("all");
    return (
      <div style={{ maxWidth: 256, minHeight: 280 }}>
        <SelectMenu label="Domaine" value={value} options={OPTIONS} onChange={setValue} />
      </div>
    );
  },
});

/** Several domains: the panel stays open while choosing, the choices show as removable tags. */
export const Multiple = meta.story({
  name: "Plusieurs choix",
  render: function Render() {
    const [values, setValues] = useState<Chosen[]>(["linear-algebra"]);
    const options = OPTIONS.filter((o): o is SelectMenuOption<Chosen> => o.value !== "all");
    const names: Record<Chosen, [string, "algebra" | "analysis" | "geometry"]> = {
      "linear-algebra": ["algèbre linéaire", "algebra"],
      "real-analysis": ["analyse réelle", "analysis"],
      topology: ["topologie", "geometry"],
    };
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)", maxWidth: 256, minHeight: 280 }}>
        <SelectMenu multiple label="Domaine" placeholder="Choisir des domaines" values={values} options={options} onChange={setValues} />
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-1-5)" }}>
          {values.map((v) => (
            <Tag key={v} tone={names[v][1]} onRemove={() => setValues(values.filter((x) => x !== v))} removeLabel={`Retirer ${names[v][0]}`}>
              {names[v][0]}
            </Tag>
          ))}
        </div>
      </div>
    );
  },
});
