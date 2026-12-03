// Smoke test: Playwright opens a docs page in Chrome and the system's CSS and tokens are applied.
import { test, expect } from '@playwright/test';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const page = (p) => pathToFileURL(path.join(ROOT, p)).href;

test('buttons page loads with the system tokens and components', async ({ page: tab }) => {
  await tab.goto(page('pages/buttons.html'));
  const primary = tab.locator('.btn--primary').first();
  await expect(primary).toBeVisible();
  const accent = await tab.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim().toLowerCase());
  expect(accent).toBe('#37bd69');
  const bg = await primary.evaluate((el) => getComputedStyle(el).backgroundColor);
  expect(bg).toBe('rgb(55, 189, 105)');
});
