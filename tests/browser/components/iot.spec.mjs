// IoT devices (DD-028): connection and mapping apart, offline in words, sentences that agree, split bars.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/iot-parts.html');

test('an offline device without a place shows both: Offline with how long, and Not mapped', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const d = tab.locator('#io-device .iot-device--offline');
  await expect(d.locator('.status--overdue')).toHaveText('Offline · 3 days');
  await expect(d.locator('.status--unverified')).toHaveText('Not mapped');
  await expect(d.locator('[aria-label="Battery 14%"]')).toContainText('14%');
});

test('an offline sensor greys its last value and hides the chart; it says the gap in words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const m = tab.locator('#io-sensor .monitor--offline');
  await expect(m.locator('.monitor__chart')).toBeHidden();
  await expect(m.locator('.monitor__value')).toHaveCSS('color', rgb(token('--color-text-muted')));
  await expect(m).toContainText('No readings in 3 days');
});

test('below range is danger in words and its sentence agrees; needs a device offers Assign', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const low = tab.locator('#io-assess .result--low');
  await expect(low.locator('.result__flag')).toHaveText('Below range');
  await expect(low.locator('.result__sentence')).toContainText('Below range');
  await expect(tab.locator('#io-assess').getByRole('button', { name: 'Assign a device' })).toBeVisible();
});

test('IoT screens: the device list filters and scans; the device shows readings and assessments', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-iot-devices.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.getByRole('button', { name: 'Scan a device label' })).toBeVisible();
  await expect(f.locator('.split-bar').first()).toContainText('online');
  await tab.goto(page('pages/screen-iot-device.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.result--assessment')).toHaveCount(4);
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
