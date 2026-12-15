import preview from "../../../.storybook/preview.tsx";
import { LemonMark } from "../Logo/Logo.tsx";
import { Tooltip } from "./Tooltip.tsx";

const meta = preview.meta({
  title: "Composants/Tooltip",
  component: Tooltip,
  parameters: {
    docs: {
      description: {
        component:
          "Quelques mots sur un symbole, affichés à côté de lui au survol, au focus clavier ou au toucher ; Échap ou un appui ailleurs les range. Les mots sont toujours dans la page pour les lecteurs d’écran : le symbole n’a pas besoin d’un autre libellé. Pas pour le nom d’une action (un `IconButton` a son `label`), ni pour ce que le lecteur ne doit pas manquer.",
      },
    },
  },
  args: { label: "Domaine préféré", children: <LemonMark size={20} /> },
  decorators: [
    (Story) => (
      <div style={{ display: "flex", justifyContent: "center", padding: "48px 96px" }}>
        <Story />
      </div>
    ),
  ],
});

/** Au-dessus du symbole, centrée sur lui. */
export const Default = meta.story({});

/** `placement="bottom"` : sous le symbole, quand la place manque au-dessus. */
export const Below = meta.story({ name: "En dessous", args: { placement: "bottom" } });

/** `align="end"` : la bulle s’aligne sur le bord droit du symbole, près du bord d’une page. */
export const AlignedEnd = meta.story({ name: "Alignée à droite", args: { align: "end" } });
