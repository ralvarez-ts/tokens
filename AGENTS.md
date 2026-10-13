# @ralvarezdev/tokens — agent guide

Neutral, domain-agnostic design tokens: CSS variables plus a typed TS mirror, so charts/JS and CSS
can't drift. App-specific roles (brand marks, finance/money semantics) are deliberately not here — a
consuming app layers them on top. ESM-only.

## Commands

- `pnpm install`, `pnpm test` (Vitest, node env), `pnpm build` (`tsc` → `dist/` + `.d.ts`),
  `pnpm typecheck`

## Layout

- `src/tokens.css` — the `@theme` variables (surfaces, text, accent, status, heat ramp, type, radius,
  layout, z, motion, shadows)
- `src/tokens.ts` — the typed mirror plus the numeric tokens

## Publishing

Scoped to GitHub Packages (`@ralvarezdev`). Set a PAT with `read:packages`/`write:packages` as
`GITHUB_TOKEN` on your user config — **never committed**:

```sh
pnpm config set //npm.pkg.github.com/:_authToken "$GITHUB_TOKEN"
pnpm publish
```

No CI workflow exists yet.

## Boundaries

- Add a token only when a second consumer needs it; keep app-specific semantics out.
- Keep `tokens.ts` and `tokens.css` in sync — that mirroring is the point of the package.
- Never commit a token or a `publishConfig` auth value.

## Reference

- `README.md`
