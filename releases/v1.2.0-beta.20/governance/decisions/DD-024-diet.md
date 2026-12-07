---
id: DD-024
title: Diet: feeding bands, ration table, nutrition, scope ladder, temporary diets and date ranges
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-024 · Diet

## Context
Three diet prototypes (diet creation requests on iPad, the diet module on phone, and the kitchen and diet web app;
`references-private/designers/diet-request/`) were reviewed on 4–5 December 2026. The System Owner said: go with the
recommendations.

## Decision
1. **Feeding band** (`.feed-band`; React `FeedBand`): one feeding time with its items (preparation, days, amount and unit in one
   field, remove), Add item, mix or recipe. One part for the iPad editor, the web edit sheet and phone; rows stack on phones.
2. **Ration table** (`.ration`; React `RationTable`): read-only amounts by feeding time (bands) with a column per age, weight or
   sex band under one heading; the item column stays put; keeper notes under the item.
3. **Nutrition** (`.nutrition`; React `Nutrition`): energy per animal per day and food as fed, then grouped figures.
4. **Scope ladder** (`.scope-ladder`; React `ScopeLadder`): which diet applies from species-wide to one animal, with counts.
5. **Temporary diets** are an `.alert` with the dates, "then this diet again", who approved and the request.
6. **Date ranges** on the calendar: `.calendar__day.is-in-range`, with a mode switch (one day, a week, a range).
7. **Requests** use the change diff and the stage tracker (DD-022); priority is a tag with a word, never a ribbon.
8. States map, none added: pending approval awaiting review (approver named), acknowledged received, live live, superseded
   plain, certified approved. "Suggest a change" (steppers on the current diet) for quantities; the type sheet for stop,
   replace and new diet. Wide forecast and prep tables are tablet and desktop, first column pinned.
9. One unit list: g, kg, ml, L, pcs.
10. Screens: Diet, Suggest a change.

## Drift corrected
Navy heroes, stat panels and selected chips; colour-only priority ribbons; tinted state footers and custom badges; per-word
stat colours; coloured class dots; mixed units; cyan floating buttons.
