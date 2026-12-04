// React incident parts: same structure and styles as the CSS versions.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/incident-parts.html');
const CASES = [
  ['severity pick', '#in-sev .severity-pick', '[data-in="sev"] .severity-pick'],
  ['type pick', '#in-type .type-pick', '[data-in="type"] .type-pick'],
  ['involved', '#in-people .involved', '[data-in="involved"] .involved'],
  ['statement', '#in-people .statement', '[data-in="statement"] .statement'],
  ['action', '#in-capa .capa-item:first-child', '[data-in="capa"] .capa-item'],
  ['photo viewer', '#in-photo .lightbox', '[data-in="photo"] .lightbox'],
];
const RE = /^(severity|type-pick|chip|involved|avatar|btn|statement|capa-item|status|lightbox|icon-btn)/;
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
