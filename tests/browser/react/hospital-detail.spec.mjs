// React hospital detail parts: same structure and styles as the CSS versions.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/hospital-detail-parts.html');
const CASES = [
  ['section tabs', '#hd-tabs .section-tabs', '[data-hd="tabs"] .section-tabs'],
  ['monitoring card', '#hd-monitor .monitor:not(.monitor--overdue)', '[data-hd="monitor"] .monitor'],
  ['monitoring card · overdue', '#hd-monitor .monitor--overdue', '[data-hd="overdue"] .monitor'],
  ['time grid · doses', '#hd-grid .time-grid', '[data-hd="grid"] .time-grid'],
];
const RE = /^(section-tabs|segmented|monitor|time-grid|slot|icon-btn|empty|btn|note-editor)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
const STYLES = ['background-color', 'border-radius', 'color', 'display', 'gap', 'padding'];
const styles = (loc) => loc.evaluate((el, props) => Object.fromEntries(props.map((p) => [p, getComputedStyle(el).getPropertyValue(p)])), STYLES);
for (const [name, docsSel, pgSel] of CASES) {
  test(`React matches the CSS component: ${name}`, async ({ page: tab, browser }) => {
    await tab.setViewportSize({ width: 1280, height: 900 });
    await tab.goto(PG);
    const mine = tab.locator(pgSel).first(); await expect(mine).toHaveCount(1);
    const other = await browser.newPage({ viewport: { width: 1280, height: 900 } }); await other.goto(DOCS);
    const theirs = other.locator(docsSel).first();
    expect(await structure(mine)).toEqual(await structure(theirs));
    expect(await styles(mine)).toEqual(await styles(theirs));
    await other.close();
  });
}

test('React note editor: Bold toggles on the selected text', async ({ page: tab }) => {
  await tab.goto(PG);
  const ed = tab.locator('[data-hd="note"] .note-editor');
  await ed.locator('.note-editor__body').click();
  await tab.keyboard.press('ControlOrMeta+a');
  await ed.getByRole('button', { name: 'Bold' }).click();
  const w = await ed.locator('.note-editor__body').evaluate((e) => { const n = document.getSelection().anchorNode; const el = n.nodeType === 1 ? n : n.parentElement; return Number(getComputedStyle(el).fontWeight); });
  expect(w).toBeGreaterThanOrEqual(600);
  await expect(ed.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
});
