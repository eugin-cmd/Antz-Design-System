---
component: Icon button
status: draft (written from components.css on 3 December 2026; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Icon button

## Purpose
A compact action shown as an icon only: headers, toolbars, card corners, the module bar. Used on all 38 reference
screens. Don't use it when the action needs words to be understood (use a button with a label), or for navigation
between pages (use a link or the navigation components).

## Anatomy
1. Container: `--size-control-lg` square (48px; 40px compact), `--radius-md`, fill `--color-surface-muted`.
2. Icon: an ANTZ Rounded icon in `currentColor` (`--color-text-secondary`).
3. Optional dot (`.icon-btn__dot`): 8px, `--color-signal-danger`, ringed in the container colour. Means "something new".
4. Focus ring: `--color-focus`, plus a 6px `--color-focus-glow` (shared with the button).

## Variants and sizes
| Variant | Class | Fill / icon | Use |
| --- | --- | --- | --- |
| Default | `.icon-btn` | `--color-surface-muted` / `--color-text-secondary` | Header and toolbar actions |
| Ghost | `.icon-btn--ghost` | transparent / secondary | Inside cards and rows |
| Round | `.icon-btn--round` | `--color-surface`, `--shadow-sm`, circle; lifts 2px on hover | Floating over content or photos |
| Solid | `.icon-btn--solid` | `--color-accent` / `--color-text-on-accent` | The main action when there is no room for a label |
| Tint | `.icon-btn--tint` | `--c` at 12% / `--c` (default `--color-accent-text`) | A toned action; set `--c` to a hue token |
| Line | `.icon-btn--line` | transparent, 1px `--c` at 45% / `--c` (default `--color-text-secondary`) | Outlined, low emphasis |
| On strong | `.icon-btn--on-strong` | `--color-surface-strong` at 34% / `--color-text-on-strong` | On dark bands and heroes |
| Small | `.icon-btn--sm` | 36px, `--radius-control`, 17px icon | Dense rows; 44px minimum target on touch screens |

## Properties (shared contract)
```ts
interface IconButtonProps {
  icon: AntzIconName;
  label: string;                  // required: the accessible name (aria-label / accessibilityLabel)
  variant?: 'default' | 'ghost' | 'round' | 'solid' | 'tint' | 'line' | 'on-strong';
  size?: 'sm' | 'md';             // default 'md'
  tone?: AntzHue;                 // for tint and line: sets --c
  dot?: boolean;                  // the "new" dot
  pressed?: boolean;              // for toggles: aria-pressed
  disabled?: boolean;
  onPress(): void;
}
```

## States
| State | Behaviour |
| --- | --- |
| Hover | Fill `--color-border`, icon `--color-text` (`--duration-fast`). Round lifts 2px (`--duration-base`, `--ease-move`); solid, tint and line darken their own fill |
| Focus | Focus ring and glow; never removed |
| Pressed (toggle) | `aria-pressed="true"`; no visual style is defined yet (open question 2) |
| Disabled | Icon `--color-text-disabled`, transparent fill, no lift |

## Theme behaviour
All fills are semantic tokens, so light, dark and high contrast follow the theme. Compact density uses the compact
`--size-control-lg` (40px). On-strong is designed for dark fills in every theme.

## Responsive behaviour
Same component at every size. The small size grows to a 44px target on coarse pointers (`@media (pointer: coarse)`).

## Accessibility
Native `<button type="button">` with `aria-label`; the icon has `aria-hidden="true"`. Toggles use `aria-pressed`.
The dot must also be announced (for example "Notifications, 3 new" in the label). Contrast: the icon needs 3:1 on its
fill; the gate checks `--color-text-secondary` on `--color-surface` and the app background, but not yet on
`--color-surface-muted`, the icon button's own fill (open question 4).

## Platform differences
- **Web (prototypes):** `.icon-btn` with a modifier.
- **Web (MUI):** `<IconButton>`; no theme override exists yet (the MUI theme overrides 8 components, not this one).
- **React Native:** `Pressable` with `accessibilityRole="button"` and `accessibilityLabel`; `hitSlop` to reach 44px.

## Usage
Do: always give a label; keep one solid icon button per surface; use ghost inside cards. Don't: use an icon button for
an action people won't recognise from the icon; put two dots in one header.

## Testing
Each variant × light, dark, high contrast × comfortable and compact; keyboard (Tab, Enter, Space); the accessible name
is present; the touch target is at least 44px on touch screens.

## Open questions for design review
1. Tint and line overlap the button's tint and line, which are under review in the button spec. Decide them together.
2. Pressed toggles (`aria-pressed`) have no visual state. Should they use the solid fill?
3. `.icon-btn__dot` uses literal offsets (top 11px, right 12px), covered by EXC-001. Confirm the position.
4. Add `--color-text-secondary` on `--color-surface-muted` to the contrast gate (a build change, no visual change).

## Related
`specs/components/button.md`; ANTZ-A11Y-01, ANTZ-A11Y-02; DD-004 (icons).
