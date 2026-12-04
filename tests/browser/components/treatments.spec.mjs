// Treatments (DD-015): treatment card states, dose calculator, measure and rate, dose rate, date from now, stock.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/treatment-parts.html');

test('each treatment state takes its workflow state colour for its mark', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const map = { due: 'in-progress', given: 'completed', skipped: 'on-hold', stopped: 'cancelled' };
  for (const [s, st] of Object.entries(map)) {
    await expect(tab.locator(`#tr-card .treatment--${s} .treatment__mark`)).toHaveCSS('background-color', rgb(token(`--color-state-${st}-text`)));
  }
});

test('typing a weight recalculates every dose; clearing it says the weight is missing', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#tr-dose .dose-calc').first(), w = c.locator('[data-weight]');
  await w.fill('30');
  await expect(c.locator('output [data-value]')).toHaveText(['300 ml', '600 ml']);
  await w.fill('');
  await expect(c).toHaveClass(/is-missing/);
  await expect(c.locator('.dose-calc__missing')).toBeVisible();
  await expect(c.locator('output [data-value]')).toHaveText(['—', '—']);
});

test('date from now works out the date for days, weeks and months', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const f = tab.locator('#tr-fromnow .from-now');
  await expect(f.locator('output')).toHaveText('18 Dec 2026');
  await f.getByRole('button', { name: 'Months' }).click();
  await expect(f.locator('output')).toHaveText('04 Feb 2027');
  await f.getByRole('button', { name: 'Days' }).click();
  await f.locator('input').fill('10');
  await expect(f.locator('output')).toHaveText('14 Dec 2026');
});

test('a measure field shows one focus ring around the amount and the unit', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const m = tab.locator('#tr-rate .measure').first();
  await m.locator('input').focus();
  expect(await m.evaluate((e) => getComputedStyle(e).boxShadow)).toContain(rgb(token('--color-focus')).replace('rgb', ''));
});

test('stock at zero is in danger text; a changed dose rate shows the old one struck through', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#tr-stock .stock__item--out b')).toHaveCSS('color', rgb(token('--color-danger-text')));
  await expect(tab.locator('#tr-rate .dose-rate del')).toHaveText('10 ml / kg');
});

test('nothing on the Treatments page scrolls sideways on a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('Treatment due screen: the module tab bar, Skip and Give treatment at the foot, no sideways scroll', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-treatment-due.html'));
  const f = tab.locator('[data-device="mobile"] .device__frame');
  await expect(f.locator('.tabbar [aria-current="page"]')).toHaveText('Due');
  await expect(f.locator('.selection-bar').getByRole('button', { name: 'Give treatment' })).toBeVisible();
  await expect(f.locator('.selection-bar').getByRole('button', { name: 'Skip' })).toBeVisible();
  expect(await f.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});

test('Treatment record screen: given treatments keep Undo; the stopped one is not red', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-treatment-record.html'));
  const f = tab.locator('[data-device="mobile"] .device__frame');
  await expect(f.locator('.treatment--given').first().getByRole('button', { name: 'Undo' })).toBeVisible();
  await expect(f.locator('.treatment--stopped .treatment__mark')).toHaveCSS('background-color', rgb(token('--color-state-cancelled-text')));
});

test('follow-ups: Upcoming uses the Submitted colour; Cancel follow-up and Reschedule are named', async ({ page: tab }) => {
  await tab.goto(page('pages/treatment-parts.html'));
  const c = tab.locator('#tr-card .treatment--upcoming');
  await expect(c.locator('.treatment__mark')).toHaveCSS('background-color', rgb(token('--color-state-submitted-text')));
  for (const n of ['Cancel follow-up', 'Reschedule']) await expect(c.getByRole('button', { name: n })).toBeVisible();
});

test('Follow-up screen: counts as tabs, the module tab bar, the selection bar', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-follow-up.html'));
  const f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.tabbar [aria-current="page"]')).toHaveText('Medical cases');
  await expect(f.getByRole('tab', { name: /Overdue/ })).toContainText('543');
  await expect(f.locator('.selection-bar').getByRole('button', { name: 'Reschedule' })).toBeVisible();
  const m = tab.locator('[data-device="mobile"] .device__frame');
  expect(await m.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
