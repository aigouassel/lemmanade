import "../src/styles/index.css";
import "./preview.css";

import { definePreview } from "@storybook/react-vite";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import addonThemes, { withThemeByDataAttribute } from "@storybook/addon-themes";

export default definePreview({
  addons: [addonDocs(), addonA11y(), addonThemes()],
  decorators: [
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
    options: {
      storySort: { order: ["Introduction", "Fondations", "Composants", "Composites", "Mise en page", "Exemples"] },
    },
  },
  tags: ["autodocs"],
});
