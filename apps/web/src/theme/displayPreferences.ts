/*
 * The reader's display preferences (the "Affichage" dialog): kept in localStorage on this
 * device only, never sent to the server. Each one becomes an attribute on <html> that the
 * design system's tokens read:
 *
 *   theme          auto | day | night               → data-theme="light" | "dark"
 *   moreContrast   true | false | null (= device)   → data-contrast="more" (or none)
 *   reducedMotion  true | false (device wins)       → data-motion="reduce" (or none)
 *   textSize       small | normal | large | x-large → data-text-size (none for normal)
 *   colorBlind     true | false                     → data-palette="cvd" (or none)
 *
 * Untouched, the theme and the contrast follow the device (prefers-color-scheme,
 * prefers-contrast); a choice then wins either way. Reduced motion asked by the device always
 * holds (the design system follows prefers-reduced-motion by itself): the reader can only add
 * it. index.html resolves the same attributes before the first paint; keep both in step.
 */

export type ThemePreference = "auto" | "day" | "night";
export type TextSizePreference = "small" | "normal" | "large" | "x-large";

export type DisplayPreferences = {
  theme: ThemePreference;
  /** `null`: as the device asks. */
  moreContrast: boolean | null;
  reducedMotion: boolean;
  textSize: TextSizePreference;
  colorBlind: boolean;
};

/** What the operating system asks for, read from the media queries. */
export type SystemDisplay = { dark: boolean; moreContrast: boolean; reducedMotion: boolean };

export const DEFAULT_PREFERENCES: DisplayPreferences = {
  theme: "auto",
  moreContrast: null,
  reducedMotion: false,
  textSize: "normal",
  colorBlind: false,
};

export const DISPLAY_STORAGE_KEY = "lemmanade:display";
/** Before the dialog, only the theme was stored, as a bare string under this key. */
export const LEGACY_COLOR_MODE_KEY = "lemmanade:color-mode";

const THEMES: readonly ThemePreference[] = ["auto", "day", "night"];
const TEXT_SIZES: readonly TextSizePreference[] = ["small", "normal", "large", "x-large"];

function oneOf<T>(allowed: readonly T[], value: unknown, fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

/**
 * The stored preferences, field by field: anything missing, unknown or unreadable falls back
 * to its default, so a hand-edited or older value never breaks the page. Without the new key,
 * the theme comes from the legacy one.
 */
export function parsePreferences(stored: string | null, legacyColorMode: string | null): DisplayPreferences {
  let raw: Record<string, unknown> = {};
  if (stored !== null) {
    try {
      const parsed: unknown = JSON.parse(stored);
      if (parsed !== null && typeof parsed === "object") raw = parsed as Record<string, unknown>;
    } catch {
      // Not JSON: defaults.
    }
  } else if (legacyColorMode !== null) {
    raw = { theme: legacyColorMode };
  }
  return {
    theme: oneOf(THEMES, raw.theme, DEFAULT_PREFERENCES.theme),
    moreContrast: typeof raw.moreContrast === "boolean" ? raw.moreContrast : null,
    reducedMotion: bool(raw.reducedMotion, DEFAULT_PREFERENCES.reducedMotion),
    textSize: oneOf(TEXT_SIZES, raw.textSize, DEFAULT_PREFERENCES.textSize),
    colorBlind: bool(raw.colorBlind, DEFAULT_PREFERENCES.colorBlind),
  };
}

/** The attributes to put on <html>; `undefined` means remove it. */
export type DisplayAttributes = {
  theme: "light" | "dark";
  contrast: "more" | undefined;
  motion: "reduce" | undefined;
  textSize: "small" | "large" | "x-large" | undefined;
  palette: "cvd" | undefined;
};

/** Preferences + what the system asks for → the attributes the tokens read. */
export function resolveDisplay(preferences: DisplayPreferences, system: SystemDisplay): DisplayAttributes {
  const dark = preferences.theme === "night" || (preferences.theme === "auto" && system.dark);
  return {
    theme: dark ? "dark" : "light",
    contrast: (preferences.moreContrast ?? system.moreContrast) ? "more" : undefined,
    motion: preferences.reducedMotion || system.reducedMotion ? "reduce" : undefined,
    textSize: preferences.textSize === "normal" ? undefined : preferences.textSize,
    palette: preferences.colorBlind ? "cvd" : undefined,
  };
}

const DATASET_KEYS = {
  theme: "theme",
  contrast: "contrast",
  motion: "motion",
  textSize: "textSize",
  palette: "palette",
} as const satisfies Record<keyof DisplayAttributes, string>;

/** Writes the attributes on <html> (data-theme, data-contrast, data-motion…). */
export function applyDisplay(attributes: DisplayAttributes): void {
  const { dataset } = document.documentElement;
  for (const key of Object.keys(DATASET_KEYS) as Array<keyof DisplayAttributes>) {
    const value = attributes[key];
    if (value === undefined) delete dataset[DATASET_KEYS[key]];
    else dataset[DATASET_KEYS[key]] = value;
  }
}
