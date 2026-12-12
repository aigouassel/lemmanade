import { useState } from "react";
import preview from "../../../.storybook/preview.tsx";
import { Button } from "../Button/Button.tsx";
import { SegmentedControl } from "../SegmentedControl/SegmentedControl.tsx";
import { Dialog } from "./Dialog.tsx";

const meta = preview.meta({
  title: "Composants/Dialog",
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          "Une fenêtre modale sur l’élément natif `<dialog>` (`showModal()`) : le navigateur garde le focus dedans, rend la page derrière inerte, ferme sur Échap et rend le focus au bouton qui l’a ouverte. Un clic sur le fond la ferme aussi. Elle se déplace en tirant son en-tête (souris, stylet ou doigt), sans jamais sortir de la fenêtre, et revient au centre à chaque ouverture (`draggable={false}` pour la fixer). Le titre la nomme pour les lecteurs d’écran ; la description facultative est lue avec lui.",
      },
      // A modal blocks the page it opens in: in Docs, each story gets its own iframe.
      story: { inline: false, height: "480px" },
    },
  },
});

function Demo({ initiallyOpen }: { initiallyOpen: boolean }) {
  const [open, setOpen] = useState(initiallyOpen);
  const [theme, setTheme] = useState<"auto" | "day" | "night">("auto");
  return (
    <>
      <Button onClick={() => setOpen(true)}>Affichage</Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Affichage"
        description="Ces réglages s’appliquent tout de suite, sur cet appareil seulement."
        footer={
          <Button variant="primary" onClick={() => setOpen(false)}>
            Fermer
          </Button>
        }
      >
        <SegmentedControl
          aria-label="Thème"
          value={theme}
          onChange={setTheme}
          options={[
            { value: "auto", label: "Auto" },
            { value: "day", label: "Clair" },
            { value: "night", label: "Sombre" },
          ]}
        />
      </Dialog>
    </>
  );
}

export const Open = meta.story({ name: "Ouverte", render: () => <Demo initiallyOpen /> });

export const Closed = meta.story({ name: "Fermée, bouton d’ouverture", render: () => <Demo initiallyOpen={false} /> });
