// React animal logs: same structure as the CSS version.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/animal-logs.html');
const RE = /^(session-card|reading-summary|rating-show|stat-group|delta|activity)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
for (const [key, mineSel, docSel] of [
  ['sessions', '[data-lg="sessions"] .session-card', '#lg-session .session-card'],
  ['summary', '[data-lg="summary"] .reading-summary', '#lg-summary .reading-summary'],
  ['log', '[data-lg="log"] .activity--log', '#lg-log .activity--log'],
]) {
  test(`React matches the CSS component: ${key}`, async ({ page: tab, browser }) => {
    await tab.goto(PG);
    const other = await browser.newPage(); await other.goto(DOCS);
    expect(await structure(tab.locator(mineSel).first())).toEqual(await structure(other.locator(docSel).first()));
    if (key === 'sessions') expect(await structure(tab.locator(mineSel).nth(1))).toEqual(await structure(other.locator(docSel).nth(1)));
    await other.close();
  });
}
