---
id: DD-028
title: IoT devices: device card, offline sensor card, threshold assessment, split bar
status: accepted
accepted: 2026-12-05 (System Owner)
date: 2026-12-05
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.17 }
---

# DD-028 · IoT devices

## Context
The IoT device management prototype (tablet, v3; `references-private/designers/iot-devices/`) was reviewed on 4 December 2026.
The System Owner said: go with the recommendations.

## Decision
1. **Device card** (`.iot-device`; React `DeviceCard`): name, type, ID, place, sensors, last seen. **Connection and mapping are
   separate**: Online is completed with the live dot; Offline is overdue with how long in words; Not mapped is a neutral tag
   beside it, never instead of it. Battery and signal are an icon and a number.
2. **Sensor card** is the monitoring card (DD-019) with "used by n assessments" (`.monitor__uses`); offline (`.monitor--offline`)
   greys the last value, hides the trend and says the gap in words (React `MonitorCard` `offline`, `uses`).
3. **Threshold assessment** (`.result--assessment`; React `ThresholdAssessment`): a value against its safe range with a
   sentence that **agrees** with the badge: In range; Below or Above range (danger, in words); No readings (neutral); Needs a
   device (on hold, with Assign).
4. **Split bar** (`.split-bar`; React `SplitBar`): online and offline in one bar with the counts in words.
5. Mapping a device uses the location picker (DD-022); the scan → device → map → toast flow uses existing parts; unmapping
   lists the assessments it affects.
6. Dashboard follows variant A (figures, neutral tiles); records use the Style 7 hero; phones use device cards.
7. Screens: Devices, Device. No new tokens.

## Drift corrected
Navy hero bands, chips and toast; colour per tile; status washes on tiles and icons; a red-filled navigation button; one badge
mixing mapping and connection; a badge contradicting its sentence; a fixed tablet frame.
