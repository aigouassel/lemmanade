import "../src/styles/index.css";
import "./preview.css";

import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByDataAttribute } from "@storybook/addon-themes";

/*
 * The display preferences of the app's "Affichage" dialog, as toolbar menus: the decorator
 * writes the same attributes on <html> as the app does, so every story (and the live token
 * values of the Fondations pages) can be checked under each of them.
 */
const DISPLAY_ATTRIBUTES = {
  contrast: { attribute: "contrast", off: "standard" },
  textSize: { attribute: "textSize", off: "normal" },
  palette: { attribute: "palette", off: "standard" },
  motion: { attribute: "motion", off: "system" },
} as const;

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonThemes()],
  globalTypes: {
    contrast: {
      description: "Contraste (data-contrast)",
      toolbar: {
        title: "Contraste",
        dynamicTitle: true,
        items: [
          { value: "standard", title: "Contraste standard" },
          { value: "more", title: "Contraste renforcé" },
        ],
      },
    },
    textSize: {
      description: "Taille du texte (data-text-size)",
      toolbar: {
        title: "Taille du texte",
        dynamicTitle: true,
        items: [
          { value: "small", title: "Texte petit" },
          { value: "normal", title: "Texte normal" },
          { value: "large", title: "Texte grand" },
          { value: "x-large", title: "Texte très grand" },
        ],
      },
    },
    palette: {
      description: "Couleurs des domaines (data-palette)",
      toolbar: {
        title: "Palette",
        dynamicTitle: true,
        items: [
          { value: "standard", title: "Palette standard" },
          { value: "cvd", title: "Palette daltonisme" },
        ],
      },
    },
    motion: {
      description: "Animations (data-motion ; prefers-reduced-motion reste suivi)",
      toolbar: {
        title: "Animations",
        dynamicTitle: true,
        items: [
          { value: "system", title: "Animations du système" },
          { value: "reduce", title: "Animations réduites" },
        ],
      },
    },
  },
  initialGlobals: { contrast: "standard", textSize: "normal", palette: "standard", motion: "system" },
  decorators: [
    (Story, { globals }) => {
      const { dataset } = document.documentElement;
      for (const [key, { attribute, off }] of Object.entries(DISPLAY_ATTRIBUTES)) {
        const value = globals[key] as string | undefined;
        if (value === undefined || value === off) delete dataset[attribute];
        else dataset[attribute] = value;
      }
      return Story();
    },
    // Same mechanism as the app: data-theme on <html> switches every token.
    withThemeByDataAttribute({
      themes: { Clair: "light", Sombre: "dark" },
      defaultTheme: "Clair",
      attributeName: "data-theme",
    }),
  ],
  parameters: {
    // The page background follows the theme's tokens, not Storybook's backgrounds addon.
    backgrounds: { disable: true },
    layout: "padded",
    a11y: {
      // Fail the a11y panel (and `test-storybook`) on violations, not just warn.
      test: "error",
    },
  },
  tags: ["autodocs"],
});
