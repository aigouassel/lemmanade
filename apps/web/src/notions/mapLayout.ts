import type { GroupOffsets } from "@lemmanade/ui";

/*
 * Where the reader moved the domains on the notion map: kept in localStorage on this device
 * only. Each domain's offset from the computed layout, in map units: when the graph changes
 * (a region grows, a domain appears), the offsets stay meaningful, and a domain never moved
 * takes its computed place.
 */
export const MAP_LAYOUT_STORAGE_KEY = "lemmanade:notion-map-layout";

/** The stored offsets, or none: anything malformed is dropped, entry by entry. */
export function parseGroupOffsets(raw: string | null): GroupOffsets {
  if (raw === null) return {};
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return {};
  }
  if (typeof data !== "object" || data === null || Array.isArray(data)) return {};
  const offsets: Record<string, { x: number; y: number }> = {};
  for (const [group, value] of Object.entries(data)) {
    if (typeof value !== "object" || value === null) continue;
    const { x, y } = value as Record<string, unknown>;
    if (typeof x === "number" && typeof y === "number" && Number.isFinite(x) && Number.isFinite(y)) offsets[group] = { x, y };
  }
  return offsets;
}
