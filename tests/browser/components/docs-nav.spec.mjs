// Docs site: the menu drawer has its own ☰ to hide it; the top-bar ☰ brings it back. Both report the same state.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PAGE = page('pages/buttons.html');
const shown = (tab) => tab.evaluate(() => { const n = document.getElementById('site-nav'); const r = n.getBoundingClientRect(); return getComputedStyle(n).display !== 'none' && r.width > 0; });

test('on a wide screen the drawer ☰ hides the drawer and the top-bar ☰ restores it', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 1440, height: 900 });
  await tab.goto(PAGE);
  await expect.poll(() => shown(tab)).toBe(true);
  await tab.getByRole('button', { name: 'Hide navigation' }).click();
  await expect.poll(() => shown(tab)).toBe(false);
  await expect(tab.locator('.site-menu-btn')).toHaveAttribute('aria-expanded', 'false');
  await tab.locator('.site-menu-btn').click();
  await expect.poll(() => shown(tab)).toBe(true);
  await expect(tab.locator('[data-nav-toggle]')).toHaveCount(2);
  for (const b of await tab.locator('[data-nav-toggle]').all()) await expect(b).toHaveAttribute('aria-expanded', 'true');
});

test('on a phone the top-bar ☰ opens the drawer and the drawer ☰ closes it', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(PAGE);
  await expect(tab.locator('body')).not.toHaveClass(/nav-open/);
  await tab.locator('.site-menu-btn').click();
  await expect(tab.locator('body')).toHaveClass(/nav-open/);
  await tab.getByRole('button', { name: 'Hide navigation' }).click();
  await expect(tab.locator('body')).not.toHaveClass(/nav-open/);
});
