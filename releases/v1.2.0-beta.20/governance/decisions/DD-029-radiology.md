---
id: DD-029
title: Radiology: structured report; measurement entry on the result grid; requests with several studies
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-029 · Radiology

## Context
The hospital radiology flow (desktop web; v102 current, Requests from v100; `references-private/designers/radiology/`) was
reviewed on 4–5 December 2026. Most of it exists. The System Owner said: go with the recommendations.

## Decision
1. **Measurement entry** uses the result grid (DD-026) with the view or phase each reading was taken on, the reference range with
   its source ("Mammals"), the flag in words (High, Low, Normal) and "Not on file" without a range (`.result-grid .is-missing`).
   Phase, view or sequence tabs sit above. The same row serves lab entry.
2. **Report** (`.report`, `.report__findings`, `.report__list`, `.report__disclaimer`; React `RadiologyReport`): findings by
   region, comparison, limitations, a numbered impression and recommendations, and a disclaimer added automatically; edited as
   text fields and previewed with the same structure; signed with the attestation (DD-014). Authorising is a role permission.
3. **Requests with several studies** use request lines (DD-022) with "This will create N requests".
4. **States**: reports are Draft, In progress, Completed; "Transfer not initiated" is a transfer state (not received), not a
   report state.
5. Report templates are master data, edited under Masters; the picker only previews and applies.
6. Tablet follows the list-beside-record stacking. Screen: CT report. No new tokens.

## Drift corrected
Uppercase buttons and labels, navy selected tabs and actions, cyan buttons, Cancel as a red outline, colour per word, flame and
"H" as colour alone, yellow note fields, off-token states, a layout that breaks at 1024.
