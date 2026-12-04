// React treatments: same structure and styles as the CSS versions, and the same calculations.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/treatment-parts.html');
const CASES = [
  ['treatment · due', '#tr-card .treatment--due', '[data-tr="due"] .treatment'],
  ['follow-up · upcoming', '#tr-card .treatment--upcoming', '[data-tr="upcoming"] .treatment'],
  ['dose calculator', '#tr-dose .dose-calc:not(.is-missing)', '[data-tr="calc"] .dose-calc'],
  ['rate field', '#tr-rate .rate-field', '[data-tr="rate"] .rate-field'],
  ['date from now', '#tr-fromnow .from-now', '[data-tr="fromnow"] .from-now'],
  ['stock', '#tr-stock .stock', '[data-tr="stock"] .stock'],
];
const RE = /^(treatment|dose|measure|rate|from-now|stock|check|select|input|field|segmented|icon-btn)/;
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
test('React dose calculator and date from now calculate', async ({ page: tab }) => {
  await tab.goto(PG);
  const c = tab.locator('[data-tr="calc"] .dose-calc');
  await c.locator('input').fill('30');
  await expect(c.locator('output [data-value]')).toHaveText(['300 ml', '600 ml']);
  await c.locator('input').fill('');
  await expect(c).toHaveClass(/is-missing/);
  const f = tab.locator('[data-tr="fromnow"] .from-now');
  await expect(f.locator('output')).toHaveText('18 Dec 2026');
  await f.getByRole('button', { name: 'Months' }).click();
  await expect(f.locator('output')).toHaveText('04 Feb 2027');
});
