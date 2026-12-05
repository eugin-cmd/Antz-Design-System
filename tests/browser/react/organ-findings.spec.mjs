// React organ findings: same structure as the CSS version, and the outcome is a real radio group.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
const DOCS = page('pages/organ-findings.html');
const RE = /^(organ|chip|chips|select|textarea|btn|field__label)/;
const structure = (loc) => loc.evaluate((root, src) => {
  const re = new RegExp(src); const out = [];
  for (const el of [root, ...root.querySelectorAll('*')]) { const c = [...el.classList].filter((x) => re.test(x)).sort(); if (c.length) out.push(el.tagName.toLowerCase() + '.' + c.join('.')); }
  return out;
}, RE.source);
test('React matches the CSS component: organ findings', async ({ page: tab, browser }) => {
  await tab.goto(PG);
  const other = await browser.newPage(); await other.goto(DOCS);
  expect(await structure(tab.locator('[data-og="findings"] .organ-findings'))).toEqual(await structure(other.locator('#og-findings .organ-findings')));
  await other.close();
});
test('React organ: choosing Abnormal marks the row', async ({ page: tab }) => {
  await tab.goto(PG);
  const heart = tab.locator('[data-og="findings"] .organ').first();
  await heart.getByRole('radio', { name: 'Abnormal', exact: true }).click();
  await expect(heart).toHaveClass(/is-abnormal/);
  await expect(heart.getByRole('radio', { name: 'No abnormality' })).toHaveAttribute('aria-checked', 'false');
});
