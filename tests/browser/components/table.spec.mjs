// Data table (components.js, DD-006): sorting and selection. Spec draft: specs/components/data-table.md
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

test('sorting a column sets aria-sort and reorders the rows', async ({ page: tab }) => {
  await tab.goto(page('pages/table.html'));
  const th = tab.locator('th:has(.table__sort)').first();
  const table = th.locator('xpath=ancestor::table');
  const col = await th.evaluate((el) => Array.prototype.indexOf.call(el.parentNode.children, el));
  const values = () => table.evaluate((t, c) => [...t.tBodies[0].rows].map((r) => r.children[c].textContent.trim()), col);
  await th.locator('.table__sort').click();
  await expect(th).toHaveAttribute('aria-sort', 'descending');
  const down = await values();
  await th.locator('.table__sort').press('Enter');
  await expect(th).toHaveAttribute('aria-sort', 'ascending');
  const up = await values();
  expect(up).toEqual([...down].reverse());
});

test('selecting rows updates the header checkbox and the bulk bar', async ({ page: tab }) => {
  await tab.goto(page('pages/table.html'));
  const table = tab.locator('table.table--select').first();
  const all = table.locator('thead input[type="checkbox"]');
  const rows = table.locator('tbody input[type="checkbox"]');
  const bar = tab.locator('.table-bulk').first();
  await rows.nth(0).check();
  expect(await all.evaluate((c) => c.indeterminate)).toBe(true);
  await expect(bar).toBeVisible();
  await expect(bar.locator('[data-selected-count]')).toHaveText('1 selected');
  await all.check();
  expect(await all.evaluate((c) => c.indeterminate)).toBe(false);
  await expect(bar.locator('[data-selected-count]')).toHaveText(`${await rows.count()} selected`);
  await all.uncheck();
  await expect(bar).toBeHidden();
});
