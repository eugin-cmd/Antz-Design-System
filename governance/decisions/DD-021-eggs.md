---
id: DD-021
title: Eggs: egg card, condition and stage, count grid, parentage shares, parent slot, custody checklist, line chart
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-021 · Eggs

## Context
The Egg module of the Antz Mobile handoff (2024, mobile; `references-private/designers/eggs/`) was reviewed on 4 December 2026:
36 parts, 24 the same, 5 drift and 7 gaps. A newer prototype (egg module v2) arrived the same day and is being compared; its
changes amend this record. The System Owner approved the recommendation.

## Decision
1. **Egg card** (`.egg-card`; React `EggCard`): the species and an egg mark in a disc, the condition and warmth in words under
   it, then the ID, dates and parents. Picking adds a check and the selection bar; hatched eggs show their animal IDs or
   Create animal ID. The disc is **never** filled by condition.
2. **Condition** (React `EggCondition`) on the signal tones: Intact success, Thin shelled info, Cracked caution, Broken and Rotten
   danger, other discard reasons neutral.
3. **Stage** (React `EggStage`) on workflow states: In nest draft, Transfer requested submitted, Incubation in progress, Fertile
   approved, Hatched completed, To be discarded awaiting review, Discarded cancelled **without strike-through**
   (`.status--ended`).
4. **Warm and Cold** are facts with an icon, not colours.
5. **Count grid** (`.count-grid`; React `CountGrid`): counts by condition and warmth; empty means none; the total feeds the button.
6. **Parentage shares** (`.share-split`; React `ShareSplit`): each probable parent's chance, starting evenly split; Save only at
   100%, the shortfall said in words. **Parent slot** (`.parent-slot`): Confirmed, or Probable (n) with "+N more".
7. **Custody checklist** (`.checklist`, builds on DD-014): items checked off by group; the count in words; a mismatch is
   Discrepancy with a required note; the hand-over is still recorded. **One primary button, no slide-to-confirm.**
8. Request states (transfer and discard) use existing tokens; Count mismatch is Discrepancy.
9. **Line chart** (`.linechart`; React `LineChart`): actual against ideal with the ideal range shaded and a legend in words.
10. No maroon discard theme: danger only on the Discard button and danger states. No new tokens.

## Drift corrected
Navy fills, uppercase Cancel and Submit, colour per word (comments, chips, tiles, notes), the disc filled by condition, a
maroon discard theme, a black Completed chip, "Rotton", "Egg state" (now Egg condition), a teal gradient FAB.

## Amendment, 5 December 2026: egg module v2
From the v2 prototype (`references-private/designers/eggs-v2/`), approved with the recommended answers:
1. **Clutch card** (`.clutch-card`; React `ClutchCard`) opening to compact egg rows (`.egg-card--compact`); received eggs show
   where from, the request and the purpose, with their allocation state.
2. **Egg state**: Fresh (draft), Fertile (approved), Discard (awaiting review), Hatched (completed) (React `EggState`). Where an
   egg is (received, in nest, to nursery, transferred, to be discarded, discarded, used) is the page or tab, not a badge.
3. Request states: Waiting for allocation submitted, Security check pending awaiting review, In transit in progress, Received /
   Security checked / Used completed.
4. New discard reasons (Infertile, Old egg, Blood ring, Dead in shell) are neutral; "Cracked" and "Thin shelled" only.
5. Purpose (exhibit, enrichment, feed, research) is a neutral fact.
6. Parentage shares, the custody checklist and the weight chart stay, marked **awaiting design**.
7. Collecting eggs starts with the location picker (DD-022); transfers show the stage tracker (DD-022).
8. Screens: Eggs in nest, Add eggs, Egg transfer.
