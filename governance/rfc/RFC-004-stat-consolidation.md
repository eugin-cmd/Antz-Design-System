---
id: RFC-004
title: One Stat inside the Widget frame, instead of nine figure blocks
author: Claude (Design System agent), from the maturity assessment of 2 December 2026
date: 2026-12-03
class: minor (deprecations with aliases); the removals are major
status: accepted
---

## The need
A "figure with a label" (2,904 animals · +12 this week) is drawn by nine different blocks, and the dashboard widget
(`.widget`) is one block with 11 fills and 13 parameters in the docs generator that covers stat, hero, photo and list
widgets. For LIMS dashboards (samples received, pending, overdue) teams need one figure component and one frame.

## What exists today
Usage counted on 3 December 2026 (38 reference screens, docs pages, examples and templates):

| Block | Screens | Docs pages | Examples | What it is |
| --- | --- | --- | --- | --- |
| `.widget` | 24 | 5 | 1 | Dashboard widget: frame, head, figure, caption, pill, actions (90 CSS rules) |
| `.figures` | 2 | 4 | 0 | A row of figures on a sunken panel (also `.record-hero__stats`) |
| `.glass-stat`, `.glass-stats` | 3 | 2 | 0 | Figures with a meter on a photo hero |
| `.glass-chip` | 5 | 2 | 0 | A figure on glass (hero corner) |
| `.status-tile` | 1 | 2 | 0 | A figure on a status-coloured tile |
| `.figure-block` | 1 | 1 | 1 | Figure with a chart below |
| `.stat` | 0 | 7 | 0 | Figure, label, delta: the documented base ("Stat cards" docs section) |
| `.stat-row` | 0 | 6 | 0 | A row of `.stat` |
| `.stat-card` | 0 | 2 | 0 | A card around a `.stat` |

`.stat`, `.stat-row` and `.stat-card` are documented in the docs' Stat cards section but used on no reference screen:
the screens use the widget instead. That is the overlap this RFC resolves.

## Proposal
1. **Stat** (molecule): figure, label, optional delta, caption and meter. Sizes `md`, `lg`, `hero`. Surfaces `plain`,
   `sunken`, `glass` (on photos) and `tone` (a status tone, replacing the status tile). Built on `.stat`, which already
   has the right name and the docs.
2. **Stat group** (layout): a row of Stats, with dividers or a sunken panel. Replaces `.stat-row`, `.figures` and
   `.glass-stats`.
3. **Widget** (organism) becomes a frame only: head (icon, title, period picker, menu), body slot, foot (pill, link).
   Its body takes a Stat, a chart, a list or a photo. The 11 fills stay as widget tones.
4. Steps: **Minor** adds the Stat API and the frame-and-body widget, keeps the old classes as aliases, lists them in
   `governance/deprecations.json`, writes `specs/components/stat.md` and `widget.md`, and moves the screens.
   **Major (2.0)** removes the aliases.

## Alternatives considered
- **Make `.widget` the only figure component:** it already carries most screens, but it is a card frame, and figures
  also appear in heroes, sheets and tables, where a frame is wrong.
- **Keep the stat cards as a separate docs family:** leaves two answers to the same question.

## Accessibility
Figures need their label in the same reading order ("2,904 animals", not "2,904" then "animals" far away), tabular
figures, and deltas that say the direction in words ("up 12"), not only by colour or arrow. Glass stats keep the media
contrast pairs; tone stats keep the status pairs.

## Impact
Dashboard widgets on 24 screens, module and role homes, record detail, the widget gallery and `tools/style7.py`
(`widget()`, `figures()`). Nothing breaks in the minor step.

## Decision
Accepted as recommended by the System Owner (Eugin Robinson), 3 December 2026, after the visual review. Target: 1.2.0-beta.11 for the minor step; the alias removals wait for 2.0.
