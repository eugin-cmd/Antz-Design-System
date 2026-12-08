---
id: DD-027
title: Questionnaires (GRC audits): questions with outcomes, inline fix, answer rules, compliance score, schedules, recurrence, permissions
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-027 · Questionnaires

## Context
The GRC audit prototype (`references-private/designers/grc-audit/`) was reviewed on 4 December 2026. Count checks and
attestation are DD-014; this adds running and building audits as questionnaires. The System Owner said: go with the
recommendations.

## Decision
1. **Question** (`.question`, `.question__answers`; React `Question`): a numbered prompt with equal answers; the chosen answer
   shows its outcome as an icon and a word: **OK** approved, **Flag** discrepancy, **Fix** rejected. N/A is neutral and not
   scored. Required photos or comments are said under the question; errors show there, in words.
2. **Inline fix** (`.question__fix`): a Fix opens the corrective action in place: steps, due, to whom, priority.
3. **Answer rules** (`.answer-rules`; React `AnswerRules`): each answer's outcome is set by the author, not by colours per option.
4. **Compliance score** (`.score`; React `ComplianceScore`, `scoreBand`): the ring, points, what was lost; bands 90% and over
   Good, 70–89% Needs attention, under 70% Needs work, always in words; thresholds are the owner's. A flag repeated twice in a
   row becomes Fix, shown as "Repeated".
5. **Schedules** (`.schedule-list`, `.schedule-row`; React `ScheduleRow`) and **recurrence** (`.recur`; React `Recurrence`),
   said back in a sentence.
6. **Permissions** (`.perm-matrix`; React `PermMatrix`): departments by View, Do and Build; stacked on phones.
7. Task states: To do draft, In progress, In review awaiting review, Done completed. Tablet and desktop use the shell with a
   side rail and the list beside the record.
8. Screens: Run an audit, Audit result.

## Drift corrected
Navy heroes, stat band, tabs and selected outcomes; uppercase buttons; colour per status word; red-only overdue and points; a
score ring without a word; clipped phone layouts.
