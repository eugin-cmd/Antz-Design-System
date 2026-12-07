// Record rows: the hover fill has breathing space on both sides and rounded corners, at every width.
import { test, expect } from '@playwright/test';
import { page, WIDTHS } from '../helpers.mjs';

for (const [name, width] of Object.entries(WIDTHS)) {
  test(`a record row's hover fill is padded and rounded · ${name}`, async ({ page: tab }) => {
    await tab.setViewportSize({ width, height: 900 });
    await tab.goto(page('pages/record-lists.html'));
    const row = tab.locator('a.rec').first();
    await row.scrollIntoViewIfNeeded();
    await row.hover();
    const m = await row.evaluate((el) => { const cs = getComputedStyle(el), first = el.firstElementChild.getBoundingClientRect(), box = el.getBoundingClientRect();
      return { left: first.left - box.left, padRight: parseFloat(cs.paddingRight), radius: parseFloat(cs.borderTopLeftRadius), fill: cs.backgroundColor, line: getComputedStyle(el, '::before').backgroundColor }; });
    expect(m.left).toBeGreaterThanOrEqual(12);     // content sits in from the fill's edge
    expect(m.padRight).toBeGreaterThanOrEqual(12);
    expect(m.radius).toBeGreaterThanOrEqual(8);
    expect(m.fill).not.toBe('rgba(0, 0, 0, 0)');
  });
}

test('rows keep a hairline between them, inset to the content, and it clears around the hovered row', async ({ page: tab }) => {
  await tab.goto(page('pages/record-lists.html'));
  const second = tab.locator('.rec-list a.rec + a.rec').first();
  const line = () => second.evaluate((el) => { const cs = getComputedStyle(el, '::before'); return { bg: cs.backgroundColor, left: parseFloat(cs.left), h: parseFloat(cs.height) }; });
  const rest = await line();
  expect(rest.bg).not.toBe('rgba(0, 0, 0, 0)');
  expect(rest.left).toBeGreaterThanOrEqual(12);
  expect(rest.h).toBeGreaterThan(0);
  await second.hover();
  expect((await line()).bg).toBe('rgba(0, 0, 0, 0)');
});
