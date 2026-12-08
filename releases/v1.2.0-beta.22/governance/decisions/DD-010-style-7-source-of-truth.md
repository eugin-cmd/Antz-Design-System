---
id: DD-010
title: Antz Home Style 7 is the source of truth for the look of components, templates and screens
status: accepted
accepted: 2026-12-03 (System Owner)
date: 2026-12-03
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.11 }
---

# DD-010 · Style 7 is the source of truth

## Context
The audit of 1 December 2026 found the system faithful to Style 7 but not to the shipped app, and asked which one sets
the look (its decision 1). The System Owner chose Style 7 on 3 December 2026. Designers are building module screens
that differ slightly from one another; they now have one reference to be measured against.

## Decision
1. **Style 7** (https://antz-home-style-2.vercel.app/style-7) is the reference for the *look*: colour use, type,
   shape, elevation, cards, widgets, heroes, navigation, dialogs and sheets, and the web, tablet and mobile layouts.
2. **The reference is a dated snapshot, not the live page.** The snapshot of 3 December 2026 (15 states: web, tablet
   and mobile home, modules, widget gallery, edit board, the three quick-add forms, all modules, a role home, a period
   switch, the page HTML) is kept in `references-private/style-7/2026-12-03/`. That folder is ignored by git, because
   the repository is public and the page carries a client brand. A new snapshot needs a new dated folder and a decision.
3. **Where Style 7 is silent** (tables, list pages, record details, long forms, lab workflows), the system extends its
   style, and those extensions become the standard once the System Owner approves them.
4. **The system's foundations still win where they conflict,** as in DD-003: the brand colour (FD-001), accessibility
   (contrast in four modes, reduced motion, no status carried by gradients), and tokens instead of literal values.
   Each such adaptation is recorded.
5. **Designers' module screens are evidence, not the standard.** Each one is compared against Style 7 and the system;
   every difference becomes a gap to fill (a proposal) or drift to correct. Their screens also live in
   `references-private/`.

## Consequences
- The shipped app looks different from Style 7; the product moves towards Style 7, not the reverse.
- Fidelity checks (the 1 December audit's phase 7) compare against this snapshot.
- Supersedes the open question "which screens are canonical" from the 1 December audit.

## Not captured in the snapshot
The account menu, the log-out dialog and the Due Today tab did not respond to automated clicks; capture them by hand
if they are needed.
