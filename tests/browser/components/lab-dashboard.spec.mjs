// Lab dashboard (DD-026): age buckets, chart series, progress chips, waiting time, result grid, reports.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/lab-dashboard-parts.html');

test('the oldest age bucket is overdue in words and colour; every bucket opens a list', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const old = tab.locator('#lb-age .is-old');
  await expect(old).toContainText('Over 8 days');
  await expect(old).toHaveCSS('color', rgb(token('--color-state-overdue-text')));
  await expect(tab.locator('#lb-age a')).toHaveCount(4);
});

test('chart series are named in legends; the line chart has its numbers in a table', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#lb-charts .linechart__legend')).toContainText('Non-animal');
  await expect(tab.locator('#lb-charts .chart-legend')).toContainText('Toxicology');
  await tab.locator('#lb-charts details summary').click();
  await expect(tab.locator('#lb-charts details table')).toContainText('Sun');
});

test('flags are words; Pending is never red; waiting turns overdue in words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#lb-results .result-flag--high')).toHaveText('High');
  await expect(tab.locator('#lb-progress .wait').first()).toHaveCSS('color', rgb(token('--color-text-secondary')));
  await expect(tab.locator('#lb-progress .wait--late')).toHaveText('Pending for 29 days');
});

test('Lab screens: the role scope is a fixed chip; results show the next authorisation level', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-lab-dashboard.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.chips').first()).toContainText('your scope');
  await tab.goto(page('pages/screen-lab-results.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('L2');
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
