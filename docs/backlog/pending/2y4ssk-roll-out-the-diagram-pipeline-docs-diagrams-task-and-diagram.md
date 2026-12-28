---
title: 'Roll out the diagram pipeline: `docs:diagrams` task and Diagrams rule'
priority: p2
section: diagrams
topics:
    - diagrams
---
Audit 2026-12-27 (`~/Dev/active` diagram coverage): this repo has no diagrams of any kind. This repo never got the diagram-pipeline rollout that landed
across the `projects/` tree on 2026-12-27 (task + rule); the `libraries/` tree was not
in scope.

Work:
- add the `docs:diagrams` task (render `docs/diagrams/` sources to committed SVGs);
- add the `## Diagrams` rule section to `docs/README.md` when the docs tree exists
  (do not scaffold a new docs tree for this item).

Done means: `task docs:diagrams` runs (clean no-op when `docs/diagrams/` is absent)
and the rule is in `docs/README.md` when the repo has a docs tree.
