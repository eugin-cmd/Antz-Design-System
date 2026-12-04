---
id: DD-013
title: Announcements: comments, audience, acknowledgement and carousel
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.15 }
---

# DD-013 · Announcements

## Context
The Announcements section of the Antz Mobile handoff file (69 frames; `references-private/designers/announcements/`)
was reviewed on 4 December 2026: 30 parts, 15 the same as the library, 8 drift, 5 gaps and 2 decisions. The System
Owner approved the recommendations, including the agent's recommendation on the three open decisions.

## Decision
1. **New parts**, in CSS, `components.js` and React, with browser tests: comments and the comment box (`.comments`,
   `.comment`, `.composer`), the place card (`.place`), the audience (`.audience`, `.pick-group` with Select all),
   the acknowledgement (`.ack`, `.dialog--ack`, `data-dialog-required`), the carousel and the announcement deck
   (`.carousel`, `.carousel--cards`) and the split filter panel (`.filter-panel--split`).
2. **Location:** no map in the system. People share a place with the phone's own location sharing; the system shows
   it as a place card.
3. **Photo editing:** the phone's own editor; the system shows the edited photo.
4. **Acknowledge buttons:** two words only, *Acknowledge* (safety and rules) and *Got it* (news). The button is the
   main button, never red. Only that button closes the acknowledgement.
5. **Audience rules** (from the design team's notes): roles chosen for sites, then the same sites chosen again without
   roles, asks before replacing the roles; roles without sites apply at every site; sites without roles take every role.
6. **Screens:** New announcement, Announcement, Pop-up announcement.

## Addendum (System Owner, 4 December 2026): the June 2025 revision
From "Announcement Card & Details Page Changes" (13 frames): photos keep their orientation (`.carousel--contain`, whole
photo on a dark ground); the counter and dots sit on a fade at the foot of the photo so they read on light images;
the details page shows who it went to as counts (`.audience-summary`, opens the list); edits are marked "Edited" in the
meta line; a deleted announcement uses the empty state. Green titles stay in the system's text colour (Style 7).

## Drift corrected as screens move onto the system
Navy fill on the chosen type (accent instead); the red acknowledge button (main button); the Modules page with a tab
bar on phone homes (the dock and the module sheet, DD-011).
