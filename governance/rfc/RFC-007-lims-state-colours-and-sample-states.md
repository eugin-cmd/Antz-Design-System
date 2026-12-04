---
id: RFC-007
title: LIMS state colours follow the lab's legend; sample states and a solid badge
author: Claude (Design System agent), from the LIMS mobile review of 4 December 2026
date: 2026-12-04
class: minor (state tokens re-aliased and added; no new hues)
status: accepted
amends: RFC-006
---

## The need
The designers' LIMS mobile screens (159 screens, `references-private/designers/lims-mobile/`) carry a legend that the
lab team works by: test states (pending, in progress, completed, cancelled) as soft badges, and sample states
(received, in progress, not received, rejected) as filled badges, with *in progress* in yellow. RFC-006 showed
*in progress* in blue and had no sample states. The legend's own colours fail contrast (7 of 8 pairs below 4.5:1,
from 1.7:1) and two use the brand green, which FD-001 keeps for main actions.

## Decision (System Owner, 4 December 2026)
1. **In progress is amber** (the caution kind), as in the lab's legend.
2. So that amber keeps one meaning ("work is under way"), **awaiting review moves to info** (blue, with submitted:
   "waiting for someone") and **on hold moves to neutral** (with its pause icon and word). These two moves were the
   agent's recommendation; the System Owner confirmed both on 4 December 2026.
3. **Sample states are added:** *received* (success, icon package) and *not received* (neutral, icon truck).
   *Rejected* already exists (danger). A test's *pending* is the module word for *submitted*.
4. **A solid badge** (`.status--solid`, React `solid`) shows sample states filled, so they read apart from test
   states. Every state gets `--color-state-<state>-solid` and `-on-solid`, aliasing the status kinds' solid tokens;
   the neutral states use ink 550 with white, which passes 4.5:1.
5. **No new primitives and no legend sheet:** the lab's colours map onto the existing status families, and every
   badge carries a word and an icon.

## Consequences
- 12 states; 868 contrast checks pass in four modes (light, dark, and both high-contrast modes).
- Screens showing *awaiting review* change from amber to blue, and *on hold* from amber to grey.
- The agent, the spec, the React package and the docs name the twelve states.
