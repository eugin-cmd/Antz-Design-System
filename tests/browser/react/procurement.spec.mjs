// React procurement parts: same structure and styles as the CSS versions, and the money format.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/procurement-parts.html');
const CASES = [
  ['bill lines', '#pr-lines .bill-lines', '[data-pr="lines"] .bill-lines'],
  ['what we pay', '#pr-pay .amount-stack', '[data-pr="pay"] .amount-stack'],
  ['match · off', '#pr-match .match--off', '[data-pr="match"] .match--off'],
  ['ageing · late', '#pr-ageing .ageing--late', '[data-pr="ageing"] .ageing'],
  ['vendor pick', '#pr-vendor .vendor-pick', '[data-pr="vendor"] .vendor-pick'],
  ['quote grid', '#pr-vendor .quote-grid', '[data-pr="quotes"] .quote-grid'],
];
const RE = /^(bill-lines|amount-stack|money|match|ageing|meter|vendor-pick|search|avatar|status|quote-grid)/;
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

test('React money: Indian grouping and the minus before ₹; To pay adds up', async ({ page: tab }) => {
  await tab.goto(PG);
  await expect(tab.locator('[data-pr="money"] .money b').first()).toHaveText('₹1,27,822');
  await expect(tab.locator('[data-pr="money"] .money b').last()).toHaveText('−₹53,943');
  await expect(tab.locator('[data-pr="pay"] .amount-stack__total b')).toHaveText('₹1,27,822');
});
