// Responsive: component pages never scroll sideways at phone width (390px); wide content scrolls inside its own box.
import { test, expect } from '@playwright/test';
import { page, WIDTHS } from '../helpers.mjs';

const PAGES = ['buttons', 'badges', 'text-fields', 'chips-and-tabs', 'table', 'layout', 'record-lists', 'tag-chips'];
for (const p of PAGES) {
  test(`${p} has no horizontal page scroll on a phone`, async ({ page: tab }) => {
    await tab.setViewportSize({ width: WIDTHS.phone, height: 844 });
    await tab.goto(page(`pages/${p}.html`));
    const over = await tab.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(over).toBeLessThanOrEqual(0);
  });
}
