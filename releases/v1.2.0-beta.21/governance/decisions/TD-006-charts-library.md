---
id: TD-006
title: Charts are Antz React components built on MUI X Charts (MIT), published as @antz/react/charts
status: accepted
accepted: 2026-12-06 (System Owner)
date: 2026-12-06
class: technical
owner: Platform leads
approver: System Owner (Eugin Robinson)
amends: TD-005
versions: { introduced: 1.2.0-beta.19 }
---

# TD-006 · Charts library

## Context
Antz dashboards need a wide range of charts. The system had about ten hand-drawn CSS and SVG chart parts: static, with no
hover values, no table view and no good path for large or live data. The web dashboard already uses MUI. The System Owner
chose interactive charts on a library, styled by the system (6 December 2026: "go with your recommendation").

## Decision
1. **Library:** `@mui/x-charts`, the **MIT community edition only**. Pinned for development at 9.18.1 (at least two weeks
   old when chosen). The paid Pro edition (heatmap, funnel, Sankey, treemap, zoom) is **not used**: those charts are built
   as Antz SVG components on the MIT core.
2. **Package:** a separate entry point, `@eugin-cmd/antz-react/charts` (imported as `@antz/react/charts`). The main entry
   stays free of dependencies. `@mui/x-charts`, `@mui/material` (^7.3 or ^9), `@emotion/react` and `@emotion/styled` are
   **optional peer dependencies**: only apps that import charts install them.
3. **Styling:** chart components read the chart tokens (DD-033) from the page at run time and re-read them when the theme,
   contrast or colour scheme changes. They style axes, grid, text and tooltips with system tokens, so they need no MUI
   theme, and they work inside the Antz MUI theme too.
4. **Docs:** the Charts pages render the real components from a bundle (`assets/charts.js`, built by
   `npm run charts-docs` in `packages/react`), so the docs show exactly what teams get.
5. **React Native:** the chart tokens ship in the React Native theme now. Chart components for React Native wait for access
   to the app repository (as DD-009 noted for other components); the library choice will be recorded then.

## Consequences
- Teams on MUI get interactive, accessible charts with hover values and a table view.
- A new major version of MUI X Charts needs a platform review before the peer range widens.
- The hand-drawn CSS charts stay for prototypes and static screens; they share the same series tokens.
