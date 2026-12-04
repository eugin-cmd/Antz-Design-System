---
component: Status badge
status: draft (written from components.css on 3 December 2026; awaiting design review)
owners: { design: Design System Maintainers, web: Web platform lead, native: Native platform lead }
version: 1.2.0-beta.11
---

# Status badge

## Purpose
Shows the state of a record or item: "In hospital", "Overdue", "Approved", "Live". Used on 11 reference screens. Don't
use it for categories or filters (use a chip), for user-applied tags (use the tag chip, DD-009), or for counts (use the
count badge).

## Anatomy
1. Pill: 24px high, `--radius-full`, fill `--st-bg`.
2. Dot: 7px circle in `--st-dot` (defaults to the text colour). Hidden in the plain variant.
3. Label: `--text-xs`, semibold, `--st-fg`, never wraps.

## Variants and sizes
| Kind | Class | Fill / text | Meaning |
| --- | --- | --- | --- |
| Neutral | `.status` | `--color-neutral-bg` / `--color-neutral-text` | No judgement: draft, archived |
| Success | `.status--success` | `--color-success-bg` / `--color-success-text` | Done, approved, healthy |
| Caution | `.status--caution` | `--color-caution-bg` / `--color-caution-text` | Pending, attention (amber) |
| Warning | `.status--warning` | `--color-warning-bg` / `--color-warning-text` | Overdue, at risk (coral) |
| Danger | `.status--danger` | `--color-danger-bg` / `--color-danger-text` | Failed, critical, deceased (red) |
| Info | `.status--info` | `--color-info-bg` / `--color-info-text` | In progress, informational (sky) |
| Secondary, tertiary | `.status--secondary`, `.status--tertiary` | teal / navy soft | Identity, not judgement |
| Live | `.status--live` | any kind; the dot blinks (`--duration-pulse`) | Something happening now |
| Plain | `.status--plain` | no dot | Dense tables |
| Large | `.status--lg` | 28px, `--text-sm` | Record headers |
| Workflow states | `.status--draft`, `--submitted`, `--in-progress`, `--on-hold`, `--awaiting-review`, `--approved`, `--completed`, `--overdue`, `--rejected`, `--cancelled`, `--received`, `--not-received`; `.status--solid` for sample states (RFC-007) | `--color-state-<state>-bg` / `-text` (aliases of the status kinds, RFC-006) | Every module's workflow; cancelled is struck through |
| Icon | `.status--icon` with an icon first | The state's icon replaces the dot | Lists and tables; icons: pencil, send, clock, pause, eye, check, lock, alert, x, minus, package (received), truck (not received) |
| Overline | `.status--overline` | `--text-2xs`, bold, uppercase, no dot (from `.tag`, RFC-005) | Highlights such as "New", "Template" |
| Highlight | `.status--highlight` | `--color-accent-bright` / `--color-text-on-bright` | New content only; identity, never a status |
| Glass | `.status--glass` | `--color-media-glass`, glass line, blur; no dot | Labels on photos (from `.tag--glass`) |

## Properties (shared contract)
```ts
interface StatusBadgeProps {
  kind?: 'neutral' | 'success' | 'caution' | 'warning' | 'danger' | 'info' | 'secondary' | 'tertiary' | 'highlight';
  state?: WorkflowState;          // RFC-006: picks the colours, icon and word; overrides kind
  icon?: boolean;                 // show the state's icon instead of the dot
  variant?: 'pill' | 'overline' | 'glass';
  children: string;               // the state in words; colour is never the only signal
  dot?: boolean;                  // default true
  live?: boolean;
  size?: 'md' | 'lg';
}
```

## States
Static: no hover, focus or pressed state. If a badge opens something, wrap it in a button or a link; the badge itself
stays non-interactive.

## Theme behaviour
All kinds are semantic pairs checked by the contrast gate in light, dark and both high-contrast modes.

## Responsive behaviour
Never wraps; in narrow cells, prefer the plain variant or a shorter label.

## Accessibility
The label carries the meaning; the dot is decorative. Live badges must not be the only alert for urgent events.
The live dot stands still under reduced motion (fixed 3 December 2026; a browser test checks it).

## Platform differences
- **Web (prototypes):** `<span class="status status--success">Approved</span>`.
- **Web (MUI):** `<Chip size="small">` with a custom variant; no override exists yet.
- **React Native:** a `View` and `Text` using `antzTheme.colors[scheme].<kind>Bg` and `<kind>Text`.

## Usage
Do: use the same word and kind for the same state everywhere (a LIMS workflow state list is proposed separately);
one badge per item. Don't: use danger for emphasis; use secondary or tertiary to mean good or bad.

## Testing
Each kind × themes; contrast of every pair (the gate); the live dot is still under reduced motion.

## Open questions for design review
1. The label family overlaps: `.status`, `.tag`, `.chip`, `.prio-tag`, `.priority`, `.glass-chip`, `.ac-pill` (RFC
   pending). Confirm that the status badge owns system states.
2. ~~A fixed mapping of LIMS workflow states to kinds~~: RFC-006, accepted and built 3 December 2026; amended by RFC-007 on 4 December 2026 (in progress amber, awaiting review blue, on hold neutral, sample states received and not received, solid badge).
3. ~~Stop the live dot blinking under reduced motion~~: fixed 3 December 2026.

## Related
Tag chip (DD-009), priority, count; FD-002 (status colours); ANTZ-COL-02.
