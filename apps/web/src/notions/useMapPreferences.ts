import { useEffect, useState } from "react";
import { DEFAULT_MAP_PREFERENCES, MAP_STORAGE_KEY, parseMapPreferences, type MapPreferences } from "./mapPreferences.ts";

function readStored(): MapPreferences {
  try {
    return parseMapPreferences(localStorage.getItem(MAP_STORAGE_KEY));
  } catch {
    // localStorage can throw (private browsing, blocked storage): defaults.
    return DEFAULT_MAP_PREFERENCES;
  }
}

/** The reader's map preferences, stored on this device: read by the map, set in the settings. */
export function useMapPreferences(): { preferences: MapPreferences; update: (change: Partial<MapPreferences>) => void } {
  const [preferences, setPreferences] = useState<MapPreferences>(readStored);

  useEffect(() => {
    try {
      localStorage.setItem(MAP_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Best effort: the choice still holds until the page is reloaded.
    }
  }, [preferences]);

  return { preferences, update: (change) => setPreferences((current) => ({ ...current, ...change })) };
}
