import { BaseStyles, Spinner, Text } from "@primer/react";
import { ThemeProvider } from "@primer/react/next";
import { Link as RouterLink, Route, Routes } from "react-router";
import styles from "./App.module.css";
import { authClient } from "./auth/client.ts";
import { UserMenu } from "./auth/UserMenu.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { SignInPage } from "./pages/SignInPage.tsx";
import { ThemeMenu } from "./theme/ThemeMenu.tsx";
import { useColorMode } from "./theme/useColorMode.ts";

/** "/": the registry when signed in, the landing page otherwise. */
function Home() {
  const session = authClient.useSession();
  if (session.isPending) return <Spinner size="medium" className={styles.loading} />;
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
            <Route path="/" element={<Home />} />
            <Route path="/connexion" element={<SignInPage />} />
          </Routes>
        </main>
      </BaseStyles>
    </ThemeProvider>
  );
}
