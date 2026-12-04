// Shared workflow parts (DD-022): stage tracker, change diff, request lines, location picker, rating, slider.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/workflow-parts.html');

test('stage tracker: done is solid with a check, current is marked for assistive tech, returned says so in red words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const r = tab.locator('#sh-route .route-steps[aria-label="Bill route"]');
  await expect(r.locator('li.is-done .route-steps__mark').first()).toHaveCSS('background-color', rgb(token('--color-state-completed-solid')));
  await expect(r.locator('li[aria-current="step"]')).toContainText('Finance check');
  const ret = tab.locator('#sh-route li.is-returned');
  await expect(ret).toContainText('Sent back');
  await expect(ret.locator('b')).toHaveCSS('color', rgb(token('--color-state-rejected-text')));
});

test('stage tracker goes vertical in a phone frame', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-egg-transfer.html'));
  const m = tab.locator('[data-device="mobile"] .device__frame .route-steps').first();
  expect(await m.evaluate((e) => getComputedStyle(e).flexDirection)).toBe('column');
});

test('change diff: was is struck, now is bold; added and stopped are words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const d = tab.locator('#sh-diff .change-diff');
  expect(await d.locator('del').first().evaluate((e) => getComputedStyle(e).textDecorationLine)).toBe('line-through');
  await expect(d.locator('.change-diff__kind').first()).toHaveText('Added');
  await expect(d.locator('.change-diff__kind').last()).toHaveText('Stopped');
});

test('request lines say how many requests they make and name every action', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const o = tab.locator('#sh-order .order-lines');
  await expect(o.locator('.order-lines__note')).toHaveText('This will create 3 requests.');
  for (const n of ['Edit CT scan', 'Duplicate CT scan', 'Remove CT scan']) await expect(o.getByRole('button', { name: n })).toBeVisible();
});

test('rating: arrow keys change the stars; the read-only form says the number or Not rated', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await tab.locator('#rt-session-4').focus();
  await tab.keyboard.press('ArrowRight');
  expect(await tab.locator('#sh-rating input:checked').getAttribute('value')).not.toBe('4');
  await expect(tab.locator('#sh-rating .rating-show').first()).toHaveAttribute('aria-label', 'Session, 4 of 5');
  await expect(tab.locator('#sh-rating .rating-show').last()).toContainText('Not rated');
});

test('slider: moving a thumb updates the value and the thumbs never cross', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const s = tab.locator('#sl-temp');
  await s.getByLabel('Safe range, highest').fill('20');
  await expect(s.locator('[data-slider-value]')).toHaveText('24 – 24 °C');
});
