// The tab bar as a side rail (tablet and desktop, inside .shell): hover and the current-page highlight ease, they never snap.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const ITEM = '.shell > .tabbar .tabbar__item';
const read = (loc) => loc.evaluate((el) => { const c = getComputedStyle(el); return { props: c.transitionProperty, dur: Math.max(...c.transitionDuration.split(',').map(parseFloat)), bg: c.backgroundColor }; });

test('on desktop the rail item eases its highlight and text colour', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 1440, height: 900 });
  await tab.goto(page('pages/screen-hospital-record.html'));
  const item = tab.locator(`${ITEM}:not([aria-current])`).first();
  const before = await read(item);
  expect(before.props).toContain('background-color');
  expect(before.props).toContain('color');
  expect(before.dur).toBeGreaterThan(0);
  // the hover fill arrives on the item (wide rail) or on its pill (narrow rail), and either one eases
  const pill = item.locator('.tabbar__pill'), pillBefore = await read(pill);
  expect(pillBefore.props).toContain('background-color');
  await item.hover();
  await expect.poll(async () => (await read(item)).bg + (await read(pill)).bg).not.toBe(before.bg + pillBefore.bg);
});

test('with reduced motion the rail changes at once', async ({ page: tab }) => {
  await tab.emulateMedia({ reducedMotion: 'reduce' });
  await tab.setViewportSize({ width: 1440, height: 900 });
  await tab.goto(page('pages/screen-hospital-record.html'));
  expect((await read(tab.locator(ITEM).first())).dur).toBeLessThanOrEqual(0.001);
});
