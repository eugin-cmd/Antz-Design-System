// React shared workflow parts: same structure and styles as the CSS versions.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/workflow-parts.html');
const CASES = [
  ['stage tracker', '#sh-route .route-steps[aria-label="Bill route"]', '[data-wf="route"] .route-steps'],
  ['change diff', '#sh-diff .change-diff', '[data-wf="diff"] .change-diff'],
  ['request lines', '#sh-order .order-lines', '[data-wf="order"] .order-lines'],
  ['location picker', '#sh-loc .loc-picker', '[data-wf="loc"] .loc-picker'],
  ['rating', '#sh-rating .rating', '[data-wf="rating"] .rating'],
  ['slider', '#sl-temp', '[data-wf="slider"] .slider'],
];
const RE = /^(route-steps|change-diff|order-line|status|icon-btn|tile-icon|loc-picker|search|btn|rating|slider|field__label)/;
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

test('React slider: two thumbs never cross and the value says the range', async ({ page: tab }) => {
  await tab.goto(PG);
  const s = tab.locator('[data-wf="slider"] .slider');
  await s.getByLabel('Safe range, lowest').fill('35');
  await expect(s.locator('.slider__value')).toHaveText('30 – 30 °C');
});
