import path from "node:path";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

/*
 * Storybook tests: each story tagged `map` (the Carte section) runs as a test in a real browser
 * (headless Chromium): it must render, pass its `play` function and the axe rules. Apart from
 * `pnpm test`, which stays without a browser: `pnpm test:storybook`.
 */
export default defineConfig({
  plugins: [
    storybookTest({
      configDir: path.join(import.meta.dirname, ".storybook"),
      tags: { include: ["map"] },
    }),
  ],
  test: {
    name: "storybook",
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({}),
      instances: [{ browser: "chromium" }],
    },
  },
});
