import { ChevronDown, CircleUserRound, Moon } from "lucide-react";
import { fn } from "storybook/test";
import preview from "../../../.storybook/preview.tsx";
import { IconButton } from "./IconButton.tsx";

const meta = preview.meta({
  title: "Composants/IconButton",
  component: IconButton,
  args: { onClick: fn() },
});

export const Theme = meta.story({
  name: "Thème (en-tête)",
  args: { "aria-label": "Passer au thème sombre", icon: <Moon size={20} strokeWidth={1.75} /> },
});

export const Account = meta.story({
  name: "Compte (en-tête)",
  args: { "aria-label": "Menu du compte", icon: <CircleUserRound size={22} strokeWidth={1.75} /> },
});

export const Chevron = meta.story({
  name: "Chevron de carte",
  args: {
    "aria-label": "Déplier la question",
    shape: "square",
    muted: true,
    icon: <ChevronDown size={18} strokeWidth={1.75} />,
  },
});
