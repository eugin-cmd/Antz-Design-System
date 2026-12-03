---
id: TD-005
title: The React components are published to GitHub Packages as @eugin-cmd/antz-react
status: accepted
accepted: 2026-12-03 (System Owner)
date: 2026-12-03
class: technical
owner: Platform leads
approver: System Owner (Eugin Robinson)
amends: TD-004
versions: { introduced: 1.2.0-beta.11 }
---

# TD-005 · React components on GitHub Packages

## Decision
1. `packages/react` is published to **GitHub Packages** (npm registry `https://npm.pkg.github.com`) as
   **`@eugin-cmd/antz-react`**. The scope must match the GitHub account that owns the repository; apps import it as
   `@antz/react` through an npm alias (`npm install @antz/react@npm:@eugin-cmd/antz-react@<version>`).
2. **Versioned with the system:** the package version always equals `VERSION`, and it is published from the release tag.
   A test fails if they differ.
3. **Published by GitHub Actions** (`.github/workflows/publish-react.yml`) on every `v*` tag, or by hand from the
   Actions tab, with GitHub's own `GITHUB_TOKEN` (`packages: write`). No personal tokens or passwords are stored.
   The workflow runs the system's gates first and skips a version that is already published.
4. **The package ships its CSS:** `tokens.css` and `components.css` are copied into it at build time, so the components
   and their styles always come from the same version.
5. Prereleases (`-beta`, `-rc`) are published under the npm tag `next`; stable versions under `latest`.

## Consequences
- Installing needs a GitHub token with `read:packages`, even though the package is public (a GitHub Packages rule).
  Each developer creates one once; GitHub Actions in product repositories use their built-in token.
- If the repository moves to a GitHub organisation (for example `antz`), the scope changes to that organisation's
  name; the `@antz/react` alias keeps imports unchanged.
- TD-004's rule that development tools are never released still holds: the published package contains only `dist/`
  and the README, and its dependencies are `react` (a peer). Its build tools stay development-only.

## Alternatives considered
- **Install straight from GitHub (git dependency):** no token needed for a public repository, but npm can't install a
  subfolder of a repository, and the package would need building on every install.
- **The public npm registry:** the simplest install, but publishes Antz's components to everyone and needs an npm
  account and token.
