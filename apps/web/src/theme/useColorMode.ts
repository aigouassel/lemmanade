import { useEffect, useState } from "react";

/**
 * 3-state theme preference, like GitHub's settings:
 * - "auto"  → follows the OS setting (prefers-color-scheme)
 * - "day"   → always light
 * - "night" → always dark
 *
 * Only the *preference* is stored; resolving auto → light/dark is done by Primer
 * (ThemeProvider colorMode="auto"), which listens to the media query itself.
 * No need for matchMedia here.
 */
export type ColorModePreference = "auto" | "day" | "night";

const STORAGE_KEY = "lemmanade:color-mode";
const VALUES: readonly ColorModePreference[] = ["auto", "day", "night"];

function readStored(): ColorModePreference {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return VALUES.includes(raw as ColorModePreference) ? (raw as ColorModePreference) : "auto";
  } catch {
    // localStorage can throw (private browsing, blocked cookies): fall back to "auto".
    return "auto";
  }
}

export function useColorMode(): [ColorModePreference, (mode: ColorModePreference) => void] {
  const [mode, setMode] = useState<ColorModePreference>(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Best-effort persistence: the choice still holds for the current session.
    }
  }, [mode]);

  return [mode, setMode];
}
