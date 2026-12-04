---
component: Button
status: beta
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Button

## Purpose
Starts an action. One **primary** button per header, drawer or dialog (rule ANTZ-COL-05). Use a link for navigation, and an icon button for compact toolbars.

## Anatomy
1. Container: `--size-control-md` high (42px; 36px compact), `--radius-control`.
2. Label: `--text-md`, `--weight-semibold`, sentence case.
3. Optional leading icon: 18px, `currentColor`.
4. Focus ring: `--color-focus`, 2px, offset 2px, with `--color-focus-glow`.

## Variants
Every `.btn--*` class in `components.css` is listed here; `tools/test.mjs` fails if the two differ.
**Core** variants are the product API (the `variant` property). **Extended** ones exist for specific patterns and stay
class-only until promoted. **Under review** ones overlap a core variant or a usage rule and need a System Owner
decision (keep, merge or deprecate); don't use them in new work meanwhile.

| Variant | Class | Fill / label | Use | Status |
| --- | --- | --- | --- | --- |
| Neutral | `.btn` (no modifier) | `--color-surface-muted` / `--color-text-secondary` | Quiet default when nothing else fits | Core |
| Primary | `.btn--primary` | `--color-accent` (#37BD69) / `--color-text-on-accent` (#00210C) | The one main action | Core |
| Secondary | `.btn--secondary` | `--color-accent-soft` / `--color-accent-text` | Second action | Core |
| Outline | `.btn--outline` | `--color-surface`, 1px `--color-border-strong` / `--color-text` | Neutral second action, Export | Core |
| Ghost | `.btn--ghost` | transparent / `--color-text-secondary`; hover `--color-surface-muted` | Low-emphasis actions in headers, lists and cards (88 uses in the screens) | Core |
| Text | `.btn--text` | transparent / `--color-accent-text`; hover `--color-accent-soft` | Low-emphasis brand action ("View all") | Core |
| Tertiary | `.btn--tertiary` | `--color-tertiary-solid` (navy) / on-solid | Deep, structural actions on light pages | Core |
| Danger | `.btn--danger` | `--color-danger-solid` / on-solid | Delete, reject (confirm first) | Core |
| Link | `.btn--link` | transparent / `--color-text-link`, underlined, no height | An action that reads as a link inside text | Extended |
| Strong | `.btn--strong` | `--color-surface-strong` / `--color-text-on-strong` | The action on a dark band or hero | Extended |
| Secondary solid | `.btn--secondary-solid` | `--color-secondary-solid` (teal) / on-solid | Teal-led modules (home and pharmacy screens) | Extended |
| Caution, info, warning | `.btn--caution`, `.btn--info`, `.btn--warning` | status solid / on-solid | Rare; status-specific actions | Extended |
| Review | `.btn--review` | `--color-caution-bg` / `--color-caution-text` | "Review" on an item that needs attention (approvals) | Extended |
| Outline brand | `.btn--outline-brand` | transparent, 1px `--color-accent-text` / `--color-accent-text` | Brand outline | Under review: overlaps `.btn--line` |
| Line | `.btn--line` | transparent, 1.5px `--c` / `--c` (defaults to `--color-accent-text`) | Toned outline (set `--c` to a hue token) | Under review: overlaps `.btn--outline-brand` |
| Tint | `.btn--tint` | `--c` at 12% on surface / `--c` | Toned soft button (set `--c`) | Under review: overlaps `.btn--secondary` |
| Gradient | `.btn--gradient` | `--gradient-deep` / `--color-text-on-strong` | Docs only (Buttons, Figma mapping) | Under review: contradicts "no gradients on buttons" (Usage) |

| Size | Class | Height / radius |
| --- | --- | --- |
| Small | `.btn--sm` | `--size-control-sm`, `--text-sm`, `--radius-sm` (44px minimum target on touch screens) |
| Medium | (default) | `--size-control-md` (42px; 36px compact), `--radius-control` |
| Large | `.btn--lg` | `--size-control-lg`, `--text-lg`, `--radius-md` |
| Pill, full width | `.btn--pill`, `.btn--block` | `--radius-full`; `width: 100%` |

## Properties (shared contract)
```ts
type ButtonVariant = 'neutral' | 'primary' | 'secondary' | 'outline' | 'ghost' | 'text' | 'tertiary' | 'danger';
interface ButtonProps {
  variant?: ButtonVariant;        // default 'neutral' (the class .btn on its own)
  size?: 'sm' | 'md' | 'lg';      // default 'md'
  pill?: boolean;                 // .btn--pill
  icon?: AntzIconName;            // leading icon
  loading?: boolean;              // .is-loading: keeps width, spinner in the label colour, aria-busy
  disabled?: boolean;             // disabled or aria-disabled="true"
  fullWidth?: boolean;            // .btn--block
  onPress(): void;
  children: string;               // the label (required, even with an icon)
}
```

## States
| State | Behaviour (components.css) |
| --- | --- |
| Hover (pointer) | Fill moves to `--btn-bg-hover` (`--duration-fast`, `--ease-standard`). Primary also lifts by a third of `--motion-lift` (1px) with `--shadow-accent` (`--duration-base`, `--ease-move`) |
| Pressed | Scale `--motion-press` (0.98), `--duration-instant`; primary drops its shadow |
| Focus | `--color-focus` ring and a 6px `--color-focus-glow`; never removed |
| Disabled | `--color-disabled-bg` / `--color-text-disabled`; no lift, no press; ghost and link stay transparent |
| Loading | `.is-loading`: label transparent, a 16px spinner in `--btn-fg`, no pointer events; set `aria-busy="true"` |

## Theme behaviour
The primary button is identical in light and dark (#37BD69 + #00210C). High contrast: fill tone 30 with white (light), tone 90 with ink (dark). Compact: 36px high.

## Responsive behaviour
Same component at every size. In the mobile bottom action bar, buttons stretch to equal widths. On touch screens the minimum target is 44px.

## Accessibility
Native `<button>` (web) / `Pressable` with `accessibilityRole="button"` (native). Visible label always; icon-only actions use the icon button with `aria-label`. Contrast: primary label 7.07:1; hover 6.22:1; pressed 5.75:1.

## Platform differences
- **Web (prototypes):** `.btn .btn--primary`.
- **Web (dashboard, MUI):** `<Button variant="contained" color="primary">`; the generated theme sets the label colour and hover.
- **React Native:** `backgroundColor: c.accent`, `color: c.textOnAccent`, `borderRadius: radius.control`, `minHeight: size['touch-min']`.

## Usage
Do: one primary per surface; verbs ("Save record"); put the primary action last (right) in footers. Don't: two primary buttons side by side; white text on #37BD69; gradients on buttons; custom heights.

## Testing
Each variant × light/dark/high contrast × comfortable/compact in the theme tester's component kit; axe; keyboard (Tab, Enter, Space).

## Related
ANTZ-COL-02, ANTZ-COL-05, ANTZ-A11Y-01; FD-001, FD-003; Library v2 D1, D2, WCTL-02.
