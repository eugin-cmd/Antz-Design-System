---
id: DD-017
title: Patient record: record sections, vitals tile, severity and findings, medication course, precaution card
status: accepted
accepted: 2026-12-04 (System Owner)
date: 2026-12-04
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-017 · Patient record

## Context
The 22 Sep 2026 revision of the Hospital section of the Antz Mobile handoff (25 tablet screens;
`references-private/designers/hospital-sep22/`) was reviewed on 4 December 2026. 17 screens repeat the 8 Sep version
built in DD-016. The 8 new ones (the panel view with the patient record, discharge and mortality details, the table
views) have 11 parts: 5 the same, 2 drift, 3 gaps and 1 decision. The System Owner approved the recommendation.

## Decision
1. **Record section** (`.record-section`; React `RecordSection`): a card with a title, a count and View all. A patient
   record is a column of them. Tiles that run sideways go in a `.scroll-row` (React `ScrollRow`).
2. **Vitals tile** (`.vital`; React `VitalTile`): one reading, when, and a tiny trend drawn from tokens: bars for
   amounts (weight, food), a line for rates (temperature, heart rate); the latest bar is solid. Opens its history.
3. **Severity** (`.severity`; React `Severity`, `Finding`): one three-step scale for symptoms: **Mild** (neutral),
   **Moderate** (caution), **Severe** (danger). The designers' "High" and "Medium" become Severe and Moderate, so one
   word means one thing. The course is said in words ("Day 6 · improving from Severe").
4. **Assessments** (certainty: Confirmed, Tentative; prognosis: Good, Guarded, Poor) are plain words, not colours, so
   the only red on a record is what is severe.
5. **Medication course** (`.course`, `.dose-times`; React `MedicationCourse`): how often, the dose times (more than
   three fold into "+N more"), Day 3 of 7 with a meter, the dates, and for follow-up prescriptions the route and a note.
   A controlled medicine says Controlled.
6. **Precaution card** (`.precaution`; React `PrecautionCard`): a medicine that caused an adverse effect, Avoid on the
   danger colour, and the record and date it was stopped.
7. **List beside a record** (`.split--list`): the patient list beside the chosen record from tablet width.
8. Screens: Patient record, Discharge details. No new tokens.

## Amendment, 4 December 2026 (DD-019)
Prognosis has five words, Favourable, Guarded, Doubtful, Poor and Grave (the vets' scale), not three; still plain words, never
colours.

## Drift corrected as screens move onto the system
Navy page headers (the Style 7 record header instead), yellow clinical-note cards (comments, DD-013), a red "CS" tile
(the word Controlled), a colour per severity word, and the QR code in a table drawn as an image (an icon button).

## Same as the system
The panel and table views (record list, split view, table with a pinned first column, list group), admission facts
(`.kv`, the patient card's reason), surgery rows (list rows), mortality and necropsy facts (`.kv`, workflow states) and
attachments (file tiles).
