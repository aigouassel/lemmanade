import { useEffect, useState, useSyncExternalStore } from "react";

/**
 * 3-state theme preference:
 * - "auto"  → follows the OS setting (prefers-color-scheme)
 * - "day"   → always light
 * - "night" → always dark
 *
 * The preference is stored; the *resolved* theme (light or dark) is written on <html> as
 * `data-theme`, which switches every token of @lemmanade/ui. index.html applies the stored
 * preference before React starts, so a dark-mode user never sees a white flash.
 */
export type ColorModePreference = "auto" | "day" | "night";
export type ResolvedTheme = "light" | "dark";

export const COLOR_MODE_STORAGE_KEY = "lemmanade:color-mode";
const VALUES: readonly ColorModePreference[] = ["auto", "day", "night"];

function readStored(): ColorModePreference {
  try {
    const raw = localStorage.getItem(COLOR_MODE_STORAGE_KEY);
    return VALUES.includes(raw as ColorModePreference) ? (raw as ColorModePreference) : "auto";
  } catch {
    // localStorage can throw (private browsing, blocked cookies): fall back to "auto".
    return "auto";
  }
}

const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

/** The OS preference, kept up to date when the user switches it while the page is open. */
function useSystemPrefersDark(): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const query = darkQuery();
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => darkQuery().matches,
  );
}

export function useColorMode(): {
  mode: ColorModePreference;
  setMode: (mode: ColorModePreference) => void;
  theme: ResolvedTheme;
} {
  const [mode, setMode] = useState<ColorModePreference>(readStored);
  const systemDark = useSystemPrefersDark();
  const theme: ResolvedTheme = mode === "night" || (mode === "auto" && systemDark) ? "dark" : "light";

  useEffect(() => {
    try {
      localStorage.setItem(COLOR_MODE_STORAGE_KEY, mode);
    } catch {
      // Best-effort persistence: the choice still holds for the current session.
    }
  }, [mode]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return { mode, setMode, theme };
}
