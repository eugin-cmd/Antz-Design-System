// React Hero and Stat (RFC-003, RFC-004): the same structure and styles as the CSS components on the docs pages.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
// [name, docs page, docs selector, playground selector]
const CASES = [
  ['photo', 'dashboard-widgets', '.hero--photo:not(.hero--site):not(.hero--foot):not(.hero--app):not(.hero--banner)', '[data-hero="photo"] .hero'],
  ['photo · foot', 'screen-housing', '.hero--foot', '[data-hero="foot"] .hero'],
  ['photo · banner', 'module-homes', '.hero--banner', '[data-hero="banner"] .hero'],
  ['photo · app', 'mobile-tags', '.hero--app', '[data-hero="app"] .hero'],
  ['band', 'module-homes', '.hero--band', '[data-hero="band"] .hero'],
  ['split', 'screen-eggs', '.hero--split', '[data-hero="split"] .hero'],
  ['record', 'side-sheets', '.hero--record', '[data-hero="record"] .hero'],
  ['entity', 'launcher', '.hero--entity', '[data-hero="entity"] .hero'],
  ['row', 'gradients', '.hero--row', '[data-hero="row"] .hero'],
  ['lg', 'role-homes', '.hero--lg', '[data-hero="lg"] .hero'],
  ['stat', 'responsive', '.stat:not([class*="stat--"])', '[data-stat="plain"] .stat:not([class*="stat--"])'],
  ['stat · lg', 'insights-summary', '.stat--lg', '[data-stat="plain"] .stat--lg'],
  ['stat · tone', 'dashboard-widgets', '.stat--tone', '[data-stat="tone"] .stat--tone'],
  ['stat · glass', 'dashboard-widgets', '.stat--glass', '[data-stat="glass"] .stat--glass'],
  ['stat · chart', 'lists-and-charts', '.stat--chart', '[data-stat="chart"] .stat--chart'],
  ['group · row', 'gradients', '.stat-group--row', '[data-stat="row"] .stat-group--row'],
  ['group · panel', 'browse-panel', '.stat-group--panel:not(.stat-group--glass)', '[data-stat="panel"] .stat-group--panel'],
  ['group · panel glass', 'browse-panel', '.stat-group--panel.stat-group--glass', '[data-stat="glass"] .stat-group--glass'],
  ['group · meters', 'record-detail', '.stat-group--meters', '[data-stat="glass"] .stat-group--meters'],
];
// The structure that the Hero and Stat CSS depends on: every element's hero / stat classes, in document order.
const structure = (loc) => loc.evaluate((root) => {
  const out = []; const RE = /^(hero|stat|glass-icon|glass-stat|overline-live|widget__go)/;
  for (const el of [root, ...root.querySelectorAll('*')]) {
    if (el.closest('.tag-strip, .party, .segmented') && el !== root) continue; // content passed in by the page, not the component
    const cls = [...el.classList].filter((c) => RE.test(c)).sort();
    if (cls.length) out.push(el.tagName.toLowerCase() + '.' + cls.join('.'));
  }
  return out;
});
const STYLES = ['background-color', 'border-radius', 'color', 'display', 'flex-direction', 'font-weight'];
const styles = (loc) => loc.evaluate((el, props) => Object.fromEntries(props.map((p) => [p, getComputedStyle(el).getPropertyValue(p)])), STYLES);

for (const [name, docs, docsSel, pgSel] of CASES) {
  test(`React matches the CSS component: ${name}`, async ({ page: tab, browser }) => {
    await tab.goto(PG);
    const mine = tab.locator(pgSel).first();
    await expect(mine).toHaveCount(1);
    const other = await browser.newPage(); await other.goto(page(`pages/${docs}.html`));
    const theirs = other.locator(`.page-content ${docsSel}`).first();
    expect(await structure(mine)).toEqual(await structure(theirs));
    expect(await styles(mine)).toEqual(await styles(theirs));
    await other.close();
  });
}

test('every hero has an accessible name, including band and sheet heroes without a visible title', async ({ page: tab }) => {
  await tab.goto(PG);
  for (const h of await tab.locator('#hero .hero').all()) expect(await h.locator('h1, h2, h3, h4').count()).toBe(1);
  await expect(tab.locator('[data-hero="band"] h2.sr-only')).toHaveText('Necropsy queue');
});
