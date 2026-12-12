import type { GroupOffsets } from "@lemmanade/ui";
import { useState } from "react";
import { MAP_LAYOUT_STORAGE_KEY, parseGroupOffsets } from "./mapLayout.ts";

/** The domains the reader moved on the notion map, remembered on this device. */
export function useMapLayout() {
  const [offsets, setOffsets] = useState<GroupOffsets>(() => {
    try {
      return parseGroupOffsets(localStorage.getItem(MAP_LAYOUT_STORAGE_KEY));
    } catch {
      // localStorage can throw (private browsing, blocked storage): the computed layout.
      return {};
    }
  });

  const update = (next: GroupOffsets) => {
    setOffsets(next);
    try {
      if (Object.keys(next).length === 0) localStorage.removeItem(MAP_LAYOUT_STORAGE_KEY);
      else localStorage.setItem(MAP_LAYOUT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Not stored: the move still holds until the page is left.
    }
  };

  return { offsets, update };
}
