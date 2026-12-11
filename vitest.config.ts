import { configDefaults, defineConfig } from "vitest/config";

/*
 * Un seul `pnpm test` pour tout le monorepo, découpé en projets Vitest :
 *   shared    → tests purs du contrat de données
 *   api:unit  → API hors ligne (JWT signés localement, dépendances injectées)
 *   api:int   → API + vraie base (branche Neon `dev`), chaque test dans une transaction annulée
 * Filtrer : `pnpm test --project api:unit`.
 */
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "shared",
          root: "./packages/shared",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "api:unit",
          root: "./apps/api",
          include: ["src/**/*.test.ts"],
          exclude: [...configDefaults.exclude, "src/**/*.int.test.ts"],
        },
      },
      {
        test: {
          name: "api:int",
          root: "./apps/api",
          include: ["src/**/*.int.test.ts"],
          setupFiles: ["./test/env.ts"],
          // Réseau vers Neon (et réveil éventuel du compute) : marges plus larges.
          testTimeout: 30_000,
          hookTimeout: 30_000,
          // Une seule connexion de test à la fois : les fichiers ne tournent pas en parallèle.
          fileParallelism: false,
        },
      },
    ],
  },
});
