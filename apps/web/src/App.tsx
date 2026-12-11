import type { ReactNode } from "react";
import { BaseStyles } from "@primer/react";
import { ThemeProvider } from "@primer/react/next";
import { AppHeader, LinkProvider, Logo, Spinner } from "@lemmanade/ui";
import { ChevronLeft } from "lucide-react";
import { Link as RouterLink, Navigate, Route, Routes, useLocation } from "react-router";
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
import { RouterAnchor } from "./routing/RouterAnchor.tsx";
import { ThemeToggle } from "./theme/ThemeToggle.tsx";
import { useColorMode } from "./theme/useColorMode.ts";

function Loading() {
  return (
    <div className={styles.loading} role="status" aria-label="Chargement">
      <Spinner size={24} />
    </div>
  );
}

/** "/": the registry when signed in, the landing page otherwise. */
function Home() {
  const session = authClient.useSession();
  if (session.isPending) return <Loading />;
  return session.data ? <HomePage /> : <LandingPage />;
}

/** Pages for signed-in users only: signed-out visitors are sent to the sign-in page. */
function RequireSession({ children }: { children: ReactNode }) {
  const session = authClient.useSession();
  if (session.isPending) return <Loading />;
  return session.data ? children : <Navigate to="/connexion" replace />;
}

/**
 * Migration to @lemmanade/ui: a page not migrated yet still renders with Primer, inside the
 * old centred container. Removed with Primer once every page uses the design system.
 */
function LegacyPage({ children }: { children: ReactNode }) {
  return <main className={styles.legacy}>{children}</main>;
}

export function App() {
  const { mode, setMode, theme } = useColorMode();
  const session = authClient.useSession();
  const { pathname } = useLocation();
  const signedIn = !session.isPending && Boolean(session.data);
  const visitor = !session.isPending && !session.data;
  // Landing and discovery invite a visitor to sign up, next to "Se connecter".
  const offerSignUp = visitor && (pathname === "/" || pathname === "/decouverte");

  // Home shows the logo; every other page leads back to it.
  const start =
    pathname === "/" ? (
      <RouterLink to="/" aria-label={signedIn ? "lemmanade, registre" : "lemmanade, accueil"}>
        <Logo />
      </RouterLink>
    ) : (
      <RouterLink to="/">
        <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
        {signedIn ? "Registre" : "Accueil"}
      </RouterLink>
    );

  return (
    <LinkProvider component={RouterAnchor}>
      <ThemeProvider colorMode={theme === "dark" ? "night" : "day"} dayScheme="light" nightScheme="dark">
        <BaseStyles >
          <AppHeader
            start={start}
            end={
              <>
                <ThemeToggle theme={theme} onChange={setMode} />
                <UserMenu signUp={offerSignUp} colorMode={mode} onColorModeChange={setMode} />
              </>
            }
          />
          <Routes>
            <Route
              path="/"
              element={
                <LegacyPage>
                  <Home />
                </LegacyPage>
              }
            />
            <Route
              path="/connexion"
              element={
                <LegacyPage>
                  <SignInPage />
                </LegacyPage>
              }
            />
            {/* Discovery mode: open to everyone, signed in or not. */}
            <Route
              path="/decouverte"
              element={
                <LegacyPage>
                  <DiscoveryPage />
                </LegacyPage>
              }
            />
            <Route
              path="/quiz/:id"
              element={
                <RequireSession>
                  <LegacyPage>
                    <QuizPage />
                  </LegacyPage>
                </RequireSession>
              }
            />
            <Route
              path="/consommation"
              element={
                <RequireSession>
                  <LegacyPage>
                    <UsagePage />
                  </LegacyPage>
                </RequireSession>
              }
            />
            <Route
              path="/parametres"
              element={
                <RequireSession>
                  <LegacyPage>
                    <SettingsPage />
                  </LegacyPage>
                </RequireSession>
              }
            />
          </Routes>
        </BaseStyles>
      </ThemeProvider>
    </LinkProvider>
  );
}
