# Changelog

All notable changes to this project are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the
project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.3.0] - 2026-12-31

### Added

- `hybrid.css` / `hybrid.ts` (`@ralvarez-ts/tokens/hybrid.css`): the Soft Paper Console structural
  layer (4/6/8/20px radius ladder, 36/30px controls growing to 44px on `pointer: coarse`, ink focus,
  quiet shadows, calm motion) with a typed mirror.
- `paper.css` / `paper.ts` (`@ralvarez-ts/tokens/paper.css`): the warm Ink & Paper palette layer for
  the hybrid style, with a typed mirror and WCAG contrast tests.
- Base control tokens (`--control-h`, `--control-h-sm`, `--card-header-h`, `--radius-sheet`,
  `--ease-calm`, `--duration-micro`, `--duration-panel`) as the layer contract.

### Fixed

- Dark `--color-border-strong` raised from `#5c6065` (2.73:1 on the sharp card) to `#6a6f75`
  (3.12:1 on the sharp elevated surface, 3.41:1 on card); non-text `>= 3:1` contrast test added to
  `tokens.test.ts` and `sharp.test.ts`.

## [0.2.0] - 2026-12-26

### Added

- `landing.css` (`@ralvarez-ts/tokens/landing.css`): opt-in landing-page layout, spacing,
  6-step type scale (`--type-{caption,small,body,lede,display-sm,display}`),
  `--accent-product` fallback role, named breakpoints (`--bp-{mobile,tablet,desktop,wide}`
  mirrored as `landingBreakpoints` in TS), specular, view-transition, and motion tokens
  (`--measure`, `--container`, `--gutter`, `--space-1..9`, `--duration-1..4` with `0s`
  reduced-motion reset, `--ease-out`, `--ease-in-out`, `--ease-spring`, `--specular-color`).
  Kept separate from `roles.css` so SPAs keep their tighter spacing and motion steps.
- Shared SPA chrome aliases in `roles.css`: `--control-h` / `--control-h-sm` (aliased to
  `--control-height` / `--control-height-sm` so coarse-pointer 44px propagates),
  `--card-title-tracking`, `--card-title-transform`, `--nav-radius`,
  `--nav-active-{color,weight,shadow}`, `--preview-{dark,light}-{bg,bar,accent}`, and
  `--page-title-{size,leading,tracking,weight}`.

## [0.1.19] - 2026-12-16

### Added

- `roles.css` (`@ralvarez-ts/tokens/roles.css`): the semantic role aliases (`--surface-*`, `--text-*`,
  `--border-*`, `--status-*`, spacing, shape and motion steps) that apps layer over `tokens.css` and
  `sharp.css`. Moved from ralvadocket so every app can share the same semantic names.

### Changed

- Light theme (`sharp` and `soft`): `--color-muted` is `#3d434b` (9.2:1 on the page, was `#565d66`, 6.1:1), and
  `--color-faint` is `#646b72` (4.95:1 on the page, 4.65:1 on the field; was `#5a616b`). The two tiers were the same
  grey; now they read apart and both pass AA on every light surface. Dark theme unchanged. The typed mirrors in
  `sharp.ts` and `soft.ts` follow.

## [0.1.18] - 2026-11-03

### Removed

- The `calm` aliases: `src/calm.css`, `src/calm.ts` and the `calm*` exports. `calm` was the old name of
  `soft`; the one-release deprecation window closed. Import `soft.css` and use `data-style="soft"`.

## [0.1.17] - 2026-11-03

### Added

- Base roles a style can repaint without touching the accent: `--color-primary`, `--color-on-primary`,
  `--color-focus`, `--radius-pill`, `--label-transform`, plus `--seg-track` / `--seg-thumb` defaults. Their
  defaults reproduce the existing look.
- The `sharp` layer (`src/sharp.css`, `src/sharp.ts`): square radii, no shadows, ink primary, ink focus ring,
  sentence-case labels.

### Changed

- The `calm` layer is now `soft` (`src/soft.css`, `src/soft.ts`). `calm.css` and the `calm*` JS exports remain as
  deprecated aliases for one release.

## [0.1.16] - 2026-10-20

### Added

- `--text-hero` (38px): the lead figure a screen's first card shares

## [0.1.15] - 2026-10-20

### Added

- Add the calm layer, an opt-in look over the base tokens

## [0.1.14] - 2026-10-19

### Fixed

- Restore the 0.1.13 type, tracking and faint values

## [0.1.13] - 2026-10-18

### Added

- Add AA-safe faint and status text tones, a solid accent fill and 11px caps

## [0.1.12] - 2026-10-17

- No functional changes.

## [0.1.3] - 2026-10-17

### Added

- Add @ralvarezdev/tokens

### Fixed

- `colors`: Clear 4.5:1 for tone text on its own tint in both themes
- Bundle the ESM entry so Node/ESM consumers resolve it

[Unreleased]: https://github.com/ralvarezdev/tokens/compare/v0.1.15...HEAD
[0.1.3]: https://github.com/ralvarezdev/tokens/releases/tag/v0.1.3
[0.1.12]: https://github.com/ralvarezdev/tokens/compare/v0.1.3...v0.1.12
[0.1.13]: https://github.com/ralvarezdev/tokens/compare/v0.1.12...v0.1.13
[0.1.14]: https://github.com/ralvarezdev/tokens/compare/v0.1.13...v0.1.14
[0.1.15]: https://github.com/ralvarezdev/tokens/compare/v0.1.14...v0.1.15
