---
title: Promote the paper palette to a @ralvarez-ts/tokens layer
priority: p2
section: tokens
topics:
    - tokens
related:
    - ralvafi#xk41n1
---
The "paper" palette is copied by hand into ralvafi's web/site code and drift-checked by `web/scripts/sync-shared.mjs:65-120` rather than living in `@ralvarez-ts/tokens`.

Work:
- Add the paper palette as a tokens layer, publish the package version, and update ralvafi consumers.
- Delete the hand-copy drift check once the token layer is consumed.

Consumer evidence: `ralvafi#xk41n1`.

Done when the palette comes from `@ralvarez-ts/tokens` and the drift check is gone.

Also included: the hybrid structural layer (`hybrid.css` `data-style="hybrid"`: 4/6/8/20px radius ladder, `--control-h`/`--control-h-sm`, coarse-pointer 44px fallback, ink focus tokens, panel shadow) from `ralvafi/docs/reviews/2026-12-24-ui-package-contributions.md`, leaving only RalvaFi's ink-and-paper palette overrides in `web/`.

Progress 2026-12-31: `hybrid.css`/`hybrid.ts` and `paper.css`/`paper.ts` shipped in `@ralvarez-ts/tokens` 0.3.0 (with contrast tests). Remaining: migrate `ralvafi` web/site to the package layers and delete its local `hybrid.css` + drift check (`web/scripts/sync-shared.mjs`).

Progress 2026-12-31 (part 2): `ralvafi/web` now imports `@ralvarez-ts/tokens` 0.3.0 `hybrid.css` + `paper.css`, its local palette block and the finance neutral palette copy are gone (`hybrid-overrides.css` holds only app selectors), and the palette tests read the shared `paper.css`. Remaining: the landing page's own `--surface-*` semantic sheet still mirrors the colors and needs an explicit decision on consuming the package layer under its no-JS default theme.
