---
id: RFC-005
title: Three label components with clear jobs: Status badge, Chip and Tag chip
author: Claude (Design System agent), from the maturity assessment of 2 December 2026
date: 2026-12-03
class: minor (deprecations with aliases); the removals are major
status: accepted
---

## The need
Small rounded labels are drawn by several blocks whose jobs overlap. The same state can appear as a `.tag`, a
`.status` or a `.prio-tag` on different screens, so people learn three looks for one meaning. LIMS adds many states
(sample received, in testing, awaiting review, reported, rejected), which makes a single, fixed answer more important.

## What exists today
Usage counted on 3 December 2026 (38 reference screens, docs pages, examples and templates):

| Block | Screens | Docs | What it is | Keep? |
| --- | --- | --- | --- | --- |
| `.status` | 11 | 17 | State pill with a dot; nine kinds (draft spec: `status-badge.md`) | Yes: the **Status badge** |
| `.tag-chip` | 3 | 4 | User-applied tags with priority (DD-009, tested on web and React Native) | Yes: the **Tag chip** |
| `.chip` | 10 | 7 | Filter and input chips (selectable, removable) | Yes: the **Chip** |
| `.tag` | 16 | 12 | Small uppercase label (10.5px, bold, overline tracking); `--soft`, `--glass` | Merge |
| `.prio-tag` | 6 | 4 | Priority label in lists (high, info, plain) | Merge |
| `.count` | 17 | 10 | A number badge | Keep (not a label) |
| `.sex-tag` | 12 | 9 | M, F, U, juvenile marks on animal media | Keep (domain, animals) |

Out of scope after checking the code: `.priority` is the priority *picker* (a selection control), `.glass-chip` is a
figure on glass (RFC-004), and `.ac-pill` is the animal card's weight and age pill (domain).

## Proposal
Three components, each with one job:

| Component | Job | Absorbs |
| --- | --- | --- |
| **Status badge** | The system's state of a thing (workflow, health, approval). Colour from the status kinds. | `.tag` when it shows a state; `.prio-tag` (priority is shown as a status kind: high = caution, critical = danger, the same scale as DD-009) |
| **Chip** | Something people choose or remove (filters, inputs, selections). | none |
| **Tag chip** | A label people apply to records (DD-009). | `.tag` when it shows a user label |

Steps:
1. **Minor:** add `overline` and `glass` variants to the Status badge, so `.tag`'s two real uses have a home. Keep
   `.tag` and `.prio-tag` as aliases, listed in `governance/deprecations.json`. Settle the remaining questions in
   `specs/components/status-badge.md` and move the screens. Pair this with the LIMS workflow status proposal, so every
   state has one fixed kind.
2. **Major (2.0):** remove the aliases.

## Alternatives considered
- **Keep `.tag` as a fourth, purely typographic label:** acceptable if the design team wants the uppercase overline
  look; it should then be documented as decoration that never carries a state.
- **Merge everything into one Label with a `role` prop:** fewer names, but filters (interactive) and states (static)
  have different accessibility and behaviour, so one component would need too many rules.

## Accessibility
Status badges are static text; chips are buttons or checkboxes with a pressed or selected state; tag chips follow
DD-009 (focus ring inside the clip path, "+N" keeps its accessible name). `.tag`'s 10.5px text is below the type
scale; the overline variant should use `--text-2xs` with the contrast pairs checked.

## Impact
16 screens use `.tag` and 6 use `.prio-tag`; docs pages: badges, record lists, lists and charts, dashboard widgets,
mobile tags. The agent's guidance must name the three components and their jobs. Nothing breaks in the minor step.

## Decision
Accepted as recommended by the System Owner (Eugin Robinson), 3 December 2026, after the visual review. Target: 1.2.0-beta.11 for the minor step; the alias removals wait for 2.0.
