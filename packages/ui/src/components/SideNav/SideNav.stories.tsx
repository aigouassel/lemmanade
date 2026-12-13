import { KeyRound, UserRound } from "lucide-react";
import preview from "../../../.storybook/preview.tsx";
import { SideNav } from "./SideNav.tsx";

const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

const meta = preview.meta({
  title: "Composants/SideNav",
  component: SideNav,
  args: {
    "aria-label": "Paramètres",
    current: "/parametres/profil",
    items: [
      { label: "Profil", href: "/parametres/profil" },
      { label: "Compte", href: "/parametres/compte" },
    ],
  },
  decorators: [(Story) => <div style={{ maxWidth: 224 }}>{Story()}</div>],
});

export const Default = meta.story({ name: "Deux sections" });

export const WithIcons = meta.story({
  name: "Avec icônes",
  args: {
    current: "/parametres/compte",
    items: [
      { label: "Profil", href: "/parametres/profil", icon: <UserRound {...icon} /> },
      { label: "Compte", href: "/parametres/compte", icon: <KeyRound {...icon} /> },
    ],
  },
});

export const Narrow = meta.story({
  name: "Écran étroit : en ligne",
  globals: { viewport: { value: "mobile1" } },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}>{Story()}</div>],
});
