import { describe, expect, it } from "vitest";
import { DEFAULT_PREFERENCES, parsePreferences, resolveDisplay } from "./displayPreferences.ts";

const NO_SYSTEM = { dark: false, moreContrast: false, reducedMotion: false };

describe("parsePreferences", () => {
  it("falls back to the defaults when nothing is stored", () => {
    expect(parsePreferences(null, null)).toEqual(DEFAULT_PREFERENCES);
  });

  it("keeps the valid fields and replaces the unknown or missing ones", () => {
    const stored = JSON.stringify({ theme: "night", moreContrast: "loud", textSize: "small", colorBlind: true });
    expect(parsePreferences(stored, null)).toEqual({
      ...DEFAULT_PREFERENCES,
      theme: "night",
      textSize: "small",
      colorBlind: true,
    });
  });

  it("keeps an explicit contrast choice, off as well as on", () => {
    expect(parsePreferences(JSON.stringify({ moreContrast: false }), null).moreContrast).toBe(false);
    expect(parsePreferences(JSON.stringify({ moreContrast: true }), null).moreContrast).toBe(true);
  });

  it("ignores a value that is not JSON or not an object", () => {
    expect(parsePreferences("night", null)).toEqual(DEFAULT_PREFERENCES);
    expect(parsePreferences("42", null)).toEqual(DEFAULT_PREFERENCES);
  });

  it("takes the theme from the legacy key when the new one is absent", () => {
    expect(parsePreferences(null, "day")).toEqual({ ...DEFAULT_PREFERENCES, theme: "day" });
    expect(parsePreferences(JSON.stringify({ theme: "auto" }), "day").theme).toBe("auto");
  });
});

describe("resolveDisplay", () => {
  it("follows the device when nothing is chosen", () => {
    expect(resolveDisplay(DEFAULT_PREFERENCES, { dark: true, moreContrast: true, reducedMotion: true })).toEqual({
      theme: "dark",
      contrast: "more",
      motion: "reduce",
      textSize: undefined,
      palette: undefined,
    });
  });

  it("lets a theme or contrast choice win over the device, either way", () => {
    expect(resolveDisplay({ ...DEFAULT_PREFERENCES, theme: "day" }, { ...NO_SYSTEM, dark: true }).theme).toBe("light");
    expect(resolveDisplay({ ...DEFAULT_PREFERENCES, theme: "night" }, NO_SYSTEM).theme).toBe("dark");
    expect(resolveDisplay({ ...DEFAULT_PREFERENCES, moreContrast: false }, { ...NO_SYSTEM, moreContrast: true }).contrast).toBeUndefined();
    expect(resolveDisplay({ ...DEFAULT_PREFERENCES, moreContrast: true }, NO_SYSTEM).contrast).toBe("more");
  });

  it("keeps the reduced motion the device asks for", () => {
    expect(resolveDisplay({ ...DEFAULT_PREFERENCES, reducedMotion: false }, { ...NO_SYSTEM, reducedMotion: true }).motion).toBe("reduce");
  });

  it("writes only what departs from the defaults", () => {
    expect(
      resolveDisplay({ theme: "auto", moreContrast: true, reducedMotion: true, textSize: "x-large", colorBlind: true }, NO_SYSTEM),
    ).toEqual({ theme: "light", contrast: "more", motion: "reduce", textSize: "x-large", palette: "cvd" });
    expect(resolveDisplay(DEFAULT_PREFERENCES, NO_SYSTEM)).toEqual({
      theme: "light",
      contrast: undefined,
      motion: undefined,
      textSize: undefined,
      palette: undefined,
    });
  });
});
