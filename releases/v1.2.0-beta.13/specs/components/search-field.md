---
component: Search field
status: draft (written from components.css on 3 December 2026; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Search field

## Purpose
Finds records or narrows a list as people type. Used on all 38 reference screens (headers, module bars, lists,
pickers). Don't use it for entering data (use a text field), or as the only way to filter by fixed values (use chips or
a filter panel beside it).

## Anatomy
1. Container: a `<label class="search">`, `--size-control-lg` high, `--radius-md`, fill `--color-surface-muted`.
2. Leading search icon, `--color-text-muted`.
3. Input: `type="search"`, `--text-lg`, `--color-text`; placeholder `--color-text-muted`.
4. Optional trailing parts: a keyboard hint (`.kbd`, for example "/" or "⌘K") or icon buttons (clear, scan).

## Variants and sizes
| Variant | Class | Look | Use |
| --- | --- | --- | --- |
| Filled | `.search` | `--color-surface-muted`, no border | Headers and module bars |
| Pill | `.search--pill` | `--color-surface`, full radius, hairline shadow; trailing round icon buttons (40px) | On canvases and inside cards; supports valid, invalid and disabled states |

The search row (`.search-row`: a search field with actions beside it) is a separate molecule, documented on the Text
fields page.

## Properties (shared contract)
```ts
interface SearchFieldProps {
  label: string;                  // accessible name; the placeholder is not a label
  placeholder?: string;           // e.g. "Search animals"
  value?: string;
  variant?: 'filled' | 'pill';    // default 'filled'
  shortcut?: string;              // keyboard hint shown at the end, e.g. "/"
  onChange(value: string): void;
  onSubmit?(value: string): void;
  onClear?(): void;               // shows a clear button when there is a value
  disabled?: boolean;
  status?: 'valid' | 'invalid';   // pill only
}
```

## States
| State | Behaviour |
| --- | --- |
| Focus | The container turns `--color-surface` with a 2px `--color-focus` ring and a 6px `--color-focus-glow` (`:focus-within`; the input's own outline is replaced) |
| Valid, invalid (pill) | `.is-valid` / `.is-invalid`: inset 1.5px `--color-success-text` / `--color-danger-text` |
| Disabled (pill) | `--color-text-disabled` on `--color-surface-muted`, no shadow |
| Loading, no results | Not defined in the component; the list shows its own loading and empty states |

## Theme behaviour
Semantic tokens only; follows light, dark and high contrast. Compact density uses the compact control height.

## Responsive behaviour
Grows to fill its row (`flex: 1`). In the page head it wraps below the title on phones (`.page-head > .search`:
280 to 520px). On phones the module side panel hides its search (`@container shell (max-width: 599.98px)`).

## Accessibility
`<input type="search">` inside the label, with `aria-label` (the visible placeholder is not enough). The keyboard hint
is `aria-hidden`; the shortcut itself is announced through `aria-keyshortcuts`. The clear button is an icon button
labelled "Clear search". Results should be announced politely (for example "12 animals" in an `aria-live` region).

## Platform differences
- **Web (prototypes):** `<label class="search">` with the icon and input.
- **Web (MUI):** `<TextField type="search">` with a start adornment; no MUI override exists yet.
- **React Native:** `TextInput` with `returnKeyType="search"` and `clearButtonMode` (iOS); the shortcut hint is web only.

## Usage
Do: say what is searched ("Search animals, IDs or enclosures"); keep filters beside it, not inside it. Don't: hide the
search icon; use the pill on a muted surface (it disappears).

## Testing
Both variants × themes × densities; focus ring visible; typing, clearing and submitting with the keyboard; the
accessible name is present; the result count is announced.

## Open questions for design review
1. Should the filled variant also support valid, invalid and disabled, as the pill does?
2. A shared "no results" pattern for search would remove per-screen variations.

## Related
Text field (`specs/components/text-field.md`), filter panel, picker; ANTZ-A11Y-01.
