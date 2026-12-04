---
id: DD-012
title: Lab parts for phones, from the LIMS mobile review
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.14 }
---

# DD-012 · Lab parts

## Context
The review of the designers' LIMS mobile prototype (159 screens, 9 flows; `references-private/designers/lims-mobile/`)
found 46 distinct parts: 21 the same as the library, 10 drift, 14 gaps and 1 to decide. The System Owner approved
building the gaps in the recommended order on 4 December 2026. State colours came first (RFC-007).

## Decision
The gaps are built once, for every lab module, in CSS, `components.js` and React, with browser tests:
1. **Result with reference range** (`.result`, `.results`; React `Result`, `Results`): the value against its range,
   High or Low said in words; optional trend over the normal band (`.result--trend`).
2. **Samples, containers and barcodes** (`.sample`, `.container-row`, `.qty`, `.barcode`; React `Sample`,
   `ContainerRow`, `Barcode`, `Barcodes`).
3. **Scan sheet** (`.scan`, `.scan-slot`; React `ScanSheet`): typed entry in every slot.
4. **Selection** (`.selection-bar`, `.check-row`, `.reorder-row`; React `SelectionBar`): one way to multi-select;
   reorder with a handle and move buttons; test panels are chips with counts.
5. **Lab cards** (`.lab-card`; React `LabCard`): requests, packages and sampling points.
6. **Repeatable group** (`.repeat`) and **field scope menu** (`.field-head`).
7. **Swipe row** (`.swipe`; React `SwipeRow`): always with the same actions in the row's menu.

The drift items need no new parts: they are corrected as the screens move onto the system (record Hero, accent for
selection, workflow states, the text area, one danger alert for cancellations, no legend sheet).

## Open
- **A module's own tab bar.** The Lab module shows Requests, Samples, Tests, Storage and Reports in a bottom tab bar.
  The Lab request screen uses it, as recommended (a module may have one for its 3 to 5 main sections; DD-011 covers
  home pages). Awaiting the System Owner's confirmation before DD-011 is amended.
