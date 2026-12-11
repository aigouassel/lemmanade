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

const DOCUMENT_MODE: Record<ColorModePreference, string> = { auto: "auto", day: "light", night: "dark" };

/**
 * Mirrors the preference onto <html>. Primer's theme variables only exist under an element
 * carrying `data-color-mode`, and ThemeProvider sets it on its own <div>: without this, <body>
 * (and the space below the content) falls back to the browser's canvas, which follows the OS.
 */
export function useDocumentColorMode(mode: ColorModePreference): void {
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.colorMode = DOCUMENT_MODE[mode];
    root.dataset.lightTheme = "light";
    root.dataset.darkTheme = "dark";
    // Native widgets (scrollbars, form controls) follow `color-scheme`, not Primer's variables.
    root.style.colorScheme = mode === "auto" ? "light dark" : DOCUMENT_MODE[mode]!;
  }, [mode]);
}
