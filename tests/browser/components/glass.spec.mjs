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

test('glass navigation screens: phones get solid navigation (no blur over scrolling content), tablets get glass; nothing widens a phone', async ({ page: tab }) => {
  for (const s of ['screen-glass-lab', 'screen-glass-record']) {
    await tab.goto(page(`pages/${s}.html`));
    for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
    const solid = await token(tab, '--color-surface-raised');
    for (const part of ['.shell--glass > .tabbar', '.shell--glass .topbar']) {
      const phone = tab.locator(`[data-device="mobile"] .device__frame ${part}`);
      expect(await css(phone, 'backdropFilter')).toBe('none');
      expect(await phone.evaluate((el, v) => { const p = document.createElement('i'); p.style.color = v; el.append(p); const c = getComputedStyle(p).color; p.remove(); return getComputedStyle(el).backgroundColor === c; }, solid)).toBe(true);
      expect(await css(tab.locator(`[data-device="tablet-p"] .device__frame ${part}`), 'backdropFilter')).toContain('blur');
    }
  }
  expect(await css(tab.locator('[data-device="mobile"] .device__frame .shell--glass > .tabbar'), 'position')).toBe('absolute'); // still a floating pill
});

test('on phones the docks and the folded home header are solid; the desktop dock stays glass', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-mobile-home.html'));
  const frame = tab.locator('[data-device="mobile"] .device__frame');
  expect(await css(frame.locator('.quick-dock'), 'backdropFilter')).toBe('none');
  const head = frame.locator('.home-head');
  await head.evaluate((h) => h.classList.add('is-folded'));
  expect(await css(head, 'backdropFilter')).toBe('none');
  await tab.goto(page('pages/screen-home.html'));
  expect(await css(tab.locator('[data-device="desktop"] .device__frame .dock').first(), 'backdropFilter')).toContain('blur');
  const dock = tab.locator('[data-device="desktop"] .device__frame .dock').first();
  await dock.evaluate((d) => { const host = d.closest('.shell-host'); host.style.width = '390px'; });
  expect(await css(dock, 'backdropFilter')).toBe('none');
});
