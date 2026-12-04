// React lab parts: the same structure and styles as the CSS versions on the docs page, and the same behaviour.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/lab-parts.html');
const CASES = [
  ['result', '#lp-results .result--normal:not(.result--trend)', '[data-lab="results"] .result--normal'],
  ['result · high', '#lp-results .result--high:not(.result--trend)', '[data-lab="results"] .result--high:not(.result--trend)'],
  ['result · trend', '#lp-results .result--high.result--trend', '[data-lab="results"] .result--trend'],
  ['sample', '#lp-samples .sample', '[data-lab="sample"] .sample'],
  ['scan sheet', '#lp-scan .scan', '[data-lab="scan"] .scan'],
  ['lab card', '#lp-cards .lab-card--high', '[data-lab="card"] .lab-card'],
  ['barcodes', '#lp-cards .barcodes', '[data-lab="codes"] .barcodes'],
];
const RE = /^(result|sample|container-row|qty|barcode|scan|lab-card|status|btn|icon-btn|tile-icon|sr-only)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
const STYLES = ['background-color', 'border-radius', 'color', 'display', 'font-weight', 'gap', 'padding'];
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

test('React quantity, add, scan edit and selection bar work', async ({ page: tab }) => {
  await tab.goto(PG);
  const s = tab.locator('[data-lab="sample"]');
  await s.getByRole('button', { name: 'One more lavender top tube' }).click();
  await expect(s.locator('output')).toHaveText('3');
  await s.getByRole('button', { name: 'Add' }).click(); await expect(tab.getByTestId('lab')).toHaveText('add container');
  await tab.locator('[data-lab="scan"]').getByRole('button', { name: 'Type the code for container 2' }).click(); await expect(tab.getByTestId('lab')).toHaveText('edit 2');
  const bar = tab.locator('[data-lab="select"]');
  await bar.getByRole('button', { name: 'Add tests' }).click(); await expect(tab.getByTestId('lab')).toHaveText('add tests');
  await bar.getByRole('button', { name: 'Clear picks' }).click();
  await expect(bar.getByRole('button', { name: 'Add tests' })).toBeDisabled();
  await expect(bar.locator('.selection-bar__count')).toHaveText('0 selected');
});

test('React swipe row opens on drag and runs an action', async ({ page: tab }) => {
  await tab.goto(PG);
  const sw = tab.locator('[data-lab="swipe"] .swipe'), row = sw.locator('.swipe__row');
  await sw.scrollIntoViewIfNeeded();
  const box = await row.boundingBox();
  await tab.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await tab.mouse.down();
  await tab.mouse.move(box.x + 8, box.y + box.height / 2, { steps: 8 }); await tab.mouse.up();
  await expect(sw).toHaveClass(/is-open/);
  await sw.getByRole('button', { name: 'Delete' }).click();
  await expect(tab.getByTestId('lab')).toHaveText('delete');
  await expect(sw).not.toHaveClass(/is-open/);
});
