# Renovate Policy

## Scope

This repository uses Renovate for dependency updates.

## Branching

- Default branch is `develop`.
- Renovate opens pull requests against `develop`.
- Production releases continue through `develop -> main`, so automerging into `develop` does not release to production.

## Merge Policy

- npm updates, including `major` updates, are automerged into `develop` after CI checks pass.
- GitHub Actions updates are grouped and automerged into `develop` after CI checks pass.
- Lock file maintenance is automerged into `develop` after CI checks pass.
- CI includes formatting, lint, typecheck, tests with coverage, and a production build (`pnpm build`), so a broken build blocks automerge.
- Updates whose CI fails stay open for manual handling; fix the incompatibility or wait for upstream support instead of merging them.

## GitHub Actions Pinning Coexistence

- Renovate updates pinned GitHub Actions references.
- `aqua + pinact` validates that all `uses:` references remain pinned to commit SHAs.
- This repository keeps both for complementary roles: update proposal (Renovate) + pin validation (pinact).

## Safety Guard

- `pnpm-workspace.yaml` sets `minimumReleaseAge: 1440` (24 hours).
- Renovate also applies a 1-day minimum release age for npm updates.
