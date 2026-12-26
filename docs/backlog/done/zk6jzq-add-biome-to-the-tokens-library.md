---
title: 'Add Biome to the tokens library'
priority: p2
section: tokens
topics:
    - lint
    - typescript
---
`tokens` is a small TS package (CSS variables plus a typed mirror) that type-checks but has no linter.

Current setup:
- 8 TS files under `src/`; `package.json` scripts `build` and `typecheck`; only `typescript` in devDependencies; `pnpm-lock.yaml`.
- CI (`.github/workflows/ci.yml`) runs `pnpm typecheck`.
- No `biome.json`, ESLint or oxlint configuration.

Proposed change:
1. Add `@biomejs/biome@2.6.9` and a `biome.json` covering `src/` and `scripts/`, excluding `dist/`.
2. Add scripts `lint: biome check .` and `lint:fix: biome check --write .`.
3. Add `pnpm lint` to CI.

Done when: `pnpm lint` passes in CI and the generated CSS/TS output is excluded.

Done (2026-12-26): Verified `@biomejs/biome`, `biome.json` (covering `src/**`
and `scripts/**`, excluding `dist/`), `lint`/`lint:fix` scripts, and CI
`pnpm lint` step are already in place. Verified `pnpm lint` (13 files, 0 issues)
and `pnpm typecheck` both exit 0.
