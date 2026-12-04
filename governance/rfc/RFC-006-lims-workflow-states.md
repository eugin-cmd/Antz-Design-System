---
id: RFC-006
title: LIMS workflow states: one fixed meaning, colour, icon and word for every state
author: Claude (Design System agent), from the maturity assessment of 2 December 2026
date: 2026-12-03
class: minor (new semantic tokens that alias existing status colours; no new hues)
status: accepted
---

## The need
Every LIMS module moves records through states: a sample is received, tested, reviewed and reported; a pharmacy request
is pending, approved and dispensed; a necropsy is scheduled, in progress and signed off. Today there are no state
tokens, so each screen picks a status kind on its own. The 1 December audit sampled the product's operational colours
(pending, in progress, completed) and found no system token for them, so the agent substitutes the generic warning and
danger colours. People then learn different colours for the same state in different modules, and "danger" starts to
mean "in progress".

## What exists today
- Status kinds (FD-002): success (olive green), caution (amber), warning (coral), danger (red), info (sky) and neutral,
  each with `bg`, `text`, `solid`, `on-solid` and (most) `border` tokens, all in the contrast gate in four modes.
- The status badge (`.status`, draft spec `specs/components/status-badge.md`) shows one kind with a dot and a word.
- Priority (DD-009) already maps high to caution and critical to danger.
- No list of workflow states, and no rule for which kind each state uses.

## Proposal
1. **A fixed state vocabulary** shared by all modules. Modules may use a subset and rename for their domain only
   through the mapping column (for example "dispensed" is the pharmacy word for *completed*).

| State | Meaning | Kind | Icon | Module words (examples) |
| --- | --- | --- | --- | --- |
| Draft | Started, not submitted | neutral | pencil | Draft |
| Submitted | Waiting for someone to pick it up | info | send | Requested, received |
| In progress | Someone is working on it | info (live dot) | clock | In testing, dispensing, in surgery |
| On hold | Paused, needs something | caution | pause | Awaiting sample, awaiting stock |
| Awaiting review | Done, needs a check or signature | caution | eye | Awaiting review, awaiting approval |
| Approved | Checked and accepted | success | check | Approved, verified |
| Completed | Finished and final | success | lock | Reported, dispensed, closed |
| Overdue | Past its due time, still open | warning | alert | Overdue |
| Rejected | Refused or failed a check | danger | x | Rejected, failed QC |
| Cancelled | Stopped, no longer needed | neutral (strikethrough label) | minus | Cancelled, withdrawn |

2. **Semantic state tokens** that alias the existing status colours, so screens name the state, not the colour:
   `--color-state-<state>-bg`, `-text` and `-border` (for example `--color-state-awaiting-review-bg` →
   `--color-caution-bg`). They are added to `tokens/src/theme/light.json` as references, so dark and high contrast
   follow automatically, and the contrast gate checks each `text` on `bg` pair. No new hue is introduced.
3. **Status badge** gets a `state` property that picks the kind, icon and word from this table.
4. Each state has **one icon and one word** (all icons are in the existing ANTZ Rounded UI set), so colour is never the only signal (WCAG 1.4.1).

## Alternatives considered
- **Adopt the shipped app's operational colours** (from the 1 December audit samples) as new hues: matches the current
  product, but adds colours that FD-002 reserves, and needs the product's exact values (decision 2 and decision 5 in
  that audit) before anything is built. If the System Owner chooses this, the state tokens in step 2 stay; only their
  references change.
- **Leave it to each module:** keeps today's drift.

## Accessibility
Every state pairs a colour with an icon and a word. The caution and warning `text`-on-`bg` pairs already pass AA in
four modes; the gate will check the new state aliases too. The in-progress live dot must stop under reduced motion
(a known issue in the status badge draft).

## Impact
New tokens (a minor change). Screens that show states: approvals, pharmacy requests and dispense, lab, hospital,
necropsy, tasks, help desk. The agent's guidance names states, not colours. Nothing breaks; existing status classes
keep working.

## Questions for the design team before acceptance
1. Is this the right list of states for lab, medical and pharmacy work? What's missing (for example "quarantined",
   "retest")?
2. Should *submitted* and *in progress* both be info, or should one move to neutral?
3. Do the product's current operational colours need to be kept (see the first alternative)?

## Decision
Accepted as recommended by the System Owner (Eugin Robinson), 3 December 2026, after the visual review. Target: 1.2.0-beta.11 for the minor step; the alias removals wait for 2.0.

**Amended by RFC-007 (4 December 2026):** in progress is amber (caution), awaiting review is info, on hold is neutral; the sample states received and not received are added; every state has a solid badge.
