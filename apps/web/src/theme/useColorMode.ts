import { useEffect, useState } from "react";

/**
 * Préférence de thème à 3 états, comme dans les réglages de GitHub :
 * - "auto"  → suit le réglage de l'OS (prefers-color-scheme)
 * - "day"   → toujours clair
 * - "night" → toujours sombre
 *
 * On ne stocke que la *préférence* ; la résolution auto → clair/sombre
 * est faite par Primer (ThemeProvider colorMode="auto"), qui écoute lui-même
 * le media query. Pas besoin de matchMedia ici.
 */
export type ColorModePreference = "auto" | "day" | "night";

const STORAGE_KEY = "lemmanade:color-mode";
const VALUES: readonly ColorModePreference[] = ["auto", "day", "night"];

function readStored(): ColorModePreference {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return VALUES.includes(raw as ColorModePreference) ? (raw as ColorModePreference) : "auto";
  } catch {
    // localStorage peut lever (navigation privée, cookies bloqués) : on retombe sur "auto".
    return "auto";
  }
}

export function useColorMode(): [ColorModePreference, (mode: ColorModePreference) => void] {
  const [mode, setMode] = useState<ColorModePreference>(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Persistance best-effort : le choix reste valable pour la session en cours.
    }
  }, [mode]);

  return [mode, setMode];
}
