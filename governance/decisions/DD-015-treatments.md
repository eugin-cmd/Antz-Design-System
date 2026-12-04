---
id: DD-015
title: Treatments: treatment card, dose calculator, measure and rate, date from now, stock
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.16 }
---

# DD-015 · Treatments

## Context
The Deworming section of the Antz Mobile handoff (114 UI screens, 27 May 2025;
`references-private/designers/deworming/`) is the first medical treatment module. Reviewed on 4 December 2026:
20 parts, 10 the same, 3 drift and 7 gaps (five parts). The System Owner approved the recommendation.

## Decision
1. **Treatment card** (`.treatment`; React `TreatmentCard`): due, overdue, given, skipped, stopped; a given treatment
   keeps Undo in its record.
2. **Dose calculator** (`.dose-calc`; React `DoseCalc`): weight in, dose of each medicine out; a missing weight is said
   in words.
3. **Measure, rate and dose rate** (`.measure`, `.rate-field`, `.dose-rate`; React `MeasureField`, `RateField`,
   `DoseRate`). Controlled medicines carry the word *Controlled* (the overline badge), never a red "CS" tile.
4. **Date from now** (`.from-now`; React `FromNowField`, `addFromNow`), also for announcement visibility.
5. **Stock** (`.stock`; React `Stock`).
6. **States, no new colours:** Upcoming = Submitted, Pending = In progress (Overdue once past its date), Completed =
   Completed, Skipped = On hold, Stopped = Cancelled.
7. Screens: Treatment due, Treatment record (using the module tab bar, DD-011 amendment).

## Drift corrected as screens move onto the system
A teal module home, navy choice cards and buttons, uppercase labels, yellow note fields, a red Pending count and the
red "CS" tile.

## Amendment, 4 December 2026: follow-ups
From the Follow up section of the Antz Mobile handoff (8 Apr 2026; `references-private/designers/follow-up/`), approved by
the System Owner with the recommended answers:
1. The treatment card gains **Upcoming** (`.treatment--upcoming`, React state `upcoming`): the Submitted colour with the
   calendar mark. A follow-up is a treatment card with its own actions (`.treatment__actions`, React `actions`).
2. The action words are **Reschedule** and **Cancel follow-up**, the same on the card and in the selection bar.
3. Due today, Overdue and Upcoming are filter tabs with counts, not large coloured numbers; only Overdue takes its colour.
4. A follow-up can be for an animal, a group or an enclosure; the card's head takes any subject.
5. Screen: Follow-up. No new tokens.
