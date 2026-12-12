import { useEffect, useState, useSyncExternalStore } from "react";
import {
  applyDisplay,
  DEFAULT_PREFERENCES,
  DISPLAY_STORAGE_KEY,
  type DisplayPreferences,
  LEGACY_COLOR_MODE_KEY,
  parsePreferences,
  resolveDisplay,
  type SystemDisplay,
} from "./displayPreferences.ts";

function readStored(): DisplayPreferences {
  try {
    return parsePreferences(localStorage.getItem(DISPLAY_STORAGE_KEY), localStorage.getItem(LEGACY_COLOR_MODE_KEY));
  } catch {
    // localStorage can throw (private browsing, blocked storage): defaults.
    return DEFAULT_PREFERENCES;
  }
}

/** A media query's current answer, kept up to date when the system setting changes. */
function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
  );
}

/**
 * The display preferences: stored on this device, applied on <html> as soon as they or the
 * system settings change. index.html applied them already before React started.
 */
export function useDisplayPreferences(): {
  preferences: DisplayPreferences;
  /** What the device asks for: the switches show it while the reader has not chosen. */
  system: SystemDisplay;
  update: (change: Partial<DisplayPreferences>) => void;
  reset: () => void;
} {
  const [preferences, setPreferences] = useState<DisplayPreferences>(readStored);
  const dark = useMediaQuery("(prefers-color-scheme: dark)");
  const moreContrast = useMediaQuery("(prefers-contrast: more)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    try {
      localStorage.setItem(DISPLAY_STORAGE_KEY, JSON.stringify(preferences));
      localStorage.removeItem(LEGACY_COLOR_MODE_KEY);
    } catch {
      // Best effort: the choice still holds until the page is reloaded.
    }
  }, [preferences]);

  useEffect(() => {
    applyDisplay(resolveDisplay(preferences, { dark, moreContrast, reducedMotion }));
  }, [preferences, dark, moreContrast, reducedMotion]);

  return {
    preferences,
    system: { dark, moreContrast, reducedMotion },
    update: (change) => setPreferences((current) => ({ ...current, ...change })),
    reset: () => setPreferences(DEFAULT_PREFERENCES),
  };
}
