# AGENTS.md

This file provides guidance to AI agents when working with code in this repository.

## Project Overview

txtui is a plain-text UI component catalog site. Users browse text-based UI patterns (buttons, forms, tables, etc.), adjust them in the in-browser live editor, and copy-paste them to share with AI agents. The catalog is the primary product; the live editor exists to make each pre-made pattern easy to copy and tweak, not as a general-purpose UI generator.

## Commands

```sh
pnpm install        # Install dependencies
pnpm dev            # Dev server at localhost:4321
pnpm build          # Production build to ./dist/
pnpm check:all      # Run format check, lint, typecheck, and test
pnpm fmt:fix        # Apply Prettier formatting
```

Do not run `pnpm deploy:dev` or `pnpm deploy:prod` unless the maintainer explicitly asks for a manual deployment. Normal deployments happen through GitHub Actions (see "Branches, Pull Requests, and Deployment").

## Tech Stack

- **Framework**: Astro (static site generation, Content Collections for component data)
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Sitemap**: `@astrojs/sitemap`
- **Content**: MDX files in `src/content/ui/`
- **TypeScript**: Strict mode (`astro/tsconfigs/strict`)
- **Package manager**: pnpm
- **Linting**: ESLint, Prettier, secretlint, Knip
- **Testing**: Vitest, with tests colocated next to the code they cover

## Architecture

The project uses Astro's standard structure:

- `src/pages/` — Route pages (`index.astro`, `about.astro`, `404.astro`, `ui/[slug].astro`)
- `src/layouts/` — Page layout wrappers
- `src/components/` — Astro components, including `UIEditor.astro` for the live editor
- `src/features/live-editor/` — Live editor content handling and formatting logic
- `src/content/ui/` — MDX file for each UI pattern in the catalog
- `src/content.config.ts` — Content collection schema and the allowed `UI_TAGS` list
- `src/config/` — Site configuration
- `src/utils/` — Shared utilities (for example, preview extraction for catalog cards)
- `src/styles/global.css` — Tailwind CSS v4 theme configuration
- `public/` — Static assets (favicon, fonts, OGP image, robots.txt)
- `scripts/` — CI and font build scripts

## Adding or Editing Catalog Patterns

- Add one MDX file per pattern in `src/content/ui/`; the file name becomes the slug under `/ui/<slug>/`.
- Frontmatter must match the schema in `src/content.config.ts`: `title`, `description`, `previewBlockId`, and `tags`.
- Use only tags from the `UI_TAGS` list in `src/content.config.ts`. Add a new tag there first if none of the existing tags fit.
- Render each pattern block with `UIEditor`, using the pattern slug as `uiId` and a unique `uiBlockId` per block.
- `previewBlockId` must match the `uiBlockId` of the block that should appear as the preview on the top page.
- Follow the structure and tone of existing pattern files, and keep the plain-text art aligned in a monospace font.

## Language

The site targets an English-speaking audience: `lang="en"`, and UI text, catalog content, and repository documentation are in English. Keep new user-facing text and docs in English unless an issue or the maintainer specifies otherwise.

## Branches, Pull Requests, and Deployment

- The default branch is `develop`. Open pull requests against `develop` unless the change is a production release.
- Production releases go through a `develop` -> `main` pull request. Pull requests targeting `main` must bump the `version` in `package.json`; CI checks this.
- Deployment is automatic through GitHub Actions after the `test` workflow succeeds on a push: `develop` deploys to the development environment and `main` deploys to production. Merging to `main` is therefore a production release and needs explicit maintainer approval.
- Follow `.github/pull_request_template.md` when writing pull request descriptions.

## Dependency Updates (Renovate)

- Renovate opens dependency update pull requests against `develop`. See `docs/renovate.md` for the full policy.
- npm updates (including `major`), GitHub Actions updates, and lock file maintenance automerge into `develop` after CI checks pass. CI includes a production build, so a broken build blocks automerge.
- If a Renovate pull request's CI fails, it stays open: fix the incompatibility (for example formatting changes from a formatter update) or leave it until upstream support lands. Do not merge a failing update.
- GitHub Actions in workflows are pinned to commit SHAs and validated with `aqua` + `pinact` in CI. Keep the pinning intact when editing workflows.

## Verification

- Run `pnpm check:all` before opening a pull request. Note that `pnpm fmt` only checks formatting; use `pnpm fmt:fix` to apply it.
- For UI or content changes, also run `pnpm dev` and visually confirm the affected pages, including the live editor copy/reset/pretty behavior for catalog patterns.
- CI runs the pinact check plus format, lint, typecheck, tests with coverage, and a production build. A change is not done until CI passes on the pull request.

## Safety

- Never read, print, or commit `.env` files or other secrets. If you need to know which environment variables exist, check the code that references them or ask the maintainer.
- Keep changes scoped to the task, and update tests and documentation when behavior changes.
