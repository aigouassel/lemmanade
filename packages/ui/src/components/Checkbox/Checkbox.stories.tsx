import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Checkbox, CheckboxGroup } from "./Checkbox.tsx";

const meta = preview.meta({
  title: "Composants/Checkbox",
  component: Checkbox,
  args: { label: "Fiche de cours", checked: false, onChange: () => {} },
});

export const Default = meta.story({
  name: "Case",
  render: function Render(args) {
    const [checked, setChecked] = useState(args.checked);
    return <Checkbox {...args} checked={checked} onChange={setChecked} />;
  },
});

/** A filter: options with how many results each would give. */
export const Group = meta.story({
  name: "Groupe de filtres",
  render: function Render() {
    const [chosen, setChosen] = useState<string[]>(["L3"]);
    const toggle = (level: string) => (on: boolean) =>
      setChosen((list) => (on ? [...list, level] : list.filter((l) => l !== level)));
    return (
      <div style={{ maxWidth: 256 }}>
        <CheckboxGroup legend="Niveau">
          {[
            ["L1-L2", "L1–L2", 12],
            ["L3", "L3", 7],
            ["M1", "M1", 0],
          ].map(([key, label, count]) => (
            <Checkbox key={key} label={label} count={count as number} checked={chosen.includes(key as string)} onChange={toggle(key as string)} />
          ))}
        </CheckboxGroup>
      </div>
    );
  },
});

/** A long list in three columns, read down each column; one column on a phone. */
export const Columns = meta.story({
  name: "En colonnes",
  render: function Render() {
    const [chosen, setChosen] = useState<string[]>(["Topologie"]);
    const options = ["Algèbre linéaire", "Analyse réelle", "Arithmétique", "Combinatoire", "Géométrie", "Groupes", "Probabilités", "Séries", "Topologie"];
    return (
      <CheckboxGroup legend="Domaines préférés" density="compact" columns={3}>
        {options.map((label) => (
          <Checkbox
            key={label}
            label={label}
            checked={chosen.includes(label)}
            onChange={(on) => setChosen((list) => (on ? [...list, label] : list.filter((l) => l !== label)))}
          />
        ))}
      </CheckboxGroup>
    );
  },
});
