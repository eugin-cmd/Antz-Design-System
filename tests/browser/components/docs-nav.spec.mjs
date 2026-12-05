// Docs site: the menu drawer's ☰ collapses it to the rail (☰ and section icons stay visible) and expands it again;
// a section icon also expands it. On phones the top-bar ☰ opens the drawer and the drawer's ☰ closes it.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PAGE = page('pages/buttons.html');
const box = (tab, sel) => tab.locator(sel).first().boundingBox();

test('on a wide screen the drawer ☰ collapses to the rail and expands again; the page widens', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 1440, height: 900 });
  await tab.goto(PAGE);
  const toggle = tab.locator('#site-nav [data-nav-toggle]');
  await expect(tab.locator('.site-menu-btn')).toBeHidden();
  await expect(toggle).toHaveAttribute('aria-label', 'Collapse navigation');
  await expect(tab.locator('#site-nav .navdrawer__panel')).toBeVisible();
  const before = await box(tab, '.page-banner');
  await toggle.click();
  await expect(tab.locator('#site-nav .navdrawer__panel')).toBeHidden();
  await expect(tab.locator('#site-nav .navdrawer__tab').first()).toBeVisible();
  await expect(toggle).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toHaveAttribute('aria-label', 'Expand navigation');
  await expect.poll(async () => (await box(tab, '#site-nav')).width).toBeLessThan(120);
  const nav = await box(tab, '#site-nav');
  const btn = await toggle.boundingBox();
  expect(Math.abs(btn.x + btn.width / 2 - (nav.x + nav.width / 2))).toBeLessThan(1); // the ☰ is centred in the rail
  await toggle.focus(); await tab.keyboard.press('Tab');
  await expect(tab.locator(':focus')).toHaveAttribute('role', 'tab'); // the folded page list takes no focus
  const main = await box(tab, '.doc');
  expect(main.x).toBeGreaterThan(nav.x + nav.width);
  expect((await box(tab, '.page-banner')).width).toBeGreaterThanOrEqual(before.width);
  await toggle.click();
  await expect(tab.locator('#site-nav .navdrawer__panel')).toBeVisible();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
});

test('a section icon expands the collapsed drawer on that section', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 1440, height: 900 });
  await tab.goto(PAGE);
  await tab.locator('#site-nav [data-nav-toggle]').click();
  await expect(tab.locator('#site-nav .navdrawer__panel')).toBeHidden();
  await tab.getByRole('tab', { name: 'Foundations' }).click();
  await expect(tab.locator('#site-nav .navdrawer__panel')).toBeVisible();
  await expect(tab.getByRole('tab', { name: 'Foundations' })).toHaveAttribute('aria-selected', 'true');
});

test('on a phone the top-bar ☰ opens the drawer and the drawer ☰ closes it', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(PAGE);
  await expect(tab.locator('body')).not.toHaveClass(/nav-open/);
  await tab.locator('.site-menu-btn').click();
  await expect(tab.locator('body')).toHaveClass(/nav-open/);
  await tab.getByRole('button', { name: 'Close navigation' }).click();
  await expect(tab.locator('body')).not.toHaveClass(/nav-open/);
});
