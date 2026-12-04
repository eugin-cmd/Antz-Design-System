---
component: Text field
status: draft (written from components.css on 3 December 2026; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Text field

## Purpose
Enters or edits a single value: names, IDs, dates, doses, notes (with the textarea). Used across forms, sheets and
quick add. Don't use it to search (use the search field) or to pick from a known list (use a select or a picker).

## Anatomy
1. Field wrapper `.field`: a column with `--space-1-5` gaps.
2. Label `.field__label`: `--text-sm`, semibold, `--color-text-secondary`. Optional `.req` mark (`--color-danger-text`),
   `.opt` text ("optional") and a help button (`.field__help`, 24px).
3. Control `.input` (or `.textarea`, `.select`): at least 44px high, 1px `--color-border-input`, `--radius-control`,
   `--color-surface`, `--text-md`.
4. Hint `.field__hint` (`--text-xs`, `--color-text-muted`) or error `.field__error` (`--color-danger-text`, with an icon).

## Variants and sizes
| Variant | Class | Look | Use |
| --- | --- | --- | --- |
| Outlined | `.input` | Surface fill, border | Default in forms and sheets |
| Filled | `.input--filled` | `--color-surface-muted`, no border until hover | Dense panels |
| Floating label | `.field--float` | The label sits on the border | Compact forms that match the Figma "filled-out" status |
| Large | `.input--lg` | 52px, `--text-lg` | Quick add on phones |
| Input group | `.input-group` | An input with leading or trailing addons (units, icons) | Doses, weights, money |
| Large label | `.field__label--lg` | `--text-md`, `--color-text` | Single-question sheets |

## Properties (shared contract)
```ts
interface TextFieldProps {
  label: string;
  value?: string;
  onChange(value: string): void;
  type?: 'text' | 'number' | 'email' | 'tel' | 'date' | 'password';
  placeholder?: string;           // an example, never the label
  hint?: string;
  error?: string;                 // sets aria-invalid and shows the error line
  status?: 'success' | 'warning'; // .input--success / --warning, with a matching hint
  required?: boolean;             // the .req mark and aria-required
  optional?: boolean;             // the "optional" text
  unit?: string;                  // an input-group addon, e.g. "mg/kg"
  size?: 'md' | 'lg';
  variant?: 'outlined' | 'filled' | 'float';
  disabled?: boolean;
  multiline?: boolean;            // textarea
}
```

## States
| State | Behaviour |
| --- | --- |
| Hover | Border `--color-text-muted` |
| Focus | Border `--color-focus` and a 3px `--color-focus-glow` (the outline is replaced) |
| Error | `aria-invalid="true"`: border `--color-danger-text`; focus glow in danger at 18%; the error line below |
| Success, warning | Border in `--color-success-text` / `--color-warning-text`; hint in the same colour |
| Disabled | `--color-surface-muted`, `--color-border`, `--color-text-disabled` |
| Read-only | Not defined yet (open question 2) |

## Theme behaviour
Semantic tokens; follows light, dark and high contrast. The control's height is a literal 44px rather than a control
size token, so compact density doesn't shrink it (open question 1).

## Responsive behaviour
Full width of its column. Field rows (`.field-row`) put two fields side by side and stack them on phones.

## Accessibility
`<label for>` tied to the input; the hint and error are referenced by `aria-describedby`; required fields use
`aria-required="true"` as well as the mark; errors are written as fixes ("Enter a weight in kg"), and the first
error takes focus on submit. Touch target 44px.

## Platform differences
- **Web (prototypes):** `.field` > `.field__label` + `.input` + `.field__hint`.
- **Web (MUI):** `<TextField>`; the theme overrides `MuiOutlinedInput` (border, focus and radius).
- **React Native:** `TextInput` with a `Text` label, `accessibilityLabel` and `accessibilityHint`; the error is in an
  `accessibilityLiveRegion="polite"` text.

## Usage
Do: label every field; show units; validate on blur, not on each keystroke. Don't: use placeholder text as the label;
put two fields' worth of data in one.

## Testing
Each variant × state × theme × density; label, hint and error relationships in the accessibility tree; keyboard entry
and submit; error focus.

## Open questions for design review
1. Move the 44px height and 11px / 13px padding onto tokens (`--size-control-*`, `--space-*`), so compact density
   applies to fields as it does to buttons.
2. Add a read-only state (for values that can't be edited after approval, common in LIMS).
3. LIMS needs a "value with reference range" field (result entry). Specify it as a variant here, or as its own part?

## Related
Search field, select, input group, sheet forms, quick add; ANTZ-A11Y-01.
