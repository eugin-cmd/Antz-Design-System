---
id: DD-037
title: A module's screens use the module side panel on tablet landscape and desktop; the tab bar is for phones
status: accepted
accepted: 2026-12-08 (System Owner)
date: 2026-12-08
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.23 }
---

# DD-037 · Module screens use the module side panel

## Context
An agent trial (the Enrichment prototype) built every screen on the phone shell with a bottom tab bar. On a wide
screen the tab bar stretches into a plain side list, so the desktop screens had a different menu from the source of
truth (Style 7's Housing site screen): no icon tiles, no counts, no module home tile, no fold button. The system
already had the right part, the module home layout with the module side panel (`modhome`, `modnav`, DD-007, DD-008),
but the agent's instructions never named it, its helper returned no usable markup for it, its screen starter was the
phone shell, and no check looked for it. The System Owner asked that module screens on desktop use the module side
panel, as in the source of truth.

## Decision
1. **A module screen shown on tablet landscape or desktop is built on the module home layout**: the module bar
   (`modbar`) over the body, with the module side panel (`modnav`) beside the main column (`modhome__main`). The panel
   has the module home tile, the module's pages with their icon tiles and counts, and the fold button
   (`data-modnav-fold`) that folds it to icons.
2. **The same screen serves phones.** The side panel turns into a row of page chips on phones by itself (and on tablet
   portrait with `modhome--strip`), so a screen built this way needs no tab bar.
3. **The bottom tab bar is for phone-only screens** (DD-011 amendment). A screen is never given both a tab bar and a
   side panel.
4. **The check enforces it in prototypes** (ANTZ-NAV-01): a screen that `screens.json` lists for tablet landscape or
   desktop and that has a tab bar fails, unless the tab bar is hidden above phones (`show-mobile`).
5. The agent's instructions, its screen starter and the helper's markup for the side panel carry the rule.

## Not chosen
Keeping the stretched tab bar on desktop and only giving it motion (done in 1.2.0-beta.21): it reads as a different
product from the source of truth. Hiding the tab bar on desktop and showing the side panel beside it in one screen:
two menus to keep in step, and both show on a phone.

## Consequences
The tab bar still becomes a rail inside a `.shell` on wider frames; that behaviour stays for the reference screens
that use it, and those screens are to be reviewed against this decision. The check reads `screens.json`, so it covers
prototypes; a product's own pages are still a reviewer's job.
