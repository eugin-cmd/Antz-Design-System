---
id: DD-032
title: Organ findings; necropsy states; record tags; medical flow on phones
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-032 · Organ findings and necropsy

## Context
The medical flow (iPad, current deployment) and necropsy (phone) were reviewed on 5 December 2026
(`references-private/designers/medical-flow/`). Most of it exists; the reading summary shipped in DD-030. The System Owner
said: go with the recommendations.

## Decision
1. **Organ findings** (`.organ-findings`, `__bar`, `__pick`, `__sum`, `__list`, `.organ`, `.organ.is-abnormal`; React
   `OrganFindings`, `Organ`): pick the organ systems examined, then one finding per organ, No abnormality or Abnormal in words
   (a radio group) and what was seen. Abnormal rows add a caution side mark as well as the word. Templates (mammal standard,
   felid, cervid) fill the organs; any set can be saved as a template. Templates are master data.
2. **Necropsy states**: Incoming (submitted), Pending (in progress), Draft, Completed, Final report (approved). The case head is
   the standard patient card; no maroon or red fill. On tablet the cases sit beside the case.
3. **Record tags**: each medical item names its record with a soft chip and the file icon, linking to the record.
4. **Selection**: no permanent checkbox gutter; Select (or long-press) enters selection mode and the selection bar carries
   Resolve; swipe acts on one row.
5. The medical flow gets a phone layout from the same parts, one column. Screen: Necropsy report. No new tokens.

## Drift corrected
Navy and maroon headers; uppercase buttons and headings; colour per severity, prognosis and tile; colour-only markers and
strike-through; yellow notes; "CS" instead of Controlled; "!!!" priority marks; red mortality text; no phone layout.
