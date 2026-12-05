---
id: DD-016
title: Hospital: patient card, condition, visit type, length of stay, collapsible list group
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.16 }
---

# DD-016 · Hospital

## Context
The Hospital section of the Antz Mobile handoff (24 tablet screens, 8 Sep 2026; `references-private/designers/hospital/`)
was reviewed on 4 December 2026: 16 parts, 10 the same, 3 drift and 3 gaps (two parts). The System Owner approved
the recommendation.

## Decision
1. **Patient card** (`.patient`; React `PatientCard`): one row for every hospital stage: the animal, a facts slot for the
   stage, its actions (Reject and Admit, Revert, Discharge), and the reason and who asked when opened.
2. **Condition** (React `Condition`): Critical = danger, Recovering = caution, Improving = info, Stable = success. A
   condition is not a workflow state; it uses the status colours with its own words, and Critical is the only red.
3. **Visit type** (`.visit`; React `VisitType`): a category, so a quiet label with an icon; only Emergency in danger.
4. **Necropsy status**: workflow states: Pending = In progress, Done = Completed (with the record link), Not required =
   neutral.
5. **Length of stay** (`.stay`; React `Stay`) and the **collapsible list group** (`.list-group`; React `ListGroup`).
6. Screens: Hospital admissions, Hospital care (the module tab bar, DD-011 amendment). No new tokens.

## Drift corrected as screens move onto the system
A navy "Requested by" band (a party row), navy choice cards, a teal gradient tab bar, a colour per visit type and
uppercase buttons.
