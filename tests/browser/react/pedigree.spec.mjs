// React pedigree parts: same structure and styles as the CSS versions, and the tree controls work.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/pedigree.html');
const CASES = [
  ['node · sire', '#pd-tree .ped-node[data-ped-keys="parents"]', '[data-pd="node"] .ped-node'],
  ['node · placeholder', '#pd-node .ped-node--placeholder', '[data-pd="placeholder"] .ped-node'],
  ['kinship', '#pd-kin .kinship', '[data-pd="kin"] .kinship'],
];
const RE = /^(ped|sex-tag|status|icon-btn|btn|kinship)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
const STYLES = ['background-color', 'border-radius', 'color', 'display', 'gap', 'padding'];
const styles = (loc) => loc.evaluate((el, props) => Object.fromEntries(props.map((p) => [p, getComputedStyle(el).getPropertyValue(p)])), STYLES);
for (const [name, docsSel, pgSel] of CASES) {
  test(`React matches the CSS component: ${name}`, async ({ page: tab, browser }) => {
    await tab.goto(PG);
    const mine = tab.locator(pgSel).first(); await expect(mine).toHaveCount(1);
    const other = await browser.newPage(); await other.goto(DOCS);
    const theirs = other.locator(docsSel).first();
    expect(await structure(mine)).toEqual(await structure(theirs));
    expect(await styles(mine)).toEqual(await styles(theirs));
    await other.close();
  });
}

test('React tree: highlight fades the rest; the stepper hides generations; zoom says its value', async ({ page: tab }) => {
  await tab.goto(PG);
  const t = tab.locator('[data-pd="tree"]');
  await t.getByRole('button', { name: 'Litter' }).click();
  await expect(t.locator('.ped-showing')).toContainText('Showing: Litter');
  await expect(t.locator('.ped-node').filter({ hasText: 'Raja' })).toHaveCSS('opacity', '0.35');
  await t.getByRole('button', { name: 'Fewer generations' }).click();
  await expect(t.locator('.ped-gen[data-gen="2"]')).toHaveCount(0);
  await t.getByRole('button', { name: 'Zoom in' }).click();
  await expect(t.locator('.ped-dock output').last()).toHaveText('110%');
});
