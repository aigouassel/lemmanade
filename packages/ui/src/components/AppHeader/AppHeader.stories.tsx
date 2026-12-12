import { ChevronLeft, CircleUserRound, Moon } from "lucide-react";
import preview from "../../../.storybook/preview.tsx";
import { LinkButton } from "../Button/Button.tsx";
import { Link } from "../Link/Link.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Logo } from "../Logo/Logo.tsx";
import { AppHeader } from "./AppHeader.tsx";

const meta = preview.meta({
  title: "Mise en page/AppHeader",
  component: AppHeader,
  parameters: { layout: "fullscreen" },
});

const themeButton = <IconButton aria-label="Passer au thème sombre" icon={<Moon size={20} strokeWidth={1.75} />} />;

export const SignedIn = meta.story({
  name: "Connecté",
  args: {
    start: (
      <a href="#registre" aria-label="lemmanade, registre">
        <Logo />
      </a>
    ),
    end: (
      <>
        {themeButton}
        <IconButton aria-label="Menu du compte" icon={<CircleUserRound size={22} strokeWidth={1.75} />} />
      </>
    ),
  },
});

export const Visitor = meta.story({
  name: "Visiteur",
  args: {
    start: <Logo />,
    end: (
      <>
        {themeButton}
        <LinkButton variant="primary" href="#inscription">
          Créer un compte
        </LinkButton>
      </>
    ),
  },
});

export const Back = meta.story({
  name: "Retour",
  args: {
    start: (
      <a href="#registre">
        <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
        Registre
      </a>
    ),
    end: themeButton,
  },
});

export const VisitorWithNavigation = meta.story({
  name: "Visiteur, avec navigation",
  args: {
    start: <Logo wordmark="wide" />,
    center: (
      <Link variant="nav" href="#citron">
        Le citron
      </Link>
    ),
    end: (
      <>
        {themeButton}
        <LinkButton variant="primary" href="#inscription">
          Créer un compte
        </LinkButton>
      </>
    ),
  },
});
