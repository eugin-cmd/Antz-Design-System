---
id: RFC-008
title: Audit states: Discrepancy and Unverified
author: Claude (Design System agent), from the Audit Enclosure review of 4 December 2026
date: 2026-12-04
class: minor (two state tokens aliasing existing status kinds; no new hues)
status: accepted
amends: RFC-006, RFC-007
---

## The need
The Audit Enclosure screens (Figma, 22 Jul 2026) show three audit states: Unverified (red), Verified (green) and
Discrepancy (yellow). Amber already means *in progress* (RFC-007), and red would make "not checked yet" look like an
error.

## Decision (System Owner, 4 December 2026; the agent's call on Unverified)
1. **Verified** is the existing *Approved* state (green, check).
2. **Discrepancy** is a new state on the **warning** kind (coral, alert icon): a check found a difference that needs
   attention, not a failure. It shares colour and icon with *Overdue*; the word tells them apart.
3. **Unverified** is a new **neutral** state (grey, question-mark icon): nothing has been checked yet. It is its own
   state rather than *Draft*, because a draft means work started and not submitted.
4. Both get `bg`, `text`, `border`, `solid` and `on-solid` tokens; 892 contrast checks pass in four modes.
