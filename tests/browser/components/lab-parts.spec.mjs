// Lab parts (LIMS mobile review, 4 Dec 2026): results, samples, barcodes, scanning, selection, lab cards, repeatable groups, swipe.
import { test, expect } from '@playwright/test';
import { page, setMode, token, rgb, MODES } from '../helpers.mjs';

const DOCS = page('pages/lab-parts.html');

for (const mode of Object.keys(MODES)) {
  test(`out-of-range results use danger text and say High in ${mode}`, async ({ page: tab }) => {
    await tab.goto(DOCS); await setMode(tab, mode);
    const high = tab.locator('#lp-results .result--high').first();
    await expect(high.locator('.result__value b')).toHaveCSS('color', rgb(token('--color-danger-text', mode)));
    await expect(high.locator('.result__flag')).toHaveText('High');
    await expect(tab.locator('#lp-results .result--normal .result__flag').first()).toHaveText('Normal');
  });
}

test('the quantity control counts up and down and stops at 0', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const q = tab.locator('#lp-samples [data-qty]').first(), out = q.locator('output');
  await expect(out).toHaveText('2');
  await q.locator('[data-step="1"]').click(); await expect(out).toHaveText('3');
  for (let i = 0; i < 5; i++) await q.locator('[data-step="-1"]').click();
  await expect(out).toHaveText('0');
});

test('barcodes never wrap and use tabular figures', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const b = tab.locator('#lp-samples .barcode').first();
  await expect(b).toHaveCSS('white-space', 'nowrap');
  await expect(b).toHaveCSS('font-variant-numeric', 'tabular-nums');
});

test('every scan slot offers typed entry, and the current slot is marked', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const slots = tab.locator('#lp-scan .scan-slot');
  await expect(slots).toHaveCount(2);
  for (const s of await slots.all()) await expect(s.getByRole('button')).toHaveAccessibleName(/code for container/);
  await expect(slots.nth(0)).toHaveClass(/is-done/);
  await expect(slots.nth(1)).toHaveClass(/is-current/);
});

test('the selection bar counts picks and turns its action off at 0', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const bar = tab.locator('#lp-select .selection-bar'), go = bar.locator('[data-select-go]');
  await expect(bar.locator('[data-select-count]')).toHaveText('2 selected');
  await tab.locator('#lp-tests input').nth(1).check();
  await expect(bar.locator('[data-select-count]')).toHaveText('3 selected');
  for (const box of await tab.locator('#lp-tests input').all()) await box.uncheck();
  await expect(bar.locator('[data-select-count]')).toHaveText('0 selected');
  await expect(go).toBeDisabled();
});

test('move buttons reorder the picked tests and keep focus', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const names = () => tab.locator('#lp-order .reorder-row > span:nth-child(2)').allTextContents();
  expect(await names()).toEqual(['Brix (total soluble solids)', 'pH', 'Pesticide residue']);
  const down = tab.getByRole('button', { name: 'Move Brix down' });
  await down.click();
  expect(await names()).toEqual(['pH', 'Brix (total soluble solids)', 'Pesticide residue']);
  await expect(down).toBeFocused();
});

test('lab card priority uses the tag scale and is read out', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const prio = tab.locator('#lp-cards .lab-card--high .lab-card__prio');
  await expect(prio).toHaveCSS('color', rgb(token('--color-caution-text')));
  await expect(prio.locator('.sr-only')).toHaveText('High priority');
});

test('dragging a swipe row opens and closes its actions', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(DOCS);
  const sw = tab.locator('#lp-swipe .swipe');
  await sw.evaluate((s) => { s.classList.remove('is-open'); s.style.setProperty('--swipe-x', '0px'); });
  await sw.scrollIntoViewIfNeeded(); await tab.waitForTimeout(400); // let it slide back first
  const row = sw.locator('.swipe__row'); const box = await row.boundingBox();
  await tab.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await tab.mouse.down();
  await tab.mouse.move(box.x + 8, box.y + box.height / 2, { steps: 8 }); await tab.mouse.up();
  await expect(sw).toHaveClass(/is-open/);
  await tab.mouse.click(5, 5);
  await expect(sw).not.toHaveClass(/is-open/);
});

test('nothing on the Lab parts page scrolls sideways on a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(DOCS);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('Lab request screen: the module tab bar on phones, results with words, sample states solid', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-lab-request.html'));
  const phone = tab.locator('[data-device="mobile"] .device__frame');
  await expect(phone.locator('.tabbar')).toBeVisible();
  await expect(phone.locator('.result--high .result__flag')).toHaveText('High');
  await expect(phone.locator('.result--low .result__flag')).toHaveText('Low');
  await expect(phone.locator('.status--solid.status--not-received')).toBeVisible();
  expect(await phone.evaluate((f) => f.scrollWidth <= f.clientWidth + 1)).toBe(true);
});
