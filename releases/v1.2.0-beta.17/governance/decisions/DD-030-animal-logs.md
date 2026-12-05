---
id: DD-030
title: Animal logs: session card, reading summary, reading log, average line and range columns
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-030 · Animal logs

## Context
The animal training prototype and the assessments mobile prototype (`references-private/designers/training/`,
`references-private/designers/assessments/`) were reviewed on 5 December 2026. Both log entries about one animal over time.
The System Owner said: go with the recommendations.

## Decision
1. **Session card** (`.session-card`; React `SessionCard`): ID, title and goal, the animal, two ratings with the rating display
   (DD-022: stars and the number), who and when. An unrated session says "Not rated". Sessions are grouped by day with
   `.day-divider`.
2. **Reading summary** (`.reading-summary`; React `ReadingSummary`): one measured type, its latest value and change as an
   arrow with words (`.delta`, neutral: higher is not always better), when last taken, then previous, average, lowest and
   highest as a panel stat group (2 × 2 when narrow). It opens the history.
3. **Reading log** (`.activity--log`; React `ReadingLog`): each reading with its date once in the gutter, who and when, and a
   note that opens.
4. **Charts**: a dashed average over the column chart named in the legend (`.colchart__avg`, `.chart-legend i.is-avg`); range
   columns for low-to-high readings such as heart rate (`.colchart--range`). The weight trend uses the line chart (DD-021).
5. A drop is coloured only when it is out of range; categories are not coloured. Screens: Training, Assessment history. No
   new tokens.

## Drift corrected
Yellow stars and bars, a navy record head, colour per category, red for every drop, dates repeated on every row.
