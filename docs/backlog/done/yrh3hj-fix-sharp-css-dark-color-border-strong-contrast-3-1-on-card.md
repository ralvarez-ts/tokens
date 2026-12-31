---
title: Fix sharp.css dark --color-border-strong contrast (>= 3:1 on card/elevated) and add non-text contrast gate
priority: p1
section: tokens
topics:
    - a11y
    - contrast
    - sharp
---
`#5c6065` is `2.73:1` on `#171b21` card (forcing `ralvadocket` `overrides.css`). Raise to `>= 3:1` (e.g. `#6a6f75`), add automated WCAG 1.4.11 non-text contrast tests in `sharp.test.ts`, and verify `--control-h` stays `:root`-scoped.