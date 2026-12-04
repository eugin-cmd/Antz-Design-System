// Audits (DD-014, RFC-008): audit states, count check, attestation, state breakdown, two-sided swipe.
import { test, expect } from '@playwright/test';
import { page, setMode, token, rgb, MODES } from '../helpers.mjs';

const DOCS = page('pages/audit-parts.html');

for (const mode of Object.keys(MODES)) {
  test(`audit states use their state tokens in ${mode}`, async ({ page: tab }) => {
    await tab.goto(DOCS); await setMode(tab, mode);
    for (const s of ['discrepancy', 'unverified']) {
      const b = tab.locator(`#au-states .status--${s}`);
      await expect(b).toHaveCSS('background-color', rgb(token(`--color-state-${s}-bg`, mode)));
      await expect(b).toHaveCSS('color', rgb(token(`--color-state-${s}-text`, mode)));
    }
  });
}

test('Discrepancy is coral (warning) and Unverified is grey, never red', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#au-states .status--discrepancy')).toHaveCSS('background-color', rgb(token('--color-warning-bg')));
  await expect(tab.locator('#au-states .status--unverified')).toHaveCSS('background-color', rgb(token('--color-neutral-bg')));
});

test('Match and Mismatch carry the same weight', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const [a, b] = await tab.locator('#au-count .count-check__choices .btn').all();
  expect(await a.getAttribute('class')).toBe(await b.getAttribute('class'));
  for (const p of ['background-color', 'color', 'height']) expect(await a.evaluate((e, q) => getComputedStyle(e)[q], p)).toBe(await b.evaluate((e, q) => getComputedStyle(e)[q], p));
});

test('the count column lines up, with or without a photo', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const rights = await tab.locator('#au-count .count-row__n').evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().right)));
  expect(new Set(rights).size).toBe(1);
});

test('the attestation shows the outcome in its state colour and asks for a note on a mismatch', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const [match, mismatch] = await tab.locator('#au-attest .attest__outcome').all();
  await expect(match).toHaveCSS('background-color', rgb(token('--color-state-approved-bg')));
  await expect(mismatch).toHaveCSS('background-color', rgb(token('--color-state-discrepancy-bg')));
  await expect(tab.locator('#au-attest .attest--mismatch .field__label')).toHaveText('Note (required)');
});

test('breakdown bars match their shares and colours', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const rows = tab.locator('#au-breakdown .breakdown__row');
  await expect(rows).toHaveCount(3);
  const v = rows.filter({ hasText: 'Verified' }).filter({ hasNotText: 'Unverified' });
  const [bar, fill] = [v.locator('.breakdown__bar'), v.locator('.breakdown__bar i')];
  const ratio = (await fill.boundingBox()).width / (await bar.boundingBox()).width;
  expect(Math.abs(ratio - 0.64)).toBeLessThan(0.01);
  await expect(fill).toHaveCSS('background-color', rgb(token('--color-state-approved-solid')));
});

test('swiping right shows Match, swiping left shows Mismatch', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(DOCS);
  const sw = tab.locator('#au-swipe .swipe').first(); await sw.scrollIntoViewIfNeeded();
  const row = sw.locator('.swipe__row'); let box = await row.boundingBox();
  await tab.mouse.move(box.x + 60, box.y + box.height / 2); await tab.mouse.down(); await tab.mouse.move(box.x + 260, box.y + box.height / 2, { steps: 8 }); await tab.mouse.up();
  await expect(sw).toHaveClass(/is-open/);
  expect(await sw.evaluate((s) => parseFloat(s.style.getPropertyValue('--swipe-x')))).toBeGreaterThan(0);
  await expect(sw.getByRole('button', { name: 'Match', exact: true })).toBeVisible();
  box = await row.boundingBox();
  await tab.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await tab.mouse.down(); await tab.mouse.move(box.x - 220, box.y + box.height / 2, { steps: 10 }); await tab.mouse.up();
  expect(await sw.evaluate((s) => parseFloat(s.style.getPropertyValue('--swipe-x')))).toBeLessThan(0);
});

test('Enclosure audit screen: Mismatch opens the certification from the bottom on a phone', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-audit-enclosure.html'));
  await tab.locator('.device-bar [data-view="mobile"]').click();
  const f = tab.locator('[data-device="mobile"] .device__frame');
  await f.getByRole('button', { name: "Count doesn't match" }).click();
  const d = f.locator('.dialog-backdrop:not([hidden]) .dialog');
  await expect(d.locator('.attest--mismatch')).toBeVisible();
  await expect.poll(async () => { const [a, b] = await Promise.all([d.boundingBox(), f.boundingBox()]); return Math.abs((a.y + a.height) - (b.y + b.height)) < 2; }).toBe(true);
});

test('Audit status screen fits a phone and counts the picked enclosures', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-audit-status.html'));
  const f = tab.locator('[data-device="mobile"] .device__frame');
  expect(await f.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
  await expect(f.locator('[data-select-count]')).toHaveText('4 selected');
});
