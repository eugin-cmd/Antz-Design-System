// Visual baselines: component demos in light, dark and high contrast at the four design widths.
// Update deliberately with: npx playwright test components/visual --update-snapshots (then review the images).
import { test, expect } from '@playwright/test';
import { page, setMode, WIDTHS, MODES } from '../helpers.mjs';

const DEMOS = [
  { name: 'buttons', file: 'pages/buttons.html' },
  { name: 'badges', file: 'pages/badges.html' },
  { name: 'text-fields', file: 'pages/text-fields.html' },
];

for (const demo of DEMOS) for (const [w, width] of Object.entries(WIDTHS)) for (const mode of Object.keys(MODES)) {
  test(`${demo.name} · ${w} · ${mode}`, async ({ page: tab }) => {
    await tab.setViewportSize({ width, height: 900 });
    await tab.goto(page(demo.file));
    await setMode(tab, mode);
    await tab.evaluate(() => document.fonts.ready);
    const el = tab.locator('.demo').first();
    await el.scrollIntoViewIfNeeded();
    await expect(el).toHaveScreenshot(`${demo.name}-${w}-${mode}.png`, { animations: 'disabled', caret: 'hide' });
  });
}
