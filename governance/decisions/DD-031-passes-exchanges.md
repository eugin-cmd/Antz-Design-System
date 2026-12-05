---
id: DD-031
title: Passes and exchanges: scan result, access pass, document coverage, template field row
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-031 · Passes and exchanges

## Context
VVMS lite (visitor and vendor passes, phone and tablet) and Animal exchanges (compliance, desktop) were reviewed on
5 December 2026 (`references-private/designers/vvms-exchanges/`). The System Owner said: go with the recommendations.

## Decision
1. **Scan result** (`.scan-result`, `--denied`, `--ended`; React `ScanResult`): the outcome as an icon, a word and the ID on
   workflow tokens (approved, rejected, cancelled), then the person, the facts, what they may carry, and one action (Allow
   entry, Allow exit, Transfer here) or only Close. No page tints.
2. **Access pass** (`.access-pass`, `.access-pass--print`; React `AccessPass`): QR, name, organisation, validity, host, gate
   and ID, with Download and Share; the print variant is plain with no actions. Venue artwork stays outside the system. Named
   `access-pass` because the docs site already uses `.pass` for contrast results.
3. **Pass states**: Active (live), Upcoming (submitted), Expired (cancelled, ended), Cancelled. Scans: Entry and Exit are quiet
   words; Denied is danger.
4. **Document coverage** (`.cov`, `.coverage__legend` in a `.table--pinned`; React `Coverage`, `CoverageMark`): each cell is a
   mark and a word: On file, Missing, Missing · explained (on hold, counted apart), Not needed. CITES appendix is identity: a
   neutral chip ("App I").
5. **Field definition** (`.field-def`, `.field-defs`; React `FieldDef`, `FieldDefs`): drag, label, response type, Required,
   Active, Duplicate, Delete; the row stacks when its list is narrow. Assessments use the same row.
6. Pipelines with counts use the stage tracker with counts (DD-022). Transfer to this site is a primary button with a
   confirmation. The pivot explorer waits for a second app. Screens: Gate scan, Animal exchanges. No new tokens.

## Drift corrected
Navy bands, chips, buttons, figures, nav and table heads; uppercase buttons, tabs and table heads; colour per tile, field and
number; yellow and pink page tints on scan results; red alone for "Not assigned", "Expired on" and counts; coral wash; teal,
cyan and coral fills; phone width broken in exchanges.
