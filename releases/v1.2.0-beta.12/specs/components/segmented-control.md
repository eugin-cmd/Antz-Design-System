---
component: Segmented control
status: draft (written from components.css and components.js on 3 December 2026; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Segmented control

## Purpose
Switches between two to five views of the same content (tabs) or picks one option from a short set (a period such as
7D · 30D · 30+). Used on all 38 reference screens. Don't use it for navigation between different pages (use the
navigation components), or for more than five options (use a select or chips).

## Anatomy
1. Track: `--color-surface-muted`, `--radius-md`, `--space-1` padding and gap.
2. Segments: `<button>`s of equal width, 38px high, `--text-md` semibold, `--color-text-secondary`.
3. Selected segment: `--color-surface` with a soft shadow and `--color-text`.
4. Optional sliding indicator (`.tab-indicator`, added by `components.js`): moves between segments instead of
   jumping.

## Variants and sizes
| Variant | Class | Look | Use |
| --- | --- | --- | --- |
| Default | `.segmented` | Muted track, white selected segment | View switches in panels |
| Block | `.segmented--block` | Full width | Sheets and phones |
| Pill | `.segmented--pill` | Round track, 28px segments, `--text-xs` | Small filters |
| Extra small | `.segmented--xs` | `--size-control-sm` segments, `--text-sm` | Period pickers in widget heads |
| Line | `.segmented--line` | No track; underline; selected text `--color-accent-text` with a 2px `--color-accent-indicator` line | Page-level tabs |
| Stat | `.segmented--stat` | 58px segments with a figure (`--text-2xl`, tabular) and a caption | Tabs that show counts |

## Properties (shared contract)
```ts
interface SegmentedControlProps<T extends string> {
  label: string;                         // accessible name of the group
  options: { value: T; label: string; icon?: AntzIconName; count?: number }[];
  value: T;
  onChange(value: T): void;
  variant?: 'default' | 'pill' | 'xs' | 'line' | 'stat';
  fullWidth?: boolean;                   // .segmented--block
  role?: 'tabs' | 'buttons';             // tabs switch panels; buttons pick a value
}
```

## States
| State | Behaviour |
| --- | --- |
| Hover | Text `--color-text` |
| Selected | `aria-selected="true"` (tabs) or `aria-pressed="true"` (buttons): surface fill and shadow, or the underline for line |
| Moving | With the indicator, the selection slides (`components.js`); colour changes over `--duration-moderate` |
| Focus | The focus ring on the segment |
| Disabled | Not defined yet (open question 2) |

## Theme behaviour
Semantic tokens; follows light, dark and high contrast. The selected segment's shadow is a literal
`rgba(0, 0, 0, .08)` (open question 3).

## Responsive behaviour
Segments share the width equally (`grid-auto-columns: minmax(0, 1fr)`). Use block on phones. Labels longer than a
segment are truncated by the grid; keep labels short.

## Accessibility
Tabs: `role="tablist"` on the track, `role="tab"` with `aria-selected` and `aria-controls` on segments, arrow keys move
between tabs. Buttons: a `role="group"` with `aria-label`, and `aria-pressed` on each button. The indicator respects
reduced motion (it jumps instead of sliding).

## Platform differences
- **Web (prototypes):** `.segmented` with `<button>` children; the indicator from `components.js`.
- **Web (MUI):** `<Tabs>` for the line variant (the MUI theme overrides `MuiTabs`); `<ToggleButtonGroup>` for the rest
  (no override yet).
- **React Native:** a row of `Pressable`s with `accessibilityRole="tab"` and `accessibilityState={{ selected }}`.

## Usage
Do: two to five options; short labels; keep the same order everywhere. Don't: mix icons-only and text segments in one
control; use it as a primary action.

## Testing
Each variant × themes; keyboard (arrow keys for tabs; Tab and Space for buttons); `aria-selected` / `aria-pressed`
follow the selection; the indicator lands on the selected segment after a resize; reduced motion.

## Open questions for design review
1. Three tab families exist: `.segmented`, `.icon-tabs` and `.tag-tabs`. Merge the last two into variants of this one?
2. Should segments have a disabled state?
3. Replace the literal selected-segment shadow with a shadow token (for example `--shadow-xs`).

## Related
Chips and tabs page; `.tab-indicator`; DD-006.
