---
id: DD-014
title: Audits: count check, attestation, state breakdown and two-sided swipe
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.16 }
---

# DD-014 · Audits

## Context
The Audit Enclosure section of the Antz Mobile handoff (18 UI screens, 22 Jul 2026;
`references-private/designers/audit-enclosure/`) was reviewed on 4 December 2026: 14 parts, 5 the same, 5 drift and
4 gaps. The System Owner approved the recommendation.

## Decision
1. **Count check** (`.count-check`, `.count-row`; React `CountCheck`): what was counted, then *Count matches* and
   *Count doesn't match* as equal choices and a quiet Skip.
2. **Attestation** (`.attest`, `.attest--mismatch`; React `Attestation`): a signed statement for any sign-off (audits,
   necropsy, dispensing): who certifies what, the facts, the outcome in its state colour, a note (required on a
   mismatch), Certify. The header uses the amber tone from tokens; the seal is an icon.
3. **State breakdown** (`.breakdown`; React `Breakdown`): one row per state with share, count and a bar.
4. **Two-sided swipe** (`.swipe__actions--start`; React `SwipeRow startActions`): match on one side, mismatch on the
   other, always also in the row's menu.
5. Audit states per RFC-008. Screens: Enclosure audit, Audit status.

## Drift corrected as screens move onto the system
Navy header (record Hero), cyan start button (main button), a yellow mismatch button (equal outline choices), pages
tinted by state (badges and bars), a gold band (amber tone from tokens), a Home with a tab bar (the dock, DD-011).
