// The pill as a row of tabs (full width, or carrying a count) has a control's height and room on all four sides; the compact pill toggle is unchanged.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

test('full-width pill tabs are as tall as a control and padded on all four sides', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-home.html'));
  const seg = tab.locator('.segmented--pill.segmented--block:visible').first();
  const m = await seg.evaluate((el) => {
    const bt = el.querySelector('button'), count = bt.querySelector('.count'), c = getComputedStyle(el), bc = getComputedStyle(bt);
    return { tab: bt.offsetHeight, count: count.offsetHeight, pad: [c.paddingTop, c.paddingRight, c.paddingBottom, c.paddingLeft].map(parseFloat), side: parseFloat(bc.paddingLeft) };
  });
  expect(m.tab).toBeGreaterThanOrEqual(36);           // a control, not a 28px chip
  expect((m.tab - m.count) / 2).toBeGreaterThanOrEqual(8); // air above and below the count
  for (const p of m.pad) expect(p).toBeGreaterThanOrEqual(4);
  expect(m.side).toBeGreaterThanOrEqual(16);
});

test('the compact pill toggle keeps its size', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-home.html'));
  const h = await tab.locator('.theme-seg > button').first().evaluate((el) => el.offsetHeight);
  expect(h).toBe(28);
});
