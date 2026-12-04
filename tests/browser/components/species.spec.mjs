// Species (DD-020): taxonomy ladder and path, IUCN status, add-and-select list, hybrid parents, new taxon form.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/species-parts.html');

test('the taxonomy ladder reads root first: Class at the top, the species last', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const r = tab.locator('#sp-ladder .taxon-ladder__rank');
  await expect(r.first()).toHaveText('Class');
  await expect(r.last()).toHaveText('Species');
});

test('IUCN shows code and name; endangered uses the warning tone, extinct is solid', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const en = tab.locator('#sp-iucn .chips .iucn--en');
  await expect(en).toHaveText(/EN\s*Endangered/);
  await expect(en.locator('b')).toHaveCSS('background-color', rgb(token('--color-warning-bg')));
  await expect(tab.locator('#sp-iucn .chips .iucn--ex b')).toHaveCSS('background-color', rgb(token('--color-state-unverified-solid')));
});

test('the IUCN picker selects one status with the keyboard and shows its meaning', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const list = tab.locator('#sp-iucn .iucn-list');
  await list.locator('input').first().focus();
  await tab.keyboard.press('ArrowDown');
  await expect(list.locator('input').nth(1)).toBeChecked();
  await expect(list.locator('.iucn-option').nth(1)).toContainText('Close to qualifying');
});

test('add-and-select: long lists fold into +N more; add offers what was typed', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#sp-addselect .add-select__more')).toHaveText('+20 more');
  await expect(tab.locator('#sp-addselect .add-select__new')).toContainText('Add and select “Albi”');
  await expect(tab.getByRole('button', { name: 'Remove White leopard' })).toBeVisible();
});

test('hybrid parents: two are fixed, the third can be removed; parts never widen a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  const p = tab.locator('#sp-hybrid .parent-pair');
  await expect(p.locator('.parent-pair__x')).toHaveCount(2);
  await expect(p.getByRole('button', { name: /^Remove parent/ })).toHaveCount(1);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('Add species screen: stays on the record with a message and Done', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-species-add.html'));
  const f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.toast')).toContainText('Species added');
  await expect(f.locator('.toast__action')).toHaveText('Done');
  const m = tab.locator('[data-device="mobile"] .device__frame');
  expect(await m.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
