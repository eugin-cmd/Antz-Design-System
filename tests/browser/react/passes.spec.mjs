// React passes and exchanges: same structure as the CSS version.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/pass-parts.html');
const RE = /^(scan-result|access-pass|kv|chip|avatar|btn|cov|coverage|table|field-def|select|input|switch|icon-btn)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { if (el.closest('svg') && el.tagName.toLowerCase() !== 'svg') continue; const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
for (const [key, mine, theirs] of [
  ['scan result', '[data-ps="scan"] .scan-result', '#ps-scan .scan-result >> nth=0'],
  ['denied scan', '[data-ps="denied"] .scan-result', '#ps-scan .scan-result >> nth=1'],
  ['access pass', '[data-ps="pass"] .access-pass', '#ps-pass .access-pass >> nth=0'],
  ['coverage', '[data-ps="coverage"]', '#ps-coverage .demo > div'],
  ['field rows', '[data-ps="fields"] .field-defs', '#ps-fields .field-defs'],
]) {
  test(`React matches the CSS component: ${key}`, async ({ page: tab, browser }) => {
    await tab.goto(PG);
    const other = await browser.newPage(); await other.goto(DOCS);
    expect(await structure(tab.locator(mine))).toEqual(await structure(other.locator(theirs)));
    await other.close();
  });
}
