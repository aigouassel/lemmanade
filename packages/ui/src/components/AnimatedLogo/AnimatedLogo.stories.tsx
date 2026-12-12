import preview from "../../../.storybook/preview.tsx";
import { AnimatedLogo } from "./AnimatedLogo.tsx";

const meta = preview.meta({
  title: "Composants/AnimatedLogo",
  component: AnimatedLogo,
});

/** The landing page's size. One cycle lasts 12 s, then starts again. */
export const Default = meta.story({ name: "Hero (300 px)" });

export const Small = meta.story({ name: "Petit (148 px)", args: { size: 148 } });

/** With a label, the logo is an image for assistive technology instead of a decoration. */
export const Labelled = meta.story({
  name: "Avec libellé",
  args: { label: "Logo de lemmanade : un citron troué construit au compas, puis par une somme de Riemann" },
});
