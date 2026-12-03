// Segmented control as tabs. Spec draft: specs/components/segmented-control.md (arrow keys move between tabs).
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

test('clicking a tab selects it and only it', async ({ page: tab }) => {
  await tab.goto(page('pages/chips-and-tabs.html'));
  const list = tab.locator('.segmented[role="tablist"]').first();
  const tabs = list.locator('[role="tab"]');
  await tabs.nth(1).click();
  await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
  expect(await list.locator('[role="tab"][aria-selected="true"]').count()).toBe(1);
});

test('KNOWN GAP: arrow keys move between tabs', async ({ page: tab }) => {
  // components.js handles arrow keys only for the navigation drawer's tabs, not for segmented tablists.
  // Marked as expected to fail; when the gap is fixed this test passes and Playwright asks to remove test.fail.
  test.fail();
  await tab.goto(page('pages/chips-and-tabs.html'));
  const list = tab.locator('.segmented[role="tablist"]').first();
  const tabs = list.locator('[role="tab"]');
  await tabs.nth(0).click();
  await tabs.nth(0).press('ArrowRight');
  await expect(tabs.nth(1)).toBeFocused({ timeout: 1000 });
});
