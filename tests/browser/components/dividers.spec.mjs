// Dividers inside a control stop short of its edge: they never touch or cross the border or the focus ring.
import { test, expect } from '@playwright/test';
import { page, setMode } from '../helpers.mjs';

const line = (loc) => loc.evaluate((el) => { const cs = getComputedStyle(el, '::before'), box = el.getBoundingClientRect();
  return { top: parseFloat(cs.top), bottom: parseFloat(cs.bottom), width: parseFloat(cs.width), bg: cs.backgroundColor, shadow: getComputedStyle(el).boxShadow, h: box.height }; });

for (const mode of ['light', 'dark', 'high-contrast']) {
  test(`the measure field's divider is inset from the border and the focus ring · ${mode}`, async ({ page: tab }) => {
    await tab.goto(page('pages/diet-parts.html'));
    await setMode(tab, mode);
    const field = tab.locator('.measure:not(.measure--read)').first();
    const unit = field.locator('> .select-wrap');
    for (const focused of [false, true]) {
      if (focused) await field.locator('.input').focus();
      const d = await line(unit);
      expect(d.shadow).toBe('none');                 // no full-height line on the unit's edge
      expect(d.top).toBeGreaterThanOrEqual(6);       // clear of the 1px border and the 2px focus ring
      expect(d.bottom).toBeGreaterThanOrEqual(6);
      expect(d.width).toBeGreaterThan(0);
      expect(d.bg).not.toBe('rgba(0, 0, 0, 0)');
      expect(d.h - d.top - d.bottom).toBeGreaterThan(12); // still a visible divider
    }
  });
}

test("the split button's divider stops short of the button's edge", async ({ page: tab }) => {
  await tab.goto(page('pages/popovers-and-pickers.html'));
  const caret = tab.locator('.btn-split > .pop-anchor > .btn, .btn-split > .btn + .btn').first();
  const d = await line(caret);
  expect(d.shadow).not.toContain('inset');
  expect(d.top).toBeGreaterThanOrEqual(6);
  expect(d.bottom).toBeGreaterThanOrEqual(6);
  expect(d.bg).not.toBe('rgba(0, 0, 0, 0)');
});
