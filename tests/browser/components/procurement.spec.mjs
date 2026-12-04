// Procurement (DD-025): money, bill lines, what we pay, match, paper check, ageing, vendors, quotes.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/procurement-parts.html');

test('money is tabular with Indian grouping; a minus comes before ₹', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const m = tab.locator('#pr-money .money b');
  await expect(m.first()).toHaveText('₹1,27,822');
  await expect(m.nth(1)).toHaveText('−₹53,943');
  expect(await m.first().evaluate((e) => getComputedStyle(e).fontVariantNumeric)).toContain('tabular-nums');
});

test('a mismatch is an icon, words and the difference on the discrepancy colour', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const off = tab.locator('#pr-match .chips .match--off');
  await expect(off).toContainText('Doesn’t match');
  await expect(off).toContainText('+₹606');
  await expect(off).toHaveCSS('color', rgb(token('--color-state-discrepancy-text')));
});

test('ageing says how late in words; quotes are picked one per item with the keyboard', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#pr-ageing .ageing--late small')).toHaveText('41 days overdue');
  const q = tab.locator('#pr-vendor .quote-grid input[name="qg-1"]');
  await q.nth(1).focus();
  await tab.keyboard.press('ArrowRight');
  await expect(q.nth(2)).toBeChecked();
});

test('Procurement screens: the bill route, Hold and Pay; quotes say how many orders; nothing widens a phone', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-bill.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('Paid');
  await expect(f.locator('.actionbar .btn--primary')).toHaveText('Pay ₹1,27,822');
  await tab.goto(page('pages/screen-quote-compare.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.selection-bar')).toContainText('2 purchase orders');
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
