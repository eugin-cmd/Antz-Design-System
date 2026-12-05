// Radiology (DD-029): measurement entry with views and ranges, structured report, request states.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const DOCS = page('pages/radiology-parts.html');

test('measurements name the view, the range source and say Not on file; flags are words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const g = tab.locator('#rd-entry .result-grid');
  await expect(g).toContainText('taken on coronal');
  await expect(g).toContainText('12–16 (Mammals)');
  await expect(g.locator('.is-missing')).toHaveText('Not on file');
  await expect(g.locator('.result-flag--high')).toHaveText('High');
});

test('the report numbers its impression; findings are labelled fields when editing', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const ed = tab.locator('#rd-report .card').first();
  await expect(ed.getByLabel('Spleen')).toHaveValue(/Mildly enlarged/);
  await expect(tab.locator('#rd-report .card').nth(1).locator('.report__list').first().locator('li')).toHaveCount(2);
  await expect(tab.locator('#rd-report .report__disclaimer').first()).toContainText('Added automatically');
});

test('CT report screen: the next step is preview and authorise; nothing widens a phone', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-radiology-report.html'));
  const f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('Preview and authorise');
  await expect(f.locator('.actionbar .btn--primary')).toHaveText('Authorise');
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
