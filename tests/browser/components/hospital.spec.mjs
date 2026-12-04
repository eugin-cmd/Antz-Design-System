// Hospital (DD-016): patient card, condition, visit type, necropsy, length of stay, list group.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/hospital-parts.html');

test('Critical is the only red condition', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const row = tab.locator('#ho-labels .chips').first();
  await expect(row.getByText('Critical')).toHaveCSS('background-color', rgb(token('--color-danger-bg')));
  for (const [w, k] of [['Recovering', 'caution'], ['Improving', 'info'], ['Stable', 'success']]) await expect(row.getByText(w)).toHaveCSS('background-color', rgb(token(`--color-${k}-bg`)));
});

test('visit types are quiet labels; only Emergency is in danger', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const v = tab.locator('#ho-labels .visit');
  for (const el of await v.all()) {
    const emergency = (await el.textContent()).includes('Emergency');
    await expect(el).toHaveCSS('color', rgb(token(emergency ? '--color-danger-text' : '--color-text-secondary')));
  }
});

test('a patient card opens to its reason; the actions are named', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const card = tab.locator('#ho-card .patient').nth(1);
  await expect(card.locator('.patient__more > div')).toBeHidden();
  await card.locator('.patient__more summary').click();
  await expect(card.locator('.patient__more > div')).toBeVisible();
  for (const n of ['Reject', 'Admit']) await expect(card.getByRole('button', { name: n })).toBeVisible();
});

test('a list group opens and closes, and shows its count', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const g = tab.locator('#ho-group .list-group').nth(1);
  await expect(g.locator('.list-group__count')).toHaveText('4 animals');
  await expect(g.locator('.list-group__body')).toBeHidden();
  await g.locator('> summary').click();
  await expect(g.locator('.list-group__body')).toBeVisible();
});

test('patient cards wrap on a phone and never scroll sideways', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('Hospital screens: the module tab bar, Revert on rejected patients, conditions under care', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-hospital-admissions.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.tabbar [aria-current="page"]')).toHaveText('Patients');
  await expect(f.getByRole('button', { name: 'Revert' })).toBeVisible();
  await tab.goto(page('pages/screen-hospital-care.html'));
  f = tab.locator('[data-device="mobile"] .device__frame');
  await expect(f.locator('.stay').first()).toContainText('3 days');
  expect(await f.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
