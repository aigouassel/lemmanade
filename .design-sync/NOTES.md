# design-sync notes — @terramath/ui → « TerraMath — Carnet »

- **This folder is committed** (Audrey's choice, 2026-12-14), except `.cache/`, `sb-reference/`, `learnings/` and the logs: a fresh clone finds the target in `artifact.json`. Only its owner can publish to it.
- **No dist in the repo**: the app consumes `@terramath/ui` as TypeScript sources. `node .design-sync/build-lib.mjs` (the `buildCmd`) writes `packages/ui/dist` (git-ignored): `index.js`, `styles.css` (tokens + base + CSS Modules, no fonts) and the `.d.ts` tree, with `.ts/.tsx` import specifiers rewritten to `.js` so ts-morph can follow them.
- `packages/ui/package.json` has `publishConfig.types: ./dist/index.d.ts` only so the converter finds the built types; nothing else reads it (the package is private).
- **Fonts** ship through `cfg.extraFonts` (Fontsource CSS in `packages/ui/node_modules`). `[FONT_MISSING] "Source Serif 4"` is a false positive: the stack is `"Source Serif 4 Variable", "Source Serif 4", Georgia`; the variable family ships, the static name is only a fallback.
- **`! preview decorator bundle failed` (.woff2 loader)** is harmless: the Storybook decorators only set `data-*` attributes on `<html>` (theme, contrast, text size); no provider is needed. Previews render the light theme.
- **Fork** `overrides/story-imports.mjs`: `.storybook/preview.tsx` imports `withThemeByDataAttribute` by name from `@storybook/addon-themes`; the stock inert stub didn't materialize it and every preview crashed at load.
- **Scope**: every storied component (44). `titleMap` only excludes the six documentation pages (Couleurs, Espacements et formes, Typographie, Introduction, Registre, Guide). Two story titles differ from their export and are mapped: `Filtres` -> `MapFilters`, `Lieu` -> `PlaceSheet`.
- **Single cards** (`overrides.<Name>.cardMode: "single"`): `Dialog` (primary `Open`) and `TableOfContents` (primary `Default`): both position content with `fixed`/top layer, which no grid cell can hold.
- **KaTeX** [GENERAL]: the story helper `packages/ui/src/stories/math.tsx` imports `katex/dist/katex.min.css`, which the story loader maps to `empty`, so every formula showed twice (HTML + hidden MathML) in six components' previews. `cfg.extraFonts` is no use here (it keeps only the `@font-face` rules): the stylesheet is imported in `.design-sync/lib-entry.ts`, so it ships in `bundle.css` with its woff2 fonts (a preview page loads only `bundle.css`). The DS itself does not load KaTeX: its `Prose` only sizes `.katex`.
- **Dialog**: the Storybook reference clips to the root element, so the native `<dialog>` (top layer) is not in the reference shot, only the dimmed trigger. `Ouverte` is graded `match` from the preview alone (full resolution), as the rubric says for a gated reference.
- **`play` stories** `MapFilters`, `PlaceSheet`, `TerraMap` are graded `close`: the reference is captured after the story's `play` (filters ticked, sheet open, camera zoomed), the preview shows the initial state; replaying `play` would fake the state. The 700 px capture viewport also crops these previews (zoom buttons of the map). A `viewport` override would fix the crop but re-grades them.
- `[REFERENCE_STALE?]` shows whenever the scope grows (the bundle changes, the reference does not); rebuild `.design-sync/sb-reference` only if a component's source changed.
- `[RENDER_THIN] Spinner`: legitimate, a small arc; same as Storybook.
- **Known framing delta**: preview cards sit on white, the Storybook canvas on `--color-bg` paper. Components match; the conventions header tells the design agent to set the page background.
- `[RENDER_THIN] IconButton`: icon-only stories, no text; renders correctly.
- `[STORY_CAP]`: Button (9 stories) and Tag (7) are compared on their first 6.

## Re-sync risks

- A new named import from a `@storybook/*` addon in `preview.tsx` needs the same fork treatment.
- A new font weight in `src/styles/fonts.css` must be added to `cfg.extraFonts`.

## Published

- 2026-12-14: first publish, 41 files, artifact version `1797235846-de53`; `check` ended `CLEAN` (41/41).
- Publishing means reading every file first (~3.9 MB). The cost sits in `components/bundle.css` (42 base64 fonts, all subsets) and `components/lib/react.js` (React 19.3.1 development build); keeping only the latin subsets in `extraFonts` would shrink the first.
- 2026-12-14: second publish, 67 files sent (28 components added, `bundle.css` now with KaTeX), artifact version `1797239697-ef2a`; `check` ended `CLEAN` (97/97). All 44 storied components are in; 3 graded `close` (MapFilters, PlaceSheet, TerraMap: their stories have a `play`, see above).
- 2026-12-14: third publish, after the rename to TerraMath (global `LemmanadeUI` -> `TerraMathUI`, README and usage notes say TerraMath): 93 files sent, 4 left as they were (bundle.css, lib/react.js, tokens.css, tokens.json), artifact version `1797242143-1631`; `check` ended `CLEAN` (97/97). AnimatedLogo and AppHeader were re-graded `match` (wordmark reads TerraMath).
- The six formula previews (AnswerField, GradingBlock, Proof, QuestionCard, SolutionBox, Statement) each inline the KaTeX engine (~545 KB each, 3.3 MB in all), the bulk of the second publish. A reader of a publish can scan the engine rather than read it line by line: it is the unmodified library.
- 2026-12-14: fourth publish (issue #59: the filtered map closes in on what is left; the focus always hides what is off its paths, so `focusSetAside` is gone from `TerraMap` and `MapFilters`): 8 files sent (2 usage notes, 2 previews, `bundle.js`, `index.d.ts`, `design-system.json`, `_ds_sync.json`), nothing removed, artifact version `1797273388-1100`; `check` ended `CLEAN` (97/97). MapFilters and TerraMap re-graded `close` (same `play` reason).
- Run mechanics, learned the hard way: the driver needs `--entry packages/ui/dist/index.js` (`NO_DIST` without it); a long run left in the background stalls when the computer sleeps (4 h at 0 % CPU, log untouched: check the log's mtime, not just `pgrep`); one `[RENDER] Tag.html: page.screenshot Timeout` was a flake, a rerun was clean. `artifact-publish.mjs` deletes `.cache/artifact/listing.json` once it has read it, so every plan/check needs a fresh LIST saved again.
