// The module side panel (.modnav): folding and expanding ease, they never snap; the icons stay in the panel.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const NAV = '.modnav:has([data-modnav-fold]:visible)';
const open = async (tab, opts = {}) => {
  if (opts.reduce) await tab.emulateMedia({ reducedMotion: 'reduce' });
  await tab.setViewportSize({ width: 1440, height: 900 });
  await tab.goto(page('pages/screen-housing-site.html'));
  const nav = tab.locator(NAV).first();
  await nav.scrollIntoViewIfNeeded();
  return nav;
};
const width = (nav) => nav.evaluate((n) => n.offsetWidth);
const live = (nav) => nav.evaluate((n) => parseFloat(getComputedStyle(n).width));

test('the panel eases its width when it folds and expands', async ({ page: tab }) => {
  const nav = await open(tab);
  const style = await nav.evaluate((n) => { const c = getComputedStyle(n); return { props: c.transitionProperty, dur: parseFloat(c.transitionDuration) }; });
  expect(style.props).toContain('width');
  expect(style.dur).toBeGreaterThan(0);
  const full = await live(nav);
  await nav.locator('[data-modnav-fold]').click();
  // a moment in, the width is between the two ends: it is moving, not snapped
  await tab.waitForTimeout(60);
  const mid = await live(nav);
  await expect.poll(() => live(nav)).toBe(68);
  expect(mid).toBeLessThan(full);
  expect(mid).toBeGreaterThan(68);
  await nav.locator('[data-modnav-fold]').click();
  await expect.poll(() => live(nav)).toBe(full);
});

test('folded, the panel shows icons only and nothing spills out of it', async ({ page: tab }) => {
  const nav = await open(tab);
  await nav.locator('[data-modnav-fold]').click();
  await expect.poll(() => live(nav)).toBe(68);
  await expect(nav.locator('.modnav__item > span:not(.tile-icon)').first()).toBeHidden();
  await expect(nav.locator('.modnav__item .tile-icon').first()).toBeVisible();
  expect(await nav.evaluate((n) => n.scrollWidth <= n.clientWidth)).toBe(true);
  // every icon tile sits inside the panel
  const inside = await nav.evaluate((n) => { const r = n.getBoundingClientRect(); return [...n.querySelectorAll('.tile-icon')].every((t) => { const b = t.getBoundingClientRect(); return b.left >= r.left - 0.5 && b.right <= r.right + 0.5; }); });
  expect(inside).toBe(true);
  await expect(nav.locator('[data-modnav-fold]')).toHaveAttribute('aria-expanded', 'false');
});

test('with reduced motion the panel folds at once', async ({ page: tab }) => {
  const nav = await open(tab, { reduce: true });
  expect(await nav.evaluate((n) => parseFloat(getComputedStyle(n).transitionDuration))).toBeLessThanOrEqual(0.001);
  await nav.locator('[data-modnav-fold]').click();
  expect(await width(nav)).toBe(68);
});

test('the fold button shows the side panel icon, and it points the other way once folded', async ({ page: tab }) => {
  const nav = await open(tab);
  const use = nav.locator('[data-modnav-fold] use');
  await expect(use).toHaveAttribute('href', '#i-panel-close');
  await nav.locator('[data-modnav-fold]').click();
  await expect(use).toHaveAttribute('href', '#i-panel-open');
  await nav.locator('[data-modnav-fold]').click();
  await expect(use).toHaveAttribute('href', '#i-panel-close');
  // both icons are in the page's icon set, so neither draws empty
  expect(await tab.evaluate(() => !!document.getElementById('i-panel-close') && !!document.getElementById('i-panel-open'))).toBe(true);
});
