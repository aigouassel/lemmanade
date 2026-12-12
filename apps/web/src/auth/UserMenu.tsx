import {
  Dropdown,
  DropdownItem,
  DropdownSection,
  DropdownSeparator,
  IconButton,
  LinkButton,
  SegmentedControl,
} from "@lemmanade/ui";
import { ChartColumn, CircleUserRound, Citrus, LogOut, Settings } from "lucide-react";
import { useNavigate } from "react-router";
import type { ColorModePreference } from "../theme/useColorMode.ts";
import { authClient } from "./client.ts";
import styles from "./UserMenu.module.css";

const THEME_OPTIONS = [
  { value: "day", label: "Clair" },
  { value: "night", label: "Sombre" },
  { value: "auto", label: "Auto" },
] as const satisfies ReadonlyArray<{ value: ColorModePreference; label: string }>;

const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

type Props = {
  /** Also offer "Créer un compte" to a signed-out visitor (landing page, discovery mode). */
  signUp?: boolean;
  colorMode: ColorModePreference;
  onColorModeChange: (mode: ColorModePreference) => void;
};

/**
 * Signed out: "Se connecter" (and "Créer un compte"). Signed in: the account menu (email,
 * usage, settings, the lemon page, theme, sign out).
 */
export function UserMenu({ signUp = false, colorMode, onColorModeChange }: Props) {
  const session = authClient.useSession();
  const navigate = useNavigate();

  if (session.isPending) return null;
  if (!session.data) {
    return (
      <>
        <LinkButton variant="invisible" href="/connexion" className={signUp ? styles.hideNarrow : undefined}>
          Se connecter
        </LinkButton>
        {signUp && (
          <LinkButton variant="primary" href="/connexion?inscription">
            Créer un compte
          </LinkButton>
        )}
      </>
    );
  }

  const { user } = session.data;

  async function signOut() {
    await authClient.signOut();
    navigate("/", { replace: true });
  }

  return (
    <Dropdown
      label="Menu du compte"
      trigger={(props) => (
        <IconButton aria-label="Menu du compte" icon={<CircleUserRound size={22} strokeWidth={1.75} aria-hidden="true" />} {...props} />
      )}
    >
      {(close) => (
        <>
          <DropdownSection>
            <span>
              Connecté·e en tant que
              <br />
              <span className={styles.email}>{user.email}</span>
            </span>
          </DropdownSection>
          <DropdownSeparator />
          <DropdownItem href="/consommation" onClick={close} icon={<ChartColumn {...icon} />}>
            Consommation
          </DropdownItem>
          <DropdownItem href="/parametres" onClick={close} icon={<Settings {...icon} />}>
            Paramètres
          </DropdownItem>
          <DropdownItem href="/citron" onClick={close} icon={<Citrus {...icon} />}>
            Le citron
          </DropdownItem>
          <DropdownSection>
            Thème
            <SegmentedControl aria-label="Thème" size="sm" value={colorMode} onChange={onColorModeChange} options={THEME_OPTIONS} />
          </DropdownSection>
          <DropdownSeparator />
          <DropdownItem
            onClick={() => {
              close();
              void signOut();
            }}
            icon={<LogOut {...icon} />}
          >
            Se déconnecter
          </DropdownItem>
        </>
      )}
    </Dropdown>
  );
}
