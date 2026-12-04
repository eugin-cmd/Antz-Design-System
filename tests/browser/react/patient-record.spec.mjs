// React patient record parts: same structure and styles as the CSS versions.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/patient-record.html');
const CASES = [
  ['record section with vitals', '#rec-vitals .record-section', '[data-rec="vitals"] .record-section'],
  ['finding · severe', '#rec-severity .finding', '[data-rec="findings"] .finding'],
  ['severity · moderate', '#rec-severity .chips .severity--moderate', '[data-rec="findings"] .severity--moderate'],
  ['medication course', '#rec-course .course', '[data-rec="course"] .course'],
  ['follow-up prescription', '#rec-course .record-section:nth-child(2) .course', '[data-rec="followup"] .course'],
  ['precaution card', '#rec-precaution .precaution', '[data-rec="precaution"] .precaution'],
];
const RE = /^(record-section|section-head|scroll-row|vital|severity|finding|course|dose-times|meter|precaution|status|icon-btn)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) {
    const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.'));
  }
  return out;
}, RE.source);
const STYLES = ['background-color', 'border-radius', 'color', 'display', 'gap', 'padding', 'width'];
const styles = (loc) => loc.evaluate((el, props) => Object.fromEntries(props.map((p) => [p, getComputedStyle(el).getPropertyValue(p)])), STYLES);
for (const [name, docsSel, pgSel] of CASES) {
  test(`React matches the CSS component: ${name}`, async ({ page: tab, browser }) => {
    await tab.setViewportSize({ width: 1280, height: 900 });
    await tab.goto(PG);
    const mine = tab.locator(pgSel).first(); await expect(mine).toHaveCount(1);
    const other = await browser.newPage({ viewport: { width: 1280, height: 900 } }); await other.goto(DOCS);
    const theirs = other.locator(docsSel).first();
    expect(await structure(mine)).toEqual(await structure(theirs));
    const [a, b] = [await styles(mine), await styles(theirs)];
    if (name !== 'precaution card') { delete a.width; delete b.width; }  // only the precaution card has a fixed width; text widths differ by sub-pixels between pages
    expect(a).toEqual(b);
    await other.close();
  });
}

test('React medication course: Day 3 of 7 and +1 more', async ({ page: tab }) => {
  await tab.goto(PG);
  await expect(tab.locator('[data-rec="course"] .meter')).toHaveAttribute('aria-label', 'Day 3 of 7');
  await expect(tab.locator('[data-rec="followup"] .dose-times__more')).toHaveText('+1 more');
  await expect(tab.locator('[data-rec="followup"]')).toContainText('Controlled');
});
