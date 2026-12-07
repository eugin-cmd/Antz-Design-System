---
id: DD-023
title: Incidents: severity scale, type picker, people involved, statements, actions, photo viewer
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-023 · Incidents

## Context
The incident report prototype (antz-incident-report, phone and tablet; `references-private/designers/incident-report/`) was
reviewed on 4 December 2026. Most parts exist; the incident ones are new. The System Owner said: go with the recommendations.

## Decision
1. **Severity**, four levels, always the word: Low neutral, Medium caution, High danger, **Critical danger solid**
   (`.severity--critical`), picked with `.severity-pick` (React `SeverityPick`, `IncidentSeverityBadge`). No new hues.
2. **States** on workflow tokens: Open submitted, Under investigation in progress, Actions pending in progress, Awaiting approval
   awaiting review (with who acts next), Closed completed; Sent back is an event in the activity; an action past its date is
   overdue. The state shows on the list and the record.
3. **Type** (`.type-pick`; React `TypePick`): category groups with one neutral icon, one choice across them; then a free title.
4. **Involved** (`.involved`) and **statements** (`.statement`): people and animals with a role; what was said, who, when, taken by.
5. **Actions** (`.capa-item`; React `CapaItem`): corrective or preventive; what, who, by when, the state in words, Mark done.
6. **Route and sign-off** use the stage tracker (DD-022) and the attestation (DD-014).
7. **Photo viewer** (`.lightbox`; React `Lightbox`).
8. No likes or views on incidents; comments and bookmark stay. Lists are record rows with a thumbnail, not full-bleed photos.
9. Where it happened uses the location picker (DD-022). Errors show on the field.
10. Screens: Report an incident, Incident.

## Drift corrected
Uppercase dialog buttons, colour per severity word, severity icons without words, no state shown, a green Closed bar, teal
primaries and FAB, a gradient tab bar, mint inputs, a native date popup, toast validation, grey update boxes.
