---
title: Create the NotebookLM source corpus and video overview
priority: p3
section: tokens
topics:
    - docs
    - video
    - notebooklm
---
Build a grounded source corpus for Gemini Notebook (NotebookLM) with `notebook-source-writer`, then generate the video overview.

Planned corpus under `docs/learning/tokens/`:
- `00-overview.md`: design tokens as the single source and the ideas worth a video.
- `01-css-and-ts-mirror.md`: CSS variables and the typed TS mirror that cannot drift.
- `PROMPTS.md`: upload order, video/audio prompts, study questions and verification checks.

Video ideas:
- "Design tokens as the single source: CSS variables and a typed TS mirror"

Acceptance: `scripts/check_corpus.py docs/learning/tokens --repo .` passes, `PROMPTS.md` has video and audio prompts, and the generated video overview is reviewed for citations, grounded numbers and code references.