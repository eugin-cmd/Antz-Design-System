# @antz/react

React components for the Antz Design System (TD-004). They render the system's own CSS classes, so a React screen
looks exactly like the CSS components on the docs site and like Style 7 (DD-010). The components add the typed API
from the specs, correct markup and accessibility, and behaviour (keyboard, states).

```tsx
import '@antz/design-system/tokens.css';
import '@antz/design-system/components.css';
import { Button, StatusBadge, TextField } from '@antz/react';

<Button variant="primary" icon="check">Approve</Button>
<StatusBadge state="awaiting-review" icon />
<TextField label="Weight" unit="kg" required error={err} onChange={setWeight} />
```

Colour modes follow `data-theme` (`light` | `dark`) and `data-contrast` (`standard` | `high`) on `<html>`.
They work inside MUI apps; the generated MUI theme (`@antz/design-system/mui`) still styles MUI's own components.

| Component | Spec |
| --- | --- |
| `Button` | `specs/components/button.md` (core variants) |
| `IconButton` | `specs/components/icon-button.md` (draft) |
| `TextField` | `specs/components/text-field.md` (draft) |
| `SearchField` | `specs/components/search-field.md` (draft) |
| `SegmentedControl` | `specs/components/segmented-control.md` (draft); tabs move with the arrow keys |
| `StatusBadge`, `WORKFLOW_STATES` | `specs/components/status-badge.md` (draft), RFC-006 workflow states |
| `Chip` | RFC-005 |
| `TagChip` | DD-009 |
| `Icon` | The system's UI icon set, drawn inline (no sprite) |

## Working on it

```sh
cd packages/react
npm ci
npm run build        # icons, then TypeScript to dist/ (ESM and types)
npm run playground   # bundles playground/main.tsx; open playground/index.html in Chrome
```

Tests: `cd tests/browser && npx playwright test react` (behaviour, accessibility, colour tokens in three modes, and
parity with the CSS components). Not yet published: how products install it is still to decide (a private npm
registry, or a git dependency with a build step).
