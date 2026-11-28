# Stack

- Bun workspace: `packages/dark` and `packages/light`, one WXT browser theme each
- Chromium (Chrome, Edge) MV3 + Firefox MV3; Opera can't apply extension themes

# Architecture

- A theme has no code: each package's `wxt.config.ts` calls `getThemeConfig` in `shared/theme-config.ts`, the single source of the manifest shape, the per-browser new tab picture and `outDir: "dist"`
- `public/images/` holds each theme's frame pictures; `shared/new-tab-background-{chrome,firefox}.png` are copied into each build per browser (Chromium discards a theme image over ~4.19 megapixels decoded)

# Dev server

- `bun run dev:<theme>` (`dev:dark`, `dev:light`, each with `:edge` and `:firefox`) runs `devtool dev --package <theme>` from the shared [ext-dev-server](https://github.com/avi12/ext-dev-server), pinned in `package.json` - move to a new release by bumping its tag
- On every save under the package (`wxt.config.ts`, `public/`) or `shared/` it rebuilds and repaints the running browser's theme live: Chrome and Edge load it again over the debugging pipe, Firefox reinstalls the add-on. No `devserver.toml` is needed - the build's output is found under `dist/`
- Each package keeps its dev profile in `user-profiles/` and its log in `.dev-logs/<browser>.log`; both are gitignored
- Never build while the dev server runs; `bun run ext:build` / `ext:zip` are for releases

# Checks

- `bun run typecheck` and `bun run lint`

# Secrets

- `packages/*/{chrome,firefox}.env` hold store credentials: gitignored, never print or commit them
