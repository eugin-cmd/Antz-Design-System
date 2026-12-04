// React comments and announcements: same structure and styles as the CSS versions, and the same behaviour.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/announcements-parts.html');
const CASES = [
  ['comment', '#an-comments .comment:not(.comment--reply)', '[data-ann="comments"] .comment'],
  ['place', '#an-comments .place', '[data-ann="comments"] .place'],
  ['composer row', '#an-comments .composer__row', '[data-ann="comments"] .composer__row'],
  ['audience group', '#an-audience .audience__group', '[data-ann="audience"] .audience__group'],
  ['acknowledgement', '#an-ack .dialog .ack', '[data-ann="ack"] .ack'],
  ['carousel', '#an-carousel .carousel:not(.carousel--cards):not(.carousel--contain)', '[data-ann="carousel"] .carousel'],
  ['carousel · contain', '#an-carousel .carousel--contain', '[data-ann="contain"] .carousel'],
  ['audience summary', '#an-audience .audience-summary', '[data-ann="summary"] .audience-summary'],
];
const RE = /^(comment|place|composer|audience|ack|carousel|dots|avatar|btn|icon-btn)/;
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
    const [a, b] = [await structure(mine), await structure(theirs)];
    expect(a.filter((x) => !x.startsWith('li.')), name).toEqual(b.filter((x) => !x.startsWith('li.')));
    expect(await styles(mine)).toEqual(await styles(theirs));
    await other.close();
  });
}

test('React composer sends, Select all works, acknowledgement and carousel respond', async ({ page: tab }) => {
  await tab.goto(PG);
  const c = tab.locator('[data-ann="comments"]');
  await c.getByRole('textbox', { name: 'Comment' }).fill('Noted');
  await c.getByRole('button', { name: 'Send' }).click();
  await expect(tab.getByTestId('ann')).toHaveText('sent: Noted');
  await expect(c.getByRole('textbox', { name: 'Comment' })).toHaveValue('');
  const g = tab.locator('[data-ann="audience"] .pick-group');
  await g.getByRole('button', { name: 'Select all' }).click();
  await expect(g.locator('summary small')).toHaveText('4 selected');
  await expect(g.getByRole('button', { name: 'Clear all' })).toBeVisible();
  await tab.locator('[data-ann="ack"]').getByRole('button', { name: 'Acknowledge' }).click();
  await expect(tab.getByTestId('ann')).toHaveText('acknowledged');
  const car = tab.locator('[data-ann="carousel"] .carousel'); await car.scrollIntoViewIfNeeded(); await car.hover();
  await car.getByRole('button', { name: 'Next photo' }).click();
  await expect(car.locator('.carousel__count')).toHaveText('2 / 3');
});
