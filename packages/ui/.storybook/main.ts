import { defineMain } from "@storybook/react-vite/node";

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-themes", "@storybook/addon-vitest"],
  // Sidebar order. Storybook 11 sorts the index on the server from this key; a storySort in
  // preview.tsx's parameters is no longer read (silently).
  storySorts: [{ order: ["Introduction", "Fondations", "Composants", "Composites", "Carte", ["Guide", "TerraMap", "Lieu"], "Mise en page", "Exemples"] }],
});
