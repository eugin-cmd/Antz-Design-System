---
id: DD-019
title: Hospital detail: section tabs, monitoring card, time grid, note editor
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-019 · Hospital detail

## Context
The Hospital "detail screen flow" of the Antz Mobile handoff (22 Sep 2026, tablet; `references-private/designers/hospital-detail/`)
was reviewed on 4 December 2026. Admission screens repeat DD-016 and record parts repeat DD-017; 20 parts were left: 11 the
same, 7 drift and 4 gaps. 15 frames were judged from layer names only (Figma's tool limit) and are listed in the review for a
visual check. The System Owner approved the recommendation.

## Decision
1. **Section tabs** (`.section-tabs`, `.segmented--scroll`; React `SectionTabs`): many record sections in a strip that scrolls,
   with a menu of all sections before it.
2. **Monitoring card** (`.monitor`; React `MonitorCard`): one parameter on a schedule, how often and when next (Overdue in
   words, `.monitor--overdue`), the latest reading and when, the normal range as a band behind the trend, the days; a text
   parameter shows its last note; a new one shows an empty state. Opens its history.
3. **Time grid** (`.time-grid`, `.slot`; React `TimeGrid`, `Slot`): a day by the hour with the first column fixed. Dose states
   are Given, Due, Missed and Skipped, each an icon and a word on the workflow colours; readings show values. One part for
   monitoring and medicine rounds.
4. **Note editor** (`.note-editor`; React `NoteEditor`): bold, italic, bulleted and numbered lists, files and dictation, in a
   sheet. Saved notes show as comments (DD-013). No code, quote, strike, sub/superscript, indent or alignment.
5. **Assessment rows are read-only**: name, type, chronicity, who edited, the prognosis in words and the state; editing happens
   in a sheet that records who edited. Resolved rows are muted (`.finding--resolved`), never struck through.
6. **Prognosis** has five words, Favourable, Guarded, Doubtful, Poor and Grave, always plain words (amends DD-017 point 4).
7. Screen: Patient monitoring. No new tokens.

## Drift corrected
A navy header bar, a condition-tinted wash, cards tinted per prognosis, strike-through for resolved rows, a black swipe panel,
yellow note cards, an orange weight chip, ALL-CAPS table headers, and "IPD" and "Inpatient" used for the same thing (use
Inpatient). The frames carry real staff names; system screens use made-up names.
