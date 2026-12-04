// Diet (DD-024): feeding bands, ration table, nutrition, scope ladder, temporary diet and date range.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/diet-parts.html');

test('feeding band: amount and unit are one field per item; every remove is named', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const b = tab.locator('#dt-band .feed-band').first();
  await expect(b.locator('.measure')).toHaveCount(3);
  await expect(b.getByRole('button', { name: 'Remove Carrot' })).toBeVisible();
  for (const n of ['Item', 'Mix', 'Recipe']) await expect(b.getByRole('button', { name: n, exact: true })).toBeVisible();
});

test('ration table: the item column stays put while the bands scroll; the band heading spans its columns', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 800 });
  await tab.goto(DOCS);
  const r = tab.locator('#dt-ration .ration');
  const th = r.locator('tbody th[scope="row"]').first();
  const x0 = (await th.boundingBox()).x;
  await r.evaluate((e) => { e.scrollLeft = 200; });
  expect(Math.abs((await th.boundingBox()).x - x0)).toBeLessThan(1);
  await expect(r.locator('th[colspan="3"]')).toHaveText('Daily amount by weight');
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('scope ladder: the chosen level is pressed; date range shades the days between', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#dt-scope button[aria-pressed="true"]')).toContainText('Pond 6');
  await expect(tab.locator('#dt-change .calendar__day.is-in-range').first()).toHaveCSS('background-color', rgb(token('--color-accent-soft')));
  await expect(tab.locator('#dt-change .calendar__day.is-in-range')).toHaveCount(13);
});

test('Diet screens: a temporary diet says when it ends; a change shows what changes and who approves', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-diet-record.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.alert')).toContainText('then this diet again');
  await tab.goto(page('pages/screen-diet-change.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.change-diff')).toContainText('Added');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('First approval');
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
