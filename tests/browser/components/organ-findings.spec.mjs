// Organ findings (DD-032): organ systems, one finding per organ in words, templates, necropsy states.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const DOCS = page('pages/organ-findings.html');

test('each organ is No abnormality or Abnormal in words, with its finding labelled by the organ', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const lungs = tab.locator('#og-findings .organ').nth(1);
  await expect(lungs).toHaveClass(/is-abnormal/);
  await expect(lungs.getByRole('radio', { name: 'Abnormal', exact: true })).toHaveAttribute('aria-checked', 'true');
  await expect(tab.getByRole('textbox', { name: 'Lungs' })).toHaveValue(/froth in the trachea/);
  await expect(tab.locator('#og-findings .organ-findings__sum')).toHaveText('5 organs · 2 abnormal');
});

test('picking an outcome moves the check; systems toggle; the list is not indented', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const heart = tab.locator('#og-findings .organ').first();
  await heart.getByRole('radio', { name: 'Abnormal', exact: true }).click();
  await expect(heart.getByRole('radio', { name: 'Abnormal', exact: true })).toHaveAttribute('aria-checked', 'true');
  await expect(heart.getByRole('radio', { name: 'No abnormality' })).toHaveAttribute('aria-checked', 'false');
  await expect(tab.getByRole('button', { name: 'Cardiovascular' })).toHaveAttribute('aria-pressed', 'true');
  expect(await tab.locator('#og-findings .organ-findings__list').evaluate((e) => getComputedStyle(e).paddingLeft)).toBe('0px');
});

test('necropsy states are the five workflow words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#og-states .status')).toHaveText(['Incoming', 'Pending', 'Draft', 'Completed', 'Final report']);
});

test('Necropsy report screen: cases beside the report from tablet up; nothing widens a phone', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-necropsy-report.html'));
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
  await expect(tab.locator('[data-device="mobile"] .device__frame [role="tablist"][aria-label="Case status"]')).toBeHidden();
  await expect(tab.locator('[data-device="tablet-p"] .device__frame [role="tablist"][aria-label="Case status"]')).toBeVisible();
  await expect(tab.locator('[data-device="tablet-p"] .device__frame .actionbar .btn--primary')).toHaveText('Submit report');
});
