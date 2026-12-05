// Passes and exchanges (DD-031): scan result, access pass, coverage, field definition.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const DOCS = page('pages/pass-parts.html');

test('a scan says its outcome in a word with the ID and offers one action, or only Close', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const [ok, denied, ended] = [0, 1, 2].map((i) => tab.locator('#ps-scan .scan-result').nth(i));
  await expect(ok.getByRole('status')).toContainText('Valid pass');
  await expect(ok.getByRole('status')).toContainText('VP-26-0412');
  await expect(ok.locator('.btn--primary')).toHaveText('Allow entry');
  await expect(denied).toHaveClass(/scan-result--denied/);
  await expect(denied.locator('.btn')).toHaveText(['Close']);
  await expect(ended.getByRole('status')).toContainText('Pass expired');
});

test('the pass has a labelled QR and actions; the print variant has none', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const [live, print] = [0, 1].map((i) => tab.locator('#ps-pass .access-pass').nth(i));
  await expect(live.getByRole('img', { name: 'QR code for VP-26-0412' })).toBeVisible();
  await expect(live.getByRole('button', { name: 'Download' })).toBeVisible();
  await expect(print.locator('.access-pass__actions')).toHaveCount(0);
});

test('coverage cells are a mark and a word; an explained gap is its own state', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const t = tab.locator('#ps-coverage table');
  await expect(t.locator('.cov--explained')).toHaveText('Missing · explained');
  await expect(t.locator('.cov--missing').first()).toHaveText('Missing');
  const pinned = await t.locator('tbody th').first().evaluate((e) => getComputedStyle(e).position);
  expect(pinned).toBe('sticky');
});

test('field rows label every control and stack inside a narrow list', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 900 });
  await tab.goto(DOCS);
  const row = tab.locator('#ps-fields .field-def').first();
  await expect(row.getByLabel('Field 1 response type')).toHaveValue('Short text');
  await expect(row.getByLabel('Field 1 required')).toBeChecked();
  const [inp, sel] = await Promise.all([row.locator('.input').boundingBox(), row.locator('.select-wrap').boundingBox()]);
  expect(sel.y).toBeGreaterThan(inp.y + inp.height - 1);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
});

test('Gate scan and Animal exchanges screens: nothing widens a phone', async ({ page: tab }) => {
  for (const s of ['screen-gate-scan', 'screen-exchanges']) {
    await tab.goto(page(`pages/${s}.html`));
    for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
  }
  await expect(tab.locator('[data-device="tablet-p"] .device__frame .route-steps__count').first()).toHaveText('42');
});
