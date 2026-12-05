// React radiology report: same structure and styles as the CSS version.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/radiology-parts.html');
const RE = /^(report|chip)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
test('React matches the CSS component: report (preview)', async ({ page: tab, browser }) => {
  await tab.goto(PG);
  const mine = tab.locator('[data-rd="report"] .report');
  const other = await browser.newPage(); await other.goto(DOCS);
  const theirs = other.locator('#rd-report .card').nth(1).locator('.report');
  expect(await structure(mine)).toEqual(await structure(theirs));
  await other.close();
});
