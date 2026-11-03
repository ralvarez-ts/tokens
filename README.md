# @ralvarezdev/tokens

Neutral, domain-agnostic design tokens: CSS variables plus a typed TS mirror,
so charts/JS and CSS can't drift.

App-specific roles (brand marks, finance/money semantics) are deliberately not
here — a consuming app layers them on top.

Kit work is tracked in [`../ui/docs/BACKLOG.md`](../ui/docs/BACKLOG.md).

## Layout

- `src/tokens.css` — the `@theme` variables (surfaces, text, accent, status,
  heat ramp, type, radius, layout, z, motion, shadows).
- `src/tokens.ts` — the typed mirror plus the numeric tokens.
- `src/soft.css` / `src/soft.ts` — the opt-in `soft` layer (`data-style="soft"`);
  `soft.test.ts` keeps the pair in step.
- `src/sharp.css` / `src/sharp.ts` — the opt-in `sharp` layer (`data-style="sharp"`):
  square, flat, ink primary and ink focus ring. It replaces `soft`, not stacks on it.
- `src/calm.css` / `src/calm.ts` — deprecated aliases: `calm` is the old name of
  `soft`. Kept for one release.

## Develop

```sh
pnpm install
pnpm test          # vitest (node env)
pnpm build         # tsc -> dist/ (+ .d.ts)
pnpm typecheck
```

## Publishing

Scoped to GitHub Packages (`@ralvarezdev`). Set a PAT with `read:packages` /
`write:packages` as `GITHUB_TOKEN` on your user config (never committed):

```sh
pnpm config set //npm.pkg.github.com/:_authToken "$GITHUB_TOKEN"
pnpm publish
```

## Consuming

```sh
pnpm add @ralvarezdev/tokens
```

```css
@import "@ralvarezdev/tokens/tokens.css";
```
