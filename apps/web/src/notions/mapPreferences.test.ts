import { describe, expect, it } from "vitest";
import { DEFAULT_MAP_PREFERENCES, parseMapPreferences } from "./mapPreferences.ts";

describe("parseMapPreferences", () => {
  it("falls back on the defaults when nothing readable is stored", () => {
    for (const stored of [null, "", "not json", "null", "[]", "3"]) expect(parseMapPreferences(stored)).toEqual(DEFAULT_MAP_PREFERENCES);
  });

  it("keeps what is valid, field by field", () => {
    expect(parseMapPreferences(JSON.stringify({ setAside: "hidden", reach: "everything", focusSetAside: "hidden" }))).toEqual({
      setAside: "hidden",
      reach: "neighbours",
      focusSetAside: "hidden",
    });
    expect(parseMapPreferences(JSON.stringify({ reach: "chain" }))).toEqual({ ...DEFAULT_MAP_PREFERENCES, reach: "chain" });
  });
});
