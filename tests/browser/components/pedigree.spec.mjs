// Pedigree (DD-018): nodes, parentage in words, probable links dashed, inbreeding as caution, highlight, generations, zoom.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/pedigree.html');

test('parentage is a word with an icon; nodes are never tinted by sex', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const rani = tab.locator('#pd-tree .ped-node').filter({ hasText: 'Rani' });
  await expect(rani.locator('.ped-node__rel')).toHaveText('Dam · Probable');
  await expect(rani).toHaveCSS('background-color', rgb(token('--color-surface')));
});

test('probable links are dashed; inbreeding is a caution with the F value in words', async ({ page: tab }) => {
  await tab.goto(DOCS);
  expect(await tab.locator('#pd-tree .ped-stem--probable').first().evaluate((e) => getComputedStyle(e).borderInlineStartStyle)).toBe('dashed');
  const pill = tab.locator('#pd-tree .ped-pill--inbred');
  await expect(pill).toContainText('Inbred F 6.25%');
  await expect(pill).toHaveCSS('background-color', rgb(token('--color-caution-bg')));
});

test('highlight keeps the chosen relations and says what is shown; Clear brings everything back', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const h = tab.locator('#ped-demo');
  await h.getByRole('button', { name: 'Parents', exact: true }).click();
  await expect(h.locator('[data-ped-showing-text]')).toHaveText('Showing: Prabhas’s parents · 3');
  await expect(h.locator('.ped-node').filter({ hasText: 'Shanker' })).toHaveCSS('opacity', '0.35');
  await h.getByRole('button', { name: 'Clear' }).click();
  await expect(h.locator('.ped-showing')).toBeHidden();
});

test('the generation stepper hides descendants; zoom changes and says its value', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const h = tab.locator('#ped-demo');
  await h.getByRole('button', { name: 'Fewer generations' }).click();
  await expect(h.locator('.ped-gen[data-gen="2"]')).toBeHidden();
  await expect(h.locator('[data-ped-gens-value]')).toHaveText('1');
  await h.getByRole('button', { name: 'Zoom out' }).click();
  await expect(h.locator('[data-ped-zoom-value]')).toHaveText('90%');
});

test('the tree scrolls inside its canvas and never widens a phone; phones get the list', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await tab.goto(page('pages/screen-family-tree.html'));
  const m = tab.locator('[data-device="mobile"] .device__frame');
  await expect(m.locator('.table')).toBeVisible();
  await expect(m.locator('.ped')).toBeHidden();
  const t = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(t.locator('.ped')).toBeVisible();
});
