---
id: DD-022
title: Shared workflow parts: stage tracker, change diff, request line, location picker, day divider, rating, slider
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-022 · Shared workflow parts

## Context
The web prototypes reviewed on 4–5 December 2026 (incident report, diet, procurement, LIMS dashboard, GRC audit, IoT devices,
radiology, assessments, training, VVMS and animal exchanges, eggs v2; `references-private/designers/QUEUE.html`) asked for the
same parts under different names. They are built once here and used by every module. The System Owner said: go with the
recommendations.

## Decision
1. **Stage tracker** (`.route-steps`; React `RouteSteps`): named stages, each done (solid with a check), current (marked for
   assistive tech), returned (red, with an x and the reason in words) or to come, with who and when. One tracker for bill routes,
   approvals, incident sign-off, diet approvals, lab authorisation levels (L1–L3), egg transfers, pipelines with counts
   (`.route-steps__count`) and wizard steps (`--compact`). Stage names come from the module. Vertical on phones.
2. **Change diff** (`.change-diff`; React `ChangeDiff`): Was struck through → Now in bold; added, removed and stopped in words.
3. **Request line** (`.order-line`, `.order-lines`; React `OrderLine`, `OrderLines`): one item of a request with several, with
   edit, duplicate and remove, and "This will create N requests". Shared by lab, imaging and pharmacy.
4. **Location picker** (`.loc-picker`; React `LocationPicker`): Site › Section › Enclosure › Animal, stopping at any level, with
   search across levels; replaces stacked sheets. Used for incidents, IoT mapping and collecting eggs.
5. **Day divider** (`.day-divider`): generalises the comments divider for any list grouped by day.
6. **Rating** (`.rating`, `.rating-show`; React `Rating`, `RatingShow`): one to five stars as a radio group, or shown with the
   number; a missing rating says "Not rated". Brand colour, never caution yellow.
7. **Slider** (`.slider`; React `Slider`): a value or a range, the value with its unit above, the ends below.

## Notes
Module parts from the same reviews (incident, diet, procurement, LIMS, GRC, IoT, radiology, training, assessments, VVMS and
exchanges, medical and necropsy) follow in their own records. No new tokens.
