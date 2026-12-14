# design-sync notes — @lemmanade/ui → « lemmanade — Carnet »

- **This folder is committed** (Audrey's choice, 2026-12-14), except `.cache/`, `sb-reference/`, `learnings/` and the logs: a fresh clone finds the target in `artifact.json`. Only its owner can publish to it.
- **No dist in the repo**: the app consumes `@lemmanade/ui` as TypeScript sources. `node .design-sync/build-lib.mjs` (the `buildCmd`) writes `packages/ui/dist` (git-ignored): `index.js`, `styles.css` (tokens + base + CSS Modules, no fonts) and the `.d.ts` tree, with `.ts/.tsx` import specifiers rewritten to `.js` so ts-morph can follow them.
- `packages/ui/package.json` has `publishConfig.types: ./dist/index.d.ts` only so the converter finds the built types; nothing else reads it (the package is private).
- **Fonts** ship through `cfg.extraFonts` (Fontsource CSS in `packages/ui/node_modules`). `[FONT_MISSING] "Source Serif 4"` is a false positive: the stack is `"Source Serif 4 Variable", "Source Serif 4", Georgia`; the variable family ships, the static name is only a fallback.
- **`! preview decorator bundle failed` (.woff2 loader)** is harmless: the Storybook decorators only set `data-*` attributes on `<html>` (theme, contrast, text size); no provider is needed. Previews render the light theme.
- **Fork** `overrides/story-imports.mjs`: `.storybook/preview.tsx` imports `withThemeByDataAttribute` by name from `@storybook/addon-themes`; the stock inert stub didn't materialize it and every preview crashed at load.
- **Scope**: first lot of 16 components; the others are excluded with `titleMap: {<title>: null}`. To add one, remove its line and re-run. The bundle itself exports every component.
- **Known framing delta**: preview cards sit on white, the Storybook canvas on `--color-bg` paper. Components match; the conventions header tells the design agent to set the page background.
- `[RENDER_THIN] IconButton`: icon-only stories, no text; renders correctly.
- `[STORY_CAP]`: Button (9 stories) and Tag (7) are compared on their first 6.

## Re-sync risks

- A new named import from a `@storybook/*` addon in `preview.tsx` needs the same fork treatment.
- A new font weight in `src/styles/fonts.css` must be added to `cfg.extraFonts`.

## Published

- 2026-12-14: first publish, 41 files, artifact version `1797235846-de53`; `check` ended `CLEAN` (41/41).
- Publishing means reading every file first (~3.9 MB). The cost sits in `components/bundle.css` (42 base64 fonts, all subsets) and `components/lib/react.js` (React 19.3.1 development build); keeping only the latin subsets in `extraFonts` would shrink the first.
- `bundle.js` exports the whole package (~60 names) but only the 16 scoped components have a usage note, types and a verified preview.
