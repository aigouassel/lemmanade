import { GearIcon, GraphIcon, SignOutIcon } from "@primer/octicons-react";
import { ActionList, ActionMenu, Avatar, Button } from "@primer/react";
import { Link as RouterLink, useNavigate } from "react-router";
import { authClient } from "./client.ts";
import styles from "./UserMenu.module.css";

/**
 * "Se connecter" button, or avatar + menu (email, usage, settings, sign out), depending on the
 * session. `signUp`: also offer "Créer un compte" to a signed-out visitor (discovery mode).
 */
export function UserMenu({ signUp = false }: { signUp?: boolean }) {
  const session = authClient.useSession();
  const navigate = useNavigate();

  if (session.isPending) return null;
  if (!session.data) {
    return (
      <>
        <Button as={RouterLink} to="/connexion" size="small" className={signUp ? styles.hideNarrow : undefined}>
          Se connecter
        </Button>
        {signUp && (
          <Button as={RouterLink} to="/connexion" state={{ signUp: true }} size="small" variant="primary">
            Créer un compte
          </Button>
        )}
      </>
    );
  }

  const { user } = session.data;
  const initial = (user.name || user.email).charAt(0).toUpperCase();

  async function signOut() {
    await authClient.signOut();
    navigate("/", { replace: true });
  }

  return (
    <ActionMenu>
      <ActionMenu.Anchor>
        <Button variant="invisible" aria-label={`Compte ${user.email}`}>
          {user.image ? <Avatar src={user.image} size={24} alt="" /> : <span aria-hidden="true">{initial}</span>}
        </Button>
      </ActionMenu.Anchor>
      <ActionMenu.Overlay width="medium" align="end">
        <ActionList>
          <ActionList.Group>
            <ActionList.GroupHeading>{user.email}</ActionList.GroupHeading>
          </ActionList.Group>
          <ActionList.Item onSelect={() => navigate("/consommation")}>
            <ActionList.LeadingVisual>
              <GraphIcon />
            </ActionList.LeadingVisual>
            Consommation
          </ActionList.Item>
          <ActionList.Item onSelect={() => navigate("/parametres")}>
            <ActionList.LeadingVisual>
              <GearIcon />
            </ActionList.LeadingVisual>
            Paramètres
          </ActionList.Item>
          <ActionList.Divider />
          <ActionList.Item variant="danger" onSelect={signOut}>
            <ActionList.LeadingVisual>
              <SignOutIcon />
            </ActionList.LeadingVisual>
            Se déconnecter
          </ActionList.Item>
        </ActionList>
      </ActionMenu.Overlay>
    </ActionMenu>
  );
}
