import { BaseStyles, Text } from "@primer/react";
import { ThemeProvider } from "@primer/react/next";
import styles from "./App.module.css";
import { HomePage } from "./pages/HomePage.tsx";
import { ThemeMenu } from "./theme/ThemeMenu.tsx";
import { useColorMode } from "./theme/useColorMode.ts";

export function App() {
  const [colorMode, setColorMode] = useColorMode();

  return (
    <ThemeProvider colorMode={colorMode} dayScheme="light" nightScheme="dark">
      <BaseStyles>
        <header className={styles.header}>
          <a href="/" className={styles.brand}>
            <span aria-hidden="true">🍋</span>
            <Text weight="semibold">lemmanade</Text>
          </a>
          <ThemeMenu mode={colorMode} onChange={setColorMode} />
        </header>
        <main className={styles.main}>
          <HomePage />
        </main>
      </BaseStyles>
    </ThemeProvider>
  );
}
