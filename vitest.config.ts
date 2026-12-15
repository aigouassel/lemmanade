import { configDefaults, defineConfig } from "vitest/config";

/*
 * A single `pnpm test` for the whole monorepo, split into Vitest projects:
 *   kernel    → the Entity and Aggregate building blocks
 *   domain    → pure business rules (no database, no network)
 *   claude    → the Claude adapters against a scripted fake Anthropic (no network)
 *   sdk       → pure tests of the data contract
 *   ui        → pure logic of the design system (map layout)
 *   web       → pure front-end helpers (no DOM)
 *   db        → pure helpers of the database layer (quiz titles)
 *   api:unit  → offline API (locally signed JWTs, injected dependencies)
 *   api:int   → API + real database (Neon `dev` branch), each test in a rolled-back transaction
 *   functions:unit → the Neon Function offline, on an in-memory bank
 *   functions:int  → the Neon Function + real database (Neon `dev` branch), rolled back too
 * Filter: `pnpm test --project api:unit`.
 */
export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: "kernel",
          root: "./packages/kernel",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "domain",
          root: "./packages/domain",
          include: ["src/**/*.test.ts"],
          passWithNoTests: true,
        },
      },
      {
        test: {
          name: "claude",
          root: "./packages/claude",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "sdk",
          root: "./packages/sdk",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "ui",
          root: "./packages/ui",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "web",
          root: "./apps/web",
          include: ["src/**/*.test.ts"],
        },
      },
      {
        test: {
          name: "db",
          root: "./packages/db",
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
          // Network to Neon (and a possible compute wake-up): wider margins.
          testTimeout: 30_000,
          hookTimeout: 30_000,
          // One test connection at a time: files do not run in parallel.
          fileParallelism: false,
        },
      },
      {
        test: {
          name: "functions:unit",
          root: "./apps/functions",
          include: ["bank/**/*.test.ts"],
          exclude: [...configDefaults.exclude, "bank/**/*.int.test.ts"],
        },
      },
      {
        test: {
          name: "functions:int",
          root: "./apps/functions",
          include: ["bank/**/*.int.test.ts"],
          setupFiles: ["./test/env.ts"],
          testTimeout: 30_000,
          hookTimeout: 30_000,
          fileParallelism: false,
        },
      },
    ],
  },
});
