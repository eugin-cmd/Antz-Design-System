# Browser tests

Playwright tests that check the system's components in real Chrome (TD-004). Development only: never released.

```sh
cd tests/browser
npm ci                       # once: installs the pinned Playwright (no browser download; it uses your Google Chrome)
npx playwright test          # all tests
npx playwright test components/visual --update-snapshots   # after a deliberate visual change; review the images
```

| File | Checks |
| --- | --- |
| `components/button.spec.mjs` | Primary colours follow the tokens in light, dark and high contrast; keyboard focus glow; disabled is inert |
| `components/dialog.spec.mjs` | The modal keeps Tab inside, closes on Escape and returns focus to its trigger |
| `components/table.spec.mjs` | Sorting sets `aria-sort` and reorders; selection drives the header checkbox and the bulk bar |
| `components/segmented.spec.mjs` | Tabs select; arrow keys (known gap, expected to fail) |
| `components/status.spec.mjs` | The live dot is still under reduced motion; every workflow state uses its state tokens in light, dark and high contrast; the icon version |
| `components/responsive.spec.mjs` | Component pages never scroll sideways at 390px |
| `react/components.spec.mjs` | The React components: behaviour (clicks, loading, clearing, arrow keys), accessible names and error links, workflow-state tokens in three modes, and parity: React draws exactly what the CSS component draws |
| `components/visual.spec.mjs` | Screenshots of button, badge and text field demos: 4 widths × light, dark, high contrast (36 baselines in `__screenshots__/`) |

Tests marked **KNOWN** use `test.fail()`: they document a real problem and pass while it exists. When the problem is
fixed, Playwright reports them as unexpectedly passing: remove the `test.fail()` line then.

Baselines are made on macOS. Fonts render differently elsewhere, so a Linux CI needs its own baselines.
