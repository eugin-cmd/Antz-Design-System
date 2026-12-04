// React audits: same structure and styles as the CSS versions, and the same behaviour.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/audit-parts.html');
const CASES = [
  ['count check', '#au-count .count-check', '[data-au="count"] .count-check'],
  ['breakdown', '#au-breakdown .breakdown', '[data-au="breakdown"] .breakdown'],
  ['attestation', '#au-attest .attest--mismatch', '[data-au="attest"] .attest'],
];
const RE = /^(count|breakdown|attest|status|btn|tile-icon|kv|field|textarea)/;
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
test('React count check and two-sided swipe call their handlers', async ({ page: tab }) => {
  await tab.goto(PG);
  const c = tab.locator('[data-au="count"]');
  await c.getByRole('button', { name: 'Count matches' }).click(); await expect(tab.getByTestId('au')).toHaveText('match');
  await c.getByRole('button', { name: "Count doesn't match" }).click(); await expect(tab.getByTestId('au')).toHaveText('mismatch');
  const sw = tab.locator('[data-au="swipe"] .swipe'); await sw.scrollIntoViewIfNeeded();
  const box = await sw.locator('.swipe__row').boundingBox();
  await tab.mouse.move(box.x + 40, box.y + box.height / 2); await tab.mouse.down(); await tab.mouse.move(box.x + 240, box.y + box.height / 2, { steps: 8 }); await tab.mouse.up();
  await expect(sw).toHaveClass(/is-open/);
  await sw.getByRole('button', { name: 'Match', exact: true }).click(); await expect(tab.getByTestId('au')).toHaveText('swipe match');
});
