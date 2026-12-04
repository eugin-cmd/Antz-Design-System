// React lab dashboard parts: same structure and styles as the CSS versions.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/lab-dashboard-parts.html');
const CASES = [
  ['age buckets', '#lb-age .age-buckets', '[data-lb="age"] .age-buckets'],
  ['progress chip', '#lb-progress .progress-chip', '[data-lb="chips"] .progress-chip'],
  ['waiting · late', '#lb-progress .wait--late', '[data-lb="chips"] .wait--late'],
  ['result grid', '#lb-results .result-grid', '[data-lb="grid"] .result-grid'],
  ['report row', '#lb-reports .report-row', '[data-lb="report"] .report-row'],
];
const RE = /^(age-buckets|is-|meter|progress-chip|wait|result-grid|result-flag|measure|input|select|status|report-row|file-tile|icon-btn)/;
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
