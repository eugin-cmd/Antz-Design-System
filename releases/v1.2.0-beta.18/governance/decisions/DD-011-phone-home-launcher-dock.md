---
id: DD-011
title: On phones, every home page uses the launcher dock instead of a tab bar
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.14 }
---

# DD-011 · Phone home: the launcher dock

## Context
The designers' new mobile app homepage (reviewed 4 December 2026; screens in `references-private/designers/mobile-home/`)
drops the bottom tab bar for a floating dock, follows Style 7 (DD-010), and adds parts the library did not have. The
review found 21 parts: 7 the same as the library, 9 drawn differently, 4 gaps and 1 to hold.

## Decision
1. **Every phone home page** (the main home, module homes and role homes) uses the **launcher dock**: Modules,
   Quick actions and Chat, in that order, floating at the foot of the screen (`.quick-dock--home`). A bottom tab bar
   is kept only for apps without a launcher.
2. Five parts are added (approved by the System Owner on 4 December 2026): the dock with **Top**
   (`.quick-dock__top`), the **module sheet** (`.launcher--sheet`), **quick actions** (`.action-groups`), the
   **folding header** (`.home-head`) and the **observation card** (`.observation`). Each has CSS, behaviour in
   `components.js`, a React component and browser tests.
3. The module sheet and quick actions open in the existing **dialog**, which is a bottom sheet below 600px. No second
   sheet component is added.
4. **Adapted to the system** (DD-010, point 4): colours come from tokens (the designers' dark teal, mint, gold, coral
   and cyan are not used); priority uses the tag scale and marks (! !! !!!) instead of a flame icon.
5. **Left out:** the animated "climate" background behind the header.

## Amendment (System Owner, 4 December 2026)
**Inside a module, a bottom tab bar is allowed** for the module's 3 to 5 main sections (for example the Lab module:
Requests, Samples, Tests, Storage, Reports). Home pages keep the launcher dock; a module's pages use its tab bar on
phones and the side rail from tablet up. A module never shows both the dock and a tab bar.

## Consequences
- The small changes from the same review (folder tabs, ticker band, announcement deck, phone search template, module
  cards and site tabs on tokens) are next, and need no further decision.
- Screens that show a phone home with a tab bar move to the dock as they are next changed.
