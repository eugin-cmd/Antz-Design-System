---
component: Data table
status: draft (written from components.css and components.js on 3 December 2026; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Data table

## Purpose
Shows many records with the same fields, for scanning, comparing, sorting and acting on several at once: samples,
requests, animals, stock. The most important component for LIMS work. Don't use it on phones for more than three
columns (use record list cards or the animal card), or for a single record's details (use the record detail pattern).

## Anatomy
1. Wrapper `.table-wrap`: scrolls sideways when the table is wider than its space; a container (`table`) for queries.
2. Optional bulk bar `.table-bulk` above the wrapper: shown when rows are selected, with the count and actions.
3. Table `.table`: full width, `--text-md`.
4. Header cells: `--text-xs`, semibold, `--color-text-muted`, 1px `--color-border` below; optional sort button
   `.table__sort` with an icon that shows on hover, focus or when sorted.
5. Body cells: `--space-3` padding, `--color-border-subtle` between rows, hover `--color-surface-hover`.
6. Optional record cell (`.table__media` thumbnail with a sex tag, `.table__record` with the ID in bold tabular
   figures, the name and a muted line).
7. Optional pagination (`.pagination`) below.

## Variants and sizes
| Variant | Class | Use |
| --- | --- | --- |
| Default | `.table` | Simple lists of values |
| Records | `.table--records` | Animal and record lists: uppercase small headers, rounded row hover, media cells |
| Selectable | `.table--select` | A checkbox column; selected rows `--color-surface-selected`; drives the bulk bar |
| Compact | `.table--compact` | `--text-sm`, `--space-1-5` × `--space-2-5` cells: data-dense lab and inventory views |
| Striped | `.table--striped` | Even rows `--color-surface-sunken`, for wide numeric tables |
| Sticky header | `.table--sticky` | The header stays at the top while the wrapper scrolls (`.table-wrap--scroll`) |
| Pinned first column | `.table--pinned` | The first column stays while scrolling sideways; shows an edge shadow once scrolled |

## Properties (shared contract)
```ts
interface Column<Row> {
  key: keyof Row; header: string;
  type?: 'text' | 'id' | 'number' | 'date' | 'status' | 'record' | 'actions';  // aligns and formats the cell
  unit?: string;                  // shown in the header, e.g. "Weight (kg)"
  sortable?: boolean;
  width?: 'auto' | 'min' | 'fill';
}
interface DataTableProps<Row> {
  label: string;                  // caption or aria-label
  columns: Column<Row>[];
  rows: Row[];
  rowKey(row: Row): string;
  density?: 'comfortable' | 'compact';
  selectable?: boolean; onSelectionChange?(keys: string[]): void; bulkActions?: Action[];
  sort?: { key: keyof Row; direction: 'ascending' | 'descending' }; onSortChange?(sort): void;
  stickyHeader?: boolean; pinFirstColumn?: boolean; striped?: boolean;
  loading?: boolean; empty?: ReactNode; error?: ReactNode;
  pagination?: { page: number; pageSize: number; total: number; onPageChange(page: number): void };
  onRowPress?(row: Row): void;
}
```

## States
| State | Behaviour |
| --- | --- |
| Row hover | `--color-surface-hover` (records: rounded ends) |
| Sorted | `aria-sort` on the header; the icon stays visible; `components.js` reorders rows (numbers by value, text alphabetically, `data-value` when set) |
| Selected | Row `--color-surface-selected`; the header checkbox is checked or indeterminate; the bulk bar shows "N selected" |
| Scrolled (pinned) | `.is-scrolled` on the wrapper: the pinned column shows `--shadow-edge` |
| Loading, empty, error | Not defined in the component yet (open question 1) |

## Theme behaviour
Semantic tokens; follows light, dark and high contrast. Striped and selected fills are checked for text contrast by
the gate through their text pairs.

## Responsive behaviour
The wrapper scrolls sideways; pin the first column so rows stay identifiable. On phones, prefer record list cards
(see "Animal card on mobile"). The wrapper is a container, so cells can adapt to the table's own width.

## Accessibility
A real `<table>` with `<th scope="col">` and a caption or `aria-label`. Sort buttons are `<button>`s inside the header
with `aria-sort` on the `<th>`. Row checkboxes are labelled with the record ID ("Select A-1042"); the header checkbox
"Select all". Clickable rows also need a link or button in the row (a row is not focusable on its own). Numbers use
tabular figures.

## Platform differences
- **Web (prototypes):** the classes above; sorting and selection from `components.js`.
- **Web (MUI):** `<Table>` for simple tables; `@mui/x-data-grid` would add virtualisation for very long lists (a
  dependency decision under TD-004).
- **React Native:** no table: a `FlatList` of record rows with the same fields, and sorting and selection from a sheet.

## Usage
Do: put units in headers, not cells; right-align numbers; keep IDs in bold tabular figures; offer compact density for
lab and inventory views. Don't: put more than two actions in a row; colour whole rows by status (use a status badge).

## Testing
Each variant × themes × density; keyboard sorting and selection; `aria-sort` and the checkbox states; the bulk count;
the pinned edge after scrolling; 200-row performance; long IDs and names.

## Open questions for design review
1. Specify loading (skeleton rows), empty and error states for tables.
2. LIMS column types: reference ranges with out-of-range highlighting, units, barcodes, audit "last changed by".
3. Virtualisation and column choice (show and hide columns) for long, wide lab tables.
4. Should row status be a dedicated column type (status badge) everywhere?

## Related
Record lists, pagination, status badge, animal card (mobile); DD-006 (tables); the maturity assessment (LIMS gaps).
