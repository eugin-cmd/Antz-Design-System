// Glass (DD-034): navigation glass on .shell--glass with content beneath; solid with reduce transparency and in high contrast.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const css = (loc, prop) => loc.evaluate((el, p) => getComputedStyle(el)[p], prop);
const token = (tab, n) => tab.evaluate((v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim(), n);

test('the glass shell makes the top bar and rail glass, with content scrolling under the top bar', async ({ page: tab }) => {
  await tab.goto(page('pages/glass.html'));
  const demo = tab.locator('#gl-nav .glass-demo').first();
  const bar = demo.locator('.topbar');
  expect(await css(bar, 'backdropFilter')).toContain('blur');
  expect(await css(bar, 'position')).toBe('absolute');
  expect(await css(demo.locator('.tabbar'), 'backdropFilter')).toContain('blur');
  const pad = parseFloat(await css(demo.locator('.glass-demo__scroll'), 'paddingTop'));
  expect(pad).toBeGreaterThan(parseFloat(await css(bar, 'height')) - 1); // content starts below the bar and scrolls under it
});

test('reduce transparency makes glass solid', async ({ page: tab }) => {
  await tab.goto(page('pages/glass.html'));
  const solid = tab.locator('#gl-nav .glass-demo[data-transparency="reduce"] .topbar');
  expect(await css(solid, 'backdropFilter')).toBe('none');
  expect(await css(solid, 'backgroundColor')).toBe('rgb(255, 255, 255)');
});

test('in high contrast the glass colour is solid', async ({ page: tab }) => {
  await tab.goto(page('pages/glass.html'));
  await tab.evaluate(() => document.documentElement.setAttribute('data-contrast', 'high'));
  expect((await token(tab, '--color-glass-strong')).length).toBeLessThanOrEqual(7 + 'var(--ink-0)'.length);
  expect(await css(tab.locator('#gl-nav .glass-demo').first().locator('.topbar'), 'backgroundColor')).toBe('rgb(255, 255, 255)');
});

test('glass navigation screens: phones get a floating glass tab bar; nothing widens a phone', async ({ page: tab }) => {
  for (const s of ['screen-glass-lab', 'screen-glass-record']) {
    await tab.goto(page(`pages/${s}.html`));
    for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
  }
  const tabbar = tab.locator('[data-device="mobile"] .device__frame .shell--glass > .tabbar');
  expect(await css(tabbar, 'position')).toBe('absolute');
  expect(await css(tabbar, 'backdropFilter')).toContain('blur');
});
