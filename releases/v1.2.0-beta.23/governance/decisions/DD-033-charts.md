---
id: DD-033
title: Charts: series colours, ramps, rules, the chart frame, and the first chart families
status: accepted
accepted: 2026-12-06 (System Owner)
date: 2026-12-06
owner: System Owner
approver: System Owner (Eugin Robinson)
versions: { introduced: 1.2.0-beta.19 }
---

# DD-033 · Charts

## Context
The System Owner asked for a full collection of charts for Antz dashboards, with every colour from the colour system
(6 December 2026). Built on TD-006.

## Decision
1. **Series colours** (`--color-chart-series-1` to `-7`, `--color-chart-series-other`): steps of existing families, no new
   values. Order: teal, coral, violet, wine, bronze, sky, mint; Other is neutral. Chosen by a search over the families with
   the data-visualisation validator: in light and dark, every neighbouring pair stays apart under protan and deutan
   colour-blindness (worst ΔE 12.7 light, 11.3 dark; target 8), for full colour vision (worst 18.8 and 17.0; floor 15), and
   every slot is at least 3:1 on the chart surface (in the build's contrast gate, all four modes). The first three stay apart
   even all at once, so scatter plots take three series at most. Seven hue families are distinct; an eighth series folds
   into Other.
2. **Amounts** (`--color-chart-seq-1` to `-7`): teal, low near the surface (light to dark in light mode, dark to bright in
   dark mode). Heatmaps use all seven; ordered steps (stages, tiers) use 3 to 7, each at least 2:1 on the surface.
3. **Above and below a norm** (`--color-chart-div-low-3` to `-high-3`): sky below, coral above, neutral middle.
4. **Rules:** fixed order, never cycled; colour follows the entity, not its rank; one y axis, never two; text in text
   colours, never series colours; status colours only with an icon and a word, never as a series; a legend for two or more
   series; a Table view for every chart; bars start at zero with 4px rounded data ends; 2px lines; a 2px surface gap
   between stacked parts; no gradients (the library's area brightening is switched off).
5. **The chart frame** (`.chart`; React `ChartFrame`): title, one-line description, Chart/Table switch, legend, plot.
6. **First families** (React, `@antz/react/charts`): `Bars` (columns, bars, grouped, stacked, 100%, target line), `Lines`
   (line, area, stacked area, step, normal-range band, target), `Donut` (seven parts and Other, total in the middle),
   `Sparkline` (trend in words), `GaugeChart` (status band in words), `Scatter` (three series at most).
7. **Existing CSS charts** move onto the series tokens (column fill, line series 1 to 3, grouped columns, legends).
8. **Catalogue still to build:** lollipop, bullet, histogram, box plot, bubble, funnel, waterfall, calendar heatmap,
   population pyramid, survivorship curve (next); treemap, waffle, Sankey, timeline and Gantt, punch card, radar, small
   multiples (after). Docs: Charts section (Chart foundations, Bar and column, Line and area, Donut sparkline and gauge,
   Scatter).

## Batch 2 (6 December 2026)
Built on the same frame, tokens and rules. On the MIT core: `Histogram` (touching columns, bin width said), `Waterfall`
(increase coral, decrease sky, totals neutral; every step labelled, long labels angled), `PopulationPyramid` (males left,
females right, oldest band at the top, one scale both sides), `Survivorship` (stepped % alive with the half-way line). As
Antz SVG (no Pro licence): `Lollipop` (ranking, biggest first), `Bullet` (actual, target and poor, fair, good ranges in
greys, darker worse), `BoxPlot` (quartiles, median, whiskers at 1.5 × IQR, outliers, optional reference range), `Bubble`
(third measure as dot area, three series at most), `Funnel` (one colour, share carried on in words), `CalendarHeatmap`
(Monday-first weeks, five ramp steps plus none, less-to-more scale). Custom SVG marks take keyboard focus and show the same
tooltip as the library. Docs: Distribution, Funnel and waterfall, Calendar heatmap and Animal populations pages; lollipop
and bullet on Bar and column; bubble on Scatter and bubble.

## Batch 3 (6 December 2026)
`Radar` on the MIT core (grid in the axis colour, no stripes; three profiles at most). As Antz SVG: `Treemap` (squarified,
biggest first, seven parts then Other; label ink chosen per tile for contrast), `Waffle` (a hundred squares by largest
remainder), `Sankey` (flows sized by value; only flows leaving a coloured node are coloured, mixed flows further on stay
neutral; labels keep a surface halo), `Timeline` (spans as bars, single days as diamonds, a today line), `PunchCard` (dot area
by value per weekday and hour) and `SmallMultiples` (one small line per animal or site on one shared scale, stated under the
panels). Docs: Treemap and waffle, Radar and small multiples; Sankey on Flow charts; timeline and punch card on Time and
calendar. The catalogue in this record is complete; maps wait for a decision on map data.

## Notes
Coral (series 2) sits near the warning status colour and sky (series 6) near info. That is allowed because a status is
never shown by colour alone.
