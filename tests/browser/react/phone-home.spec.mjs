// React phone home (DD-011): the same structure and styles as the CSS versions on the docs page, and the same behaviour.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/phone-home.html');
// [name, docs selector, playground selector]
const CASES = [
  ['launcher dock', '#ph-dock .quick-dock--home', '[data-phone="dock"] .quick-dock--home'],
  ['module sheet', '#ph-launcher', '[data-phone="launcher"] .launcher--sheet'],
  ['quick actions', '#ph-groups', '[data-phone="actions"] .action-groups'],
  ['folding header', '#ph-head .home-head:not(.is-folded)', '[data-phone="head"] .home-head:not(.is-folded)'],
  ['folding header · folded', '#ph-head .home-head.is-folded', '[data-phone="head"] .home-head.is-folded'],
  ['observation', '#ph-observation .observation--critical', '[data-phone="observation"] .observation--critical'],
];
const RE = /^(quick-dock|launcher|tile-icon|action-group|home-head|observation|btn|icon-btn|count|has-count|greeting|search|avatar|sr-only)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) {
    const cls = [...el.classList].filter((c) => re.test(c)).sort();
    if (cls.length) out.push(el.tagName.toLowerCase() + '.' + cls.join('.'));
  }
  return out;
}, RE.source);
const STYLES = ['background-color', 'border-radius', 'color', 'display', 'flex-direction', 'font-weight', 'grid-template-columns', 'gap', 'padding'];
// Column widths depend on the room each example has; compare how many columns there are.
const styles = (loc) => loc.evaluate((el, props) => Object.fromEntries(props.map((p) => {
  const v = getComputedStyle(el).getPropertyValue(p);
  return [p, p === 'grid-template-columns' && v !== 'none' ? v.split(' ').length : v];
})), STYLES);

for (const [name, docsSel, pgSel] of CASES) {
  test(`React matches the CSS component: ${name}`, async ({ page: tab, browser }) => {
    await tab.goto(PG);
    const mine = tab.locator(pgSel).first();
    await expect(mine).toHaveCount(1);
    const other = await browser.newPage(); await other.goto(DOCS);
    const theirs = other.locator(docsSel).first();
    expect(await structure(mine)).toEqual(await structure(theirs));
    expect(await styles(mine)).toEqual(await styles(theirs));
    await other.close();
  });
}

test('React dock buttons call their handlers and name the unread chat', async ({ page: tab }) => {
  await tab.goto(PG);
  const dock = tab.locator('[data-phone="dock"]');
  await dock.getByRole('button', { name: 'Modules' }).click(); await expect(tab.getByTestId('dock')).toHaveText('modules');
  await dock.getByRole('button', { name: 'Quick actions' }).click(); await expect(tab.getByTestId('dock')).toHaveText('actions');
  await dock.getByRole('button', { name: 'Chat, 3 unread' }).click(); await expect(tab.getByTestId('dock')).toHaveText('chat');
  await dock.getByRole('button', { name: 'Top' }).click(); await expect(tab.getByTestId('dock')).toHaveText('top');
});

test('React module sheet filters and switches to a list', async ({ page: tab }) => {
  await tab.goto(PG);
  const box = tab.locator('[data-phone="launcher"]');
  await box.getByRole('searchbox', { name: 'Search modules' }).fill('ho');
  await expect(box.locator('.launcher__item')).toHaveText(['Housing']);
  await box.getByRole('button', { name: 'List' }).click();
  await expect(box.locator('.launcher--sheet')).toHaveClass(/launcher--list/);
});

test('React quick actions drop groups with no match', async ({ page: tab }) => {
  await tab.goto(PG);
  const box = tab.locator('[data-phone="actions"]');
  await box.getByRole('searchbox', { name: 'Search actions' }).fill('dispense');
  await expect(box.locator('.action-group')).toHaveCount(1);
  await expect(box.locator('.action-group__item')).toHaveText(['Dispense medicine']);
});
