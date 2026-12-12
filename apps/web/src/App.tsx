import type { ReactNode } from "react";
import { AppHeader, LinkProvider, Logo, Spinner } from "@lemmanade/ui";
import { ChevronLeft } from "lucide-react";
import { Link as RouterLink, Navigate, Route, Routes, useLocation } from "react-router";
import styles from "./App.module.css";
import { authClient } from "./auth/client.ts";
import { UserMenu } from "./auth/UserMenu.tsx";
import { DiscoveryPage } from "./pages/DiscoveryPage.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { LandingPage } from "./pages/LandingPage.tsx";
import { LemonDraftPage } from "./pages/lemon/LemonDraftPage.tsx";
import { LemonNotesPage } from "./pages/lemon/LemonNotesPage.tsx";
import { LemonPublicPage } from "./pages/lemon/LemonPublicPage.tsx";
import { LemonStudentPage } from "./pages/lemon/LemonStudentPage.tsx";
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

export function App() {
  const { mode, setMode, theme } = useColorMode();
  const session = authClient.useSession();
  const { pathname } = useLocation();
  const signedIn = !session.isPending && Boolean(session.data);
  const visitor = !session.isPending && !session.data;
  // Discovery invites a visitor to sign up, next to "Se connecter" (the landing page does it
  // in its own hero).
  const offerSignUp = visitor && pathname === "/decouverte";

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
      <AppHeader
        start={start}
        // The landing page is wider: the header stays aligned with it.
        width={visitor && pathname === "/" ? "wide" : "reading"}
        end={
          <>
            <ThemeToggle theme={theme} onChange={setMode} />
            {/* On the sign-in page itself, "Se connecter" would lead nowhere. */}
            {pathname !== "/connexion" && (
              <UserMenu signUp={offerSignUp} colorMode={mode} onColorModeChange={setMode} />
            )}
          </>
        }
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/connexion" element={<SignInPage />} />
        {/* Discovery mode: open to everyone, signed in or not. */}
        <Route path="/decouverte" element={<DiscoveryPage />} />
        {/* The mathematics behind the logo: open to everyone. TEMPORARY: drafts while one is
            chosen; /citron opens the working draft. */}
        <Route path="/citron" element={<Navigate to="/citron/brouillon" replace />} />
        <Route path="/citron/brouillon" element={<LemonDraftPage />} />
        <Route path="/citron/etudiant" element={<LemonStudentPage />} />
        <Route path="/citron/notes" element={<LemonNotesPage />} />
        <Route path="/citron/grand-public" element={<LemonPublicPage />} />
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
    </LinkProvider>
  );
}
