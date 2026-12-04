// React questionnaire parts: same structure and styles as the CSS versions.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/questionnaire-parts.html');
const CASES = [
  ['question · answered OK', '#gr-question .question:nth-child(2)', '[data-gr="q"] .question'],
  ['answer rules', '#gr-rules .answer-rules', '[data-gr="rules"] .answer-rules'],
  ['compliance score · needs attention', '#gr-score .score--caution', '[data-gr="score"] .score'],
  ['schedule row', '#gr-schedule .schedule-row', '[data-gr="sched"] .schedule-row'],
  ['permissions', '#gr-perms .perm-matrix', '[data-gr="perm"] .perm-matrix'],
];
const RE = /^(question|answer-rules|segmented|status|score|ring|schedule-row|is-paused|perm-matrix|switch|icon-btn)/;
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
