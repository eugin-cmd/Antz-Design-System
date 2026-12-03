---
component: Stat and Stat group
status: draft (RFC-004, accepted 3 December 2026; written from components.css; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Stat and Stat group

## Purpose
**Stat** shows one figure with its label: "2,411 Species", "2 Waiting to be admitted". **Stat group** lays several
Stats out together. Use them in heroes, sheets, widgets and record headers. Don't use a Stat for a status (use the
status badge) or for a list of values (use a list or a table).

## Anatomy
- Stat: the figure (`.stat__value`, or a `<b>`) and its label (`.stat__label`, or a `<small>`), in reading order in
  one element, so it reads "2,411 Species".
- Stat group: Stats side by side, wrapping on narrow screens.

## Variants and sizes
| Component | Class | Was | Use |
| --- | --- | --- | --- |
| Stat | `.stat` | `.stat` | Plain figure and label |
| Stat, glass | `.stat--glass` | `.glass-chip` | A figure on a photo (hero corner) |
| Stat, tone | `.stat--tone` with `--caution`, `--danger`, `--success`, `--warning` | `.status-tile` | A figure on a status colour ("Emergencies incoming") |
| Stat, chart | `.stat--chart` | `.figure-block` | A big figure with a chart or note below |
| Stat sizes | `.stat--lg`, `.stat--hero`; `.stat--accent` | `.stat` | Bigger figures; the accent colour |
| Stat group, row | `.stat-group--row` with `--boxed`, `--center`, `--wash-*` | `.stat-row` | Figures in a row, optionally boxed or on a wash |
| Stat group, panel | `.stat-group--panel` (and `--glass` on photos) | `.figures` | Figures on a sunken panel with dividers |
| Stat group, meters | `.stat-group--meters` | `.glass-stats` | Glass figures, each with a small meter, on a photo |

## Properties (shared contract)
```ts
interface StatProps {
  value: string;                       // formatted: "2,411", "₹62,500"
  label: string;
  surface?: 'plain' | 'glass' | 'tone' | 'chart';
  tone?: 'caution' | 'danger' | 'success' | 'warning';   // with surface 'tone'
  size?: 'md' | 'lg' | 'hero';
  delta?: { value: string; direction: 'up' | 'down' };   // said in words, not only by colour or arrow
}
interface StatGroupProps { setting: 'row' | 'panel' | 'meters'; glass?: boolean; children: ReactNode }
```

## States
Static. A Stat that opens something is wrapped in a link or button.

## Theme behaviour
Tone stats use the status pairs; glass stats use the media pairs. Glass surfaces (`stat--glass`, the glass panel and
meters) take the text colour of what they sit on, so place them on a photo or a hero, which sets `--color-media-text`. Both are in the contrast gate in four modes.

## Accessibility
Figures use tabular numbers. The figure and its label are one element in reading order. Deltas say their direction
("up 12").

## Platform differences
- **Web (prototypes):** the classes above.
- **React:** `<Stat value=… label=… surface=… />` and `<StatGroup setting=… items=… />` in `@antz/react` (from the release after 1.2.0-beta.11), tested against the docs' CSS versions.
- **React Native:** a `View` with two `Text`s; `fontVariant: ['tabular-nums']`.

## Notes on the migration
The old names still work and are listed in `governance/deprecations.json` (removed in 2.0). The move was proven pixel
by pixel on 27 pages at 1280 and 390px. Base `.stat` properties that the merged blocks never set (gap, min-width) are
reset in their copies, so they look exactly as before.

## Not done yet (RFC-004)
`.stat-card` and the frame-only Widget: the widget (90 rules, 11 fills) becomes a frame whose body holds a Stat, a
chart, a list or a photo. That is a redesign, not a rename, and needs its own visual review against Style 7.

## Open questions for design review
1. Should the panel and meters groups share one layout, with only the surface changing?
2. Do tone stats need all four tones, or only caution and danger (as on the screens)?

## Related
RFC-004, DD-003, DD-008, DD-010.
