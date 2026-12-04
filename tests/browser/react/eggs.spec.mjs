// React egg parts: same structure and styles as the CSS versions, and they work.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/egg-parts.html');
const CASES = [
  ['egg card', '#eg-card .egg-card:first-child', '[data-eg="card"] .egg-card'],
  ['egg card · hatched', '#eg-card .egg-card:has(.egg-card__ids a)', '[data-eg="hatched"] .egg-card'],
  ['parent slot · probable', '#eg-parents .parent-slot:first-child', '[data-eg="slot"] .parent-slot'],
  ['line chart', '#eg-chart .linechart', '[data-eg="chart"] .linechart'],
];
const RE = /^(egg-card|status|parent-slot|linechart|chip|btn|check)/;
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

test('React count grid totals into the button; shares save only at 100%', async ({ page: tab }) => {
  await tab.goto(PG);
  const g = tab.locator('[data-eg="grid"]');
  await expect(tab.getByRole('button', { name: 'Add 8 eggs' })).toBeVisible();
  await g.getByLabel('Intact, cold').fill('3');
  await expect(tab.getByRole('button', { name: 'Add 11 eggs' })).toBeVisible();
  const s = tab.locator('[data-eg="share"]');
  await expect(s.locator('output')).toHaveText('Total 100%');
  await s.getByLabel(/BI23000124/).fill('10');
  await expect(s.locator('output')).toHaveText('Total 77%, 23% left');
  await expect(s.getByRole('button', { name: 'Save' })).toBeDisabled();
});
