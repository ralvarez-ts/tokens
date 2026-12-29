---
title: Resolve the critical Vite Dependabot alert
priority: p2
section: tokens
topics:
    - security
    - deps
---
Dependabot alert #1 (critical, `vite`, GHSA-p4f5-76q4-ffq7) is open on the public `ralvarez-ts/tokens` repo. Upgrade Vite (or the workspace override that pins it) to a fixed release, refresh the lockfile and run the package gate. Done when the alert is closed and the repo's checks pass.
