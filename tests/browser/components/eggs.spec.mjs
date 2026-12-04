// Eggs (DD-021): egg card, condition and stage, count grid, parentage shares, custody checklist, line chart.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/egg-parts.html');

test('condition and stage are words on their tones; discarded is not struck through', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const row = tab.locator('#eg-states .chips');
  await expect(row.first().getByText('Cracked')).toHaveCSS('background-color', rgb(token('--color-caution-bg')));
  const d = row.nth(2).getByText('Discarded', { exact: true });
  await expect(d).toHaveCSS('background-color', rgb(token('--color-state-cancelled-bg')));
  expect(await d.evaluate((e) => getComputedStyle(e).textDecorationLine)).toBe('none');
});

test('the egg disc is never filled by condition; warmth is a word', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#eg-card .egg-card').nth(2);
  await expect(c.locator('.egg-card__disc')).toHaveCSS('background-color', rgb(token('--color-surface-sunken')));
  await expect(c.locator('.egg-card__warmth')).toHaveText('Cold');
});

test('count grid: typing updates the total and the button', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const g = tab.locator('#eg-grid');
  await g.getByLabel('Intact, cold').fill('4');
  await expect(g.locator('[data-count-total]')).toHaveText('12');
  await expect(tab.locator('[data-count-label="eg-grid"]')).toHaveText('Add 12 eggs');
});

test('parentage shares: Save only at 100%, the shortfall said in words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const s = tab.locator('#eg-share');
  await expect(s.getByRole('button', { name: 'Save' })).toBeEnabled();
  await s.getByLabel(/BI23000131/).fill('10');
  await expect(s.locator('.share-split__total output')).toHaveText('Total 90%, 10% left');
  await expect(s.getByRole('button', { name: 'Save' })).toBeDisabled();
});

test('custody checklist: the count in words, a mismatch as Discrepancy, one primary button', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#eg-check .checklist');
  await expect(c.locator('.checklist__head')).toContainText('Checked 10 of 12');
  await expect(c.locator('.status--discrepancy')).toHaveCSS('background-color', rgb(token('--color-state-discrepancy-bg')));
  await expect(c.locator('.btn--primary')).toHaveCount(1);
});

test('the line chart has a text label and a legend in words; nothing widens a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  await expect(tab.locator('#eg-chart svg')).toHaveAttribute('aria-label', /actual against ideal/);
  await expect(tab.locator('#eg-chart .linechart__legend')).toContainText('Ideal weight');
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('v2: a clutch card counts conditions in words and opens to compact egg rows', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#eg-clutch .clutch-card').nth(1);
  await expect(c.locator('.clutch-card__counts')).toContainText('Intact 2');
  await expect(c.locator('.clutch-card__body')).toBeHidden();
  await c.locator('> summary').click();
  await expect(c.locator('.egg-card--compact')).toHaveCount(2);
});

test('v2: egg state words sit on workflow tokens; new discard reasons are neutral', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const rows = tab.locator('#eg-states .chips');
  await expect(rows.nth(1).getByText('Fresh', { exact: true })).toHaveCSS('background-color', rgb(token('--color-state-draft-bg')));
  await expect(rows.first().getByText('Dead in shell')).toHaveCSS('background-color', rgb(token('--color-neutral-bg')));
});

test('Egg screens: nest by clutch with the selection bar; Add eggs names its total; transfer shows its stages', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-egg-nest.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.getByRole('tab', { name: 'In nest', selected: true })).toBeVisible();
  await expect(f.locator('.selection-bar')).toContainText('2 selected');
  await tab.goto(page('pages/screen-egg-collect.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.actionbar .btn--primary')).toHaveText('Add 8 eggs');
  await tab.goto(page('pages/screen-egg-transfer.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('Security checkout');
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
