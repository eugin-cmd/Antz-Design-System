---
id: RFC-003
title: One Hero component instead of eight hero blocks
author: Claude (Design System agent), from the maturity assessment of 2 December 2026
date: 2026-12-03
class: minor (deprecations with aliases); the removals are major
status: accepted
---

## The need
Eight blocks draw the large coloured header at the top of a home, module page, sheet or record. Each was added with a
design decision (DD-005 to DD-009) and none replaced an older one. Designers and the agent have to choose between them
with no rule, products must rebuild eight things instead of one, and fixes made to one (contrast, focus, motion) don't
reach the others.

## What exists today
Usage counted on 3 December 2026 across the 38 reference screens, the docs pages, and the examples and templates:

| Block | Screens | Docs pages | Examples | CSS rules | What it is |
| --- | --- | --- | --- | --- | --- |
| `.hero-photo` | 13 | 7 | 1 | 36 | Photo hero with overline, title, figures and actions (DD-005) |
| `.band-hero` | 8 | 1 | 0 | 16 | The same geometry on a gradient band with the rings texture |
| `.sheet-hero` | 5 | 3 | 0 | 8 | Header of a side sheet or record sheet (DD-009) |
| `.hero-panel` | 1 | 1 | 1 | 10 | Role-home hero panel |
| `.hero-strip` | 1 | 1 | 0 | 8 | Photo beside a deep band ("Today's egg collection") |
| `.record-hero` | 0 | 1 | 0 | 9 | Record header in side sheets |
| `.hero-band` | 0 | 1 | 0 | 6 | Gradient band (gradients page) |
| `.entity-head` | 0 | 1 | 0 | 15 | Dark entity header (launcher page) |

`.hero-photo` and `.band-hero` have the same base rule, line for line, except the background: a photo against a
gradient band. Four blocks appear on no reference screen.

Not in scope: `.page-head`, `.detail-head` and `.greeting` are layout headers (a title row), not heroes.

## Proposal
One **Hero** with three axes, built on the shared `.hero-photo` / `.band-hero` geometry:

| Axis | Values | Replaces |
| --- | --- | --- |
| Background | `photo` (default) · `band` (a module or tone gradient) · `split` (photo beside a band) | `.hero-photo`, `.band-hero`, `.hero-band`, `.hero-strip` |
| Context | `page` (default) · `sheet` (inside a sheet: smaller radius and padding) · `record` (record header with stats) | `.sheet-hero`, `.record-hero`, `.entity-head` |
| Size | `md` (default) · `lg` (role homes) | `.hero-panel` |

Slots, shared by all: back button, overline, title, meta row, figures (glass stats), actions, foot bar.

Steps:
1. **Minor (next beta):** add `.hero` with the modifiers above, written once from the existing rules. Keep every old
   class as an alias. List the seven replaced classes in `governance/deprecations.json`, so the check warns
   (ANTZ-DEP-01) with the replacement. Write `specs/components/hero.md`. Move the reference screens to `.hero`.
2. **Major (2.0):** remove the aliases, with a migration table in the changelog.

## Alternatives considered
- **Keep all eight, document when to use each:** cheapest, but the overlap stays and each fix still has to be made up
  to eight times.
- **Merge only `.hero-photo` and `.band-hero`:** the safest first step (identical geometry) and a fallback if the full
  merge is too much at once.

## Accessibility
One component means one place for the photo scrim contrast (`--gradient-scrim-photo`), heading level, focus order of
the slots and reduced motion. The merged component must pass the existing contrast pairs for media text and on-strong
text in all four modes.

## Impact
Docs pages: module homes, role homes, side sheets, record detail, launcher, gradients, timelines and charts, tags.
Screens: 28 block uses across the reference screens (counted once per block per screen). The agent's guidance (`agent/skills`) must name the Hero only.
Nothing breaks in step 1. Step 2 is breaking for products that copied the old classes.

## Decision
Accepted as recommended by the System Owner (Eugin Robinson), 3 December 2026, after the visual review. Target: 1.2.0-beta.11 for the minor step; the alias removals wait for 2.0.
