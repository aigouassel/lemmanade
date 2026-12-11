import { BaseStyles, Spinner, Text } from "@primer/react";
import { ThemeProvider } from "@primer/react/next";
import { Link as RouterLink, Route, Routes } from "react-router";
import styles from "./App.module.css";
import { authClient } from "./auth/client.ts";
import { UserMenu } from "./auth/UserMenu.tsx";
import { ConnexionPage } from "./pages/ConnexionPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { ThemeMenu } from "./theme/ThemeMenu.tsx";
import { useColorMode } from "./theme/useColorMode.ts";

/** « / » : le registre si connecté·e, la landing page sinon. */
function Accueil() {
  const session = authClient.useSession();
  if (session.isPending) return <Spinner size="medium" className={styles.chargement} />;
  return session.data ? <HomePage /> : <LandingPage />;
}

export function App() {
  const [colorMode, setColorMode] = useColorMode();

  return (
    <ThemeProvider colorMode={colorMode} dayScheme="light" nightScheme="dark">
      <BaseStyles>
        <header className={styles.header}>
          <RouterLink to="/" className={styles.brand}>
            <span aria-hidden="true">🍋</span>
            <Text weight="semibold">lemmanade</Text>
          </RouterLink>
          <div className={styles.actions}>
            <ThemeMenu mode={colorMode} onChange={setColorMode} />
            <UserMenu />
          </div>
        </header>
        <main className={styles.main}>
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/connexion" element={<ConnexionPage />} />
          </Routes>
        </main>
      </BaseStyles>
    </ThemeProvider>
  );
}
