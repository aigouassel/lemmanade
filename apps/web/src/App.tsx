import { useState, type ReactNode } from "react";
import { BaseStyles, Label, Spinner, Text } from "@primer/react";
import { ThemeProvider } from "@primer/react/next";
import { Navigate, Link as RouterLink, Route, Routes, useLocation } from "react-router";
import styles from "./App.module.css";
import { authClient } from "./auth/client.ts";
import { UserMenu } from "./auth/UserMenu.tsx";
import { DiscoveryPage } from "./pages/DiscoveryPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { QuizPage } from "./pages/QuizPage.tsx";
import { SettingsPage } from "./pages/SettingsPage.tsx";
import { SignInPage } from "./pages/SignInPage.tsx";
import { UsagePage } from "./pages/UsagePage.tsx";
import { SubnavSlotContext } from "./layout/subnav.tsx";
import { ThemeMenu } from "./theme/ThemeMenu.tsx";
import { useColorMode, useDocumentColorMode } from "./theme/useColorMode.ts";

/** "/": the registry when signed in, the landing page otherwise. */
function Home() {
  const session = authClient.useSession();
  if (session.isPending) return <Spinner size="medium" className={styles.loading} />;
  return session.data ? <HomePage /> : <LandingPage />;
}

/** Pages for signed-in users only: signed-out visitors are sent to the sign-in page. */
function RequireSession({ children }: { children: ReactNode }) {
  const session = authClient.useSession();
  if (session.isPending) return <Spinner size="medium" className={styles.loading} />;
  return session.data ? children : <Navigate to="/connexion" replace />;
}

export function App() {
  const [colorMode, setColorMode] = useColorMode();
  useDocumentColorMode(colorMode);
  const [subnavSlot, setSubnavSlot] = useState<HTMLElement | null>(null);
  const session = authClient.useSession();
  // Discovery without an account: the header says where the visitor is and invites to sign up.
  const discoveryVisitor = useLocation().pathname === "/decouverte" && !session.isPending && !session.data;

  return (
    <ThemeProvider colorMode={colorMode} dayScheme="light" nightScheme="dark">
      <BaseStyles>
        <header className={styles.header}>
          <RouterLink to="/" className={styles.brand}>
            <span aria-hidden="true">🍋</span>
            <Text weight="semibold">lemmanade</Text>
          </RouterLink>
          {discoveryVisitor && <Label variant="accent">Découverte</Label>}
          <div className={styles.actions}>
            <ThemeMenu mode={colorMode} onChange={setColorMode} />
            <UserMenu signUp={discoveryVisitor} />
          </div>
        </header>
        <div ref={setSubnavSlot} className={styles.subnav} />
        <SubnavSlotContext value={subnavSlot}>
          <main className={styles.main}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/connexion" element={<SignInPage />} />
              {/* Discovery mode: open to everyone, signed in or not. */}
              <Route path="/decouverte" element={<DiscoveryPage />} />
              <Route
                path="/quiz/:id"
                element={
                  <RequireSession>
                    <QuizPage />
                  </RequireSession>
                }
              />
              <Route
                path="/consommation"
                element={
                  <RequireSession>
                    <UsagePage />
                  </RequireSession>
                }
              />
              <Route
                path="/parametres"
                element={
                  <RequireSession>
                    <SettingsPage />
                  </RequireSession>
                }
              />
            </Routes>
          </main>
        </SubnavSlotContext>
      </BaseStyles>
    </ThemeProvider>
  );
}
