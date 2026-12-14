import { FACTORY_DEFAULTS, type MapDefaults } from "./filters.ts";

/*
 * What a reader sets once for their map, besides their level and favourite domains (those are
 * the student's, on the account): what becomes of the notions set aside, how far a focus goes,
 * and what becomes of the rest during a focus. Kept in localStorage on this device only, like
 * the display preferences, and chosen in the settings (Paramètres › Carte).
 */
export type MapPreferences = Pick<MapDefaults, "setAside" | "reach" | "focusSetAside">;

export const DEFAULT_MAP_PREFERENCES: MapPreferences = {
  setAside: FACTORY_DEFAULTS.setAside,
  reach: FACTORY_DEFAULTS.reach,
  focusSetAside: FACTORY_DEFAULTS.focusSetAside,
};

export const MAP_STORAGE_KEY = "terramath:map";

/** The stored preferences, field by field: anything missing, unknown or unreadable is the default. */
export function parseMapPreferences(stored: string | null): MapPreferences {
  let raw: Record<string, unknown> = {};
  try {
    const parsed: unknown = stored === null ? null : JSON.parse(stored);
    if (parsed !== null && typeof parsed === "object") raw = parsed as Record<string, unknown>;
  } catch {
    // Not JSON: defaults.
  }
  const setAside = (value: unknown) => (value === "hidden" || value === "veiled" ? value : null);
  return {
    setAside: setAside(raw.setAside) ?? DEFAULT_MAP_PREFERENCES.setAside,
    reach: raw.reach === "chain" || raw.reach === "neighbours" ? raw.reach : DEFAULT_MAP_PREFERENCES.reach,
    focusSetAside: setAside(raw.focusSetAside) ?? DEFAULT_MAP_PREFERENCES.focusSetAside,
  };
}
