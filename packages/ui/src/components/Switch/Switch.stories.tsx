import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Switch } from "./Switch.tsx";

const meta = preview.meta({
  title: "Composants/Switch",
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          "Un réglage oui / non qui s’applique tout de suite : libellé et aide à gauche, interrupteur à droite. Un bouton `role=\"switch\"` avec `aria-checked` ; un clic sur le libellé bascule aussi. Allumé et éteint se distinguent par la position et le remplissage du curseur, pas par la couleur seule.",
      },
    },
  },
  decorators: [(Story) => <div style={{ maxWidth: 420 }}>{Story()}</div>],
});

export const Default = meta.story({
  name: "Avec aide",
  render: function Render() {
    const [checked, setChecked] = useState(false);
    return (
      <Switch
        label="Contraste renforcé"
        hint="Textes secondaires plus foncés, filets plus visibles, liens soulignés."
        checked={checked}
        onChange={setChecked}
      />
    );
  },
});

export const On = meta.story({
  name: "Allumé, sans aide",
  render: function Render() {
    const [checked, setChecked] = useState(true);
    return <Switch label="Animations réduites" checked={checked} onChange={setChecked} />;
  },
});
