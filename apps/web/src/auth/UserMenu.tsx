import {
  Dropdown,
  DropdownItem,
  DropdownSection,
  DropdownSeparator,
  IconButton,
  LinkButton,
} from "@lemmanade/ui";
import { CircleUserRound, Citrus, LogOut, Map as MapIcon, Settings } from "lucide-react";
import { useNavigate } from "react-router";
import { authClient } from "./client.ts";
import styles from "./UserMenu.module.css";

const icon = { size: 18, strokeWidth: 1.75, "aria-hidden": true } as const;

type Props = {
  /** Also offer "Créer un compte" to a signed-out visitor (landing page, discovery mode). */
  signUp?: boolean;
};

/**
 * Signed out: "Se connecter" (and "Créer un compte"). Signed in: the account menu (email,
 * settings, the map, the lemon page, sign out). Usage and display are reached from the settings.
 */
export function UserMenu({ signUp = false }: Props) {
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
          <DropdownItem href="/parametres" onClick={close} icon={<Settings {...icon} />}>
            Paramètres
          </DropdownItem>
          <DropdownItem href="/carte" onClick={close} icon={<MapIcon {...icon} />}>
            La carte
          </DropdownItem>
          <DropdownItem href="/citron" onClick={close} icon={<Citrus {...icon} />}>
            Le citron
          </DropdownItem>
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
