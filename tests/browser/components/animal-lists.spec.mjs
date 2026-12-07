// Lists of animals (DD-036): a grid of compact Animal cards on every size, and the selectable Animal card in forms.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const DEVICES = ['mobile', 'tablet-p', 'tablet-l', 'desktop'];

for (const screen of ['screen-animals-recent', 'screen-animals']) {
  test(`${screen}: animals are Animal cards in every frame, never record cards or plain rows`, async ({ page: tab }) => {
    await tab.goto(page(`pages/${screen}.html`));
    for (const d of DEVICES) {
      const frame = tab.locator(`[data-device="${d}"] .device__frame`);
      expect(await frame.locator('.animal-cards > .animal-card[data-state="compact"]').count()).toBeGreaterThanOrEqual(4);
      expect(await frame.locator('.animal-card--record').count()).toBe(0);
      expect(await frame.locator('.item__media .sex-tag').count()).toBe(0);
      expect(await frame.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
    }
  });
}

test('Recently added: more than one card per row on desktop, one on a phone, and a card keeps its facts readable', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-animals-recent.html'));
  const cols = (d) => tab.locator(`[data-device="${d}"] .device__frame .animal-cards`).evaluate((g) => getComputedStyle(g).gridTemplateColumns.split(' ').length);
  expect(await cols('desktop')).toBeGreaterThanOrEqual(2);
  expect(await cols('mobile')).toBe(1);
  const card = tab.locator('[data-device="desktop"] .device__frame .animal-card').first();
  expect(await card.locator('.animal-card__facts dt:not(.ac-x)').allTextContents()).toEqual(['Name', 'Species', 'Enclosure', 'Added']);
});

test('the enclosure sheet lists its animals as Animal cards', async ({ page: tab }) => {
  await tab.goto(page('pages/side-sheets.html'));
  expect(await tab.locator('.animal-cards > .animal-card[data-state="compact"]').count()).toBeGreaterThanOrEqual(8);
  expect(await tab.locator('.item__media .sex-tag').count()).toBe(0);
});

test('selectable Animal card: a click anywhere ticks it, the keyboard works, and the ticked card shows the accent ring', async ({ page: tab }) => {
  await tab.goto(page('pages/animal-card.html'));
  const cards = tab.locator('#p-animal-record .animal-card--select');
  expect(await cards.count()).toBe(3);
  const second = cards.nth(1), box = second.locator('input');
  expect(await box.isChecked()).toBe(false);
  await second.locator('.animal-card__facts').click();
  expect(await box.isChecked()).toBe(true);
  expect(await second.evaluate((el) => getComputedStyle(el).boxShadow)).toContain('inset');
  await box.focus();
  await tab.keyboard.press('Space');
  expect(await box.isChecked()).toBe(false);
  expect(await second.evaluate((el) => getComputedStyle(el).boxShadow)).not.toContain('inset 0px 0px 0px 2px');
  const tick = await second.locator('.animal-card__tick').boundingBox();
  expect(Math.min(tick.width, tick.height)).toBeGreaterThanOrEqual(24);
  expect(await box.evaluate((el) => !!el.closest('label'))).toBe(true); // the card is the label: its text names the checkbox
  // the photo carries only the sex tag and the tick: no CITES badge on the selectable card, even if markup includes one
  expect(await cards.locator('.animal-card__badge').count()).toBe(0);
  await second.locator('.animal-card__top').evaluate((top) => { const b = document.createElement('span'); b.className = 'animal-card__badge'; b.textContent = 'C I'; top.append(b); });
  expect(await second.locator('.animal-card__badge').isVisible()).toBe(false);
  // the group is a grid with a gap, not cards touching
  const a = await cards.nth(0).boundingBox(), b = await cards.nth(1).boundingBox();
  expect(b.y >= a.y + a.height + 4 || b.x >= a.x + a.width + 4).toBe(true);
});

test('on a narrow card a long fact wraps to a second line and is not cut off; a very long one stops at two lines', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(page('pages/animal-card.html'));
  const card = tab.locator('#p-animal-record .animal-card--select').first();
  await card.evaluate((el) => { el.style.width = '300px'; });
  const dd = card.locator('.animal-card__facts dd').nth(2);
  const one = await card.locator('.animal-card__facts dd').first().evaluate((el) => el.getBoundingClientRect().height);
  const read = () => dd.evaluate((el) => ({ h: el.getBoundingClientRect().height, clippedX: el.scrollWidth > el.clientWidth + 1, clippedY: el.scrollHeight > el.clientHeight + 1 }));
  await dd.evaluate((el) => { el.textContent = 'Leopard Ridge · L2'; });
  const fits = await read();
  expect(fits.clippedX).toBe(false);
  expect(fits.clippedY).toBe(false);
  await dd.evaluate((el) => { el.textContent = 'Himalayan black bear and sloth bear shared outdoor enclosure, north ridge, block 4'; });
  const long = await read();
  expect(long.h).toBeLessThanOrEqual(one * 2 + 2); // never more than two lines
  expect(long.clippedX).toBe(false);
  // the label stays on the first line of its value
  const tops = await card.evaluate((el) => { const dt = el.querySelectorAll('.animal-card__facts dt')[2], v = el.querySelectorAll('.animal-card__facts dd')[2]; return [dt.getBoundingClientRect().top, v.getBoundingClientRect().top]; });
  expect(Math.abs(tops[0] - tops[1])).toBeLessThan(6);
});
