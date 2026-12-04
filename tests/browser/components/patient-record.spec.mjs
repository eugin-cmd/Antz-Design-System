// Patient record (DD-017): severity scale, findings, vitals tile, medication course, precaution card.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/patient-record.html');

test('severity is one scale: Mild neutral, Moderate caution, Severe danger', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const row = tab.locator('#rec-severity .chips');
  for (const [w, k] of [['Mild', 'neutral'], ['Moderate', 'caution'], ['Severe', 'danger']]) await expect(row.getByText(w, { exact: true })).toHaveCSS('background-color', rgb(token(`--color-${k}-bg`)));
});

test('assessments carry a plain word, not a colour', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const w = tab.locator('#rec-severity .finding__word').first();
  await expect(w).toHaveText('Prognosis guarded');
  await expect(w).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(w).toHaveCSS('color', rgb(token('--color-text-secondary')));
});

test('vitals tiles open their history; the latest bar is solid', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const tile = tab.locator('#rec-vitals .vital').first();
  await expect(tile).toHaveAttribute('href', /.+/);
  await expect(tile.locator('.vital__value')).toContainText('215.2');
  const bars = tile.locator('.vital__bars i');
  const last = await bars.last().evaluate((e) => getComputedStyle(e).backgroundColor);
  const first = await bars.first().evaluate((e) => getComputedStyle(e).backgroundColor);
  expect(last).not.toEqual(first);
});

test('a medication course shows its dose times, the day and the dates; long lists fold', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#rec-course .course').first();
  await expect(c.locator('.dose-times li')).toHaveCount(3);
  await expect(c.locator('.meter')).toHaveAttribute('aria-label', 'Day 3 of 7');
  await expect(c.locator('.course__foot')).toContainText('18 Jun → 24 Jun');
  const f = tab.locator('#rec-course .record-section').nth(1).locator('.course').first();
  await expect(f.locator('.dose-times__more')).toHaveText('+1 more');
  await expect(f).toContainText('Controlled');
  await expect(f.locator('.course__note')).toContainText('Oral');
  const pad = await c.locator('.dose-times').evaluate((e) => getComputedStyle(e).paddingLeft);
  expect(pad).toBe('0px');
});

test('a precaution card says Avoid on the danger colour', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const a = tab.locator('#rec-precaution .precaution__avoid').first();
  await expect(a).toHaveText('Avoid');
  await expect(a).toHaveCSS('background-color', rgb(token('--color-danger-solid')));
});

test('the record never scrolls the page sideways on a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('Patient record screen: the list beside the record on tablets, the chosen patient marked', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-hospital-record.html'));
  const f = tab.locator('[data-device="tablet-l"] .device__frame');
  await expect(f.locator('.row.is-selected')).toContainText('123456');
  const [list, rec] = await f.locator('.split--list > .split__col').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().left));
  expect(rec).toBeGreaterThan(list);
  const m = tab.locator('[data-device="mobile"] .device__frame');
  expect(await m.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});

test('Discharge details screen: record header, follow-up prescriptions, files', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-hospital-discharge.html'));
  const f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.hero--record')).toContainText('Ear tag 123456');
  await expect(f.locator('.course')).toHaveCount(2);
  await expect(f.locator('.file-tile')).toHaveCount(3);
});
