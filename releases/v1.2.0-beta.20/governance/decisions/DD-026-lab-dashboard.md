---
id: DD-026
title: Lab dashboard: age buckets, chart series, progress chip, waiting time, result grid, report rows
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-026 · Lab dashboard

## Context
The LIMS dashboard prototype and its Figma walkthrough of the reception and department flows (`references-private/designers/lims-dashboard/`)
were reviewed on 4 December 2026. The phone LIMS parts are DD-012. The System Owner said: go with the recommendations.

## Decision
1. **Age buckets** (`.age-buckets`; React `AgeBuckets`): waiting-time ranges with counts and bars; the oldest range turns overdue
   and is said in words; every bucket, bar and count opens one filtered list.
2. **Chart series**: line charts take two more series (`.linechart__s2`, `__s3`; React `LineChart` `extra`) and column charts
   group up to four (`.colchart--grouped`, `.chart-legend`), drawn from the existing hue inks; every series is named; the
   numbers are a tap away in a table. No new tokens.
3. **Progress chip** (`.progress-chip`; React `ProgressChip`): "11/21" with a meter, opening the state breakdown.
4. **Waiting time** (`.wait`; React `Wait`): "Pending for 29 days", caution then overdue at set thresholds, in words.
5. **Result grid** (`.result-grid`, `.result-flag`; React `ResultGrid`, `ResultFlagBadge`): desktop entry with value and unit,
   range, flag in words (High, Low, Normal), method and authorisation.
6. **Authorisation levels** L1–L3 use the stage tracker (DD-022); the state stays awaiting review until the last level, then
   approved. Waiting for results is submitted.
7. **Report rows** (`.report-row`; React `ReportRow`): final or interim, request, who and when, print and download.
8. **States** (extends RFC-007): Collected is received; In transfer is in progress; Sample requested is submitted; Resubmitted
   is a tag; test Pending is submitted (info), never red.
9. Role dashboards are the same board with a locked scope chip. The PDF report is a print template outside the library.
10. Screens: Lab dashboard, Enter results.

## Drift corrected
Uppercase buttons, navy active items and popover heads, colour per word and colour-only dots, a legend dropdown, tinted pills per
count, yellow note fields, errors before submit, stacked sheets, a desktop layout squeezed onto phones.
