// Phone home (DD-011): the launcher dock, Top, the module sheet, quick actions, the folding header and the observation card.
import { test, expect } from '@playwright/test';
import { page, WIDTHS, setMode, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/phone-home.html');

test('the header folds and Top appears after one screen, and Top scrolls back up', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const phone = tab.locator('.ph-phone'), head = phone.locator('[data-home-head]'), top = phone.locator('[data-to-top]');
  await expect(head).not.toHaveClass(/is-folded/);
  await expect(top).toBeHidden();
  const scrollTo = (y) => phone.evaluate((el, v) => { el.scrollTop = v; el.dispatchEvent(new Event('scroll')); }, y);
  await expect.poll(async () => { await scrollTo(40); return head.evaluate((h) => h.classList.contains('is-folded')); }).toBe(true);
  await expect(top).toBeHidden();
  await expect(phone.locator('.home-head__mini')).toBeVisible();
  await expect.poll(async () => { await scrollTo(100000); return top.isVisible(); }).toBe(true);
  await top.click();
  await expect.poll(() => phone.evaluate((el) => el.scrollTop)).toBe(0);
  await expect(head).not.toHaveClass(/is-folded/);
  await expect(top).toBeHidden();
});

test('the dock stays at the foot of the phone while the page scrolls', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const phone = tab.locator('.ph-phone'), dock = phone.locator('.quick-dock--home');
  const bottom = async () => { const [p, d] = await Promise.all([phone.boundingBox(), dock.boundingBox()]); return Math.round(p.y + p.height - (d.y + d.height)); };
  const before = await bottom();
  await phone.evaluate((el) => { el.scrollTop = 300; });
  expect(await bottom()).toBe(before);
  expect(before).toBeGreaterThanOrEqual(8);
});

test('Modules and Quick actions open their sheets from the dock', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await tab.locator('.ph-phone [data-dialog-open="ph-dlg-modules"]').click();
  await expect(tab.locator('#ph-dlg-modules .launcher--sheet')).toBeVisible();
  await tab.keyboard.press('Escape');
  await expect(tab.locator('#ph-dlg-modules')).toBeHidden();
  await tab.locator('.ph-phone [data-dialog-open="ph-dlg-actions"]').click();
  await expect(tab.locator('#ph-dlg-actions .action-groups')).toBeVisible();
});

test('the module sheet is three tiles across in grid view and one column in list view', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const sheet = tab.locator('#ph-launcher');
  const columns = () => sheet.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length);
  expect(await columns()).toBe(3);
  await tab.locator('#ph-modules [data-launcher-view="list"]').click();
  await expect(sheet).toHaveClass(/launcher--list/);
  expect(await columns()).toBe(1);
  await expect(tab.locator('#ph-modules [data-launcher-view="list"]')).toHaveAttribute('aria-pressed', 'true');
  await tab.locator('#ph-modules [data-launcher-view="grid"]').click();
  expect(await columns()).toBe(3);
});

test('search filters the module sheet and says when nothing matches', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const input = tab.locator('[data-filter="ph-launcher"]'), items = tab.locator('#ph-launcher .launcher__item');
  await input.fill('ph');
  await expect(items.filter({ visible: true })).toHaveCount(1);
  await expect(items.filter({ visible: true })).toHaveText('Pharmacy');
  await input.fill('zzz');
  await expect(items.filter({ visible: true })).toHaveCount(0);
  await expect(tab.locator('#ph-modules [data-filter-empty]')).toBeVisible();
  await input.fill('');
  await expect(items.filter({ visible: true })).toHaveCount(9);
});

test('search in quick actions hides groups left empty', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const input = tab.locator('[data-filter="ph-groups"]'), groups = tab.locator('#ph-groups .action-group');
  await input.fill('sample');
  await expect(groups.filter({ visible: true })).toHaveCount(1);
  await expect(tab.locator('#ph-groups .action-group__item').filter({ visible: true })).toHaveText(['Collect samples', 'Stored samples']);
});

test('observation priority uses the status colours and is read out', async ({ page: tab }) => {
  await tab.goto(DOCS);
  for (const mode of ['light', 'dark', 'high-contrast']) {
    await setMode(tab, mode);
    const crit = tab.locator('#ph-observation .observation--critical .observation__prio');
    expect(await crit.evaluate((el) => getComputedStyle(el).color)).toBe(rgb(token('--color-danger-text', mode)));
    const norm = tab.locator('#ph-observation .observation--normal .observation__prio');
    expect(await norm.evaluate((el) => getComputedStyle(el).color)).toBe(rgb(token('--color-info-text', mode)));
  }
  await expect(tab.locator('#ph-observation .observation--critical .observation__prio .sr-only')).toHaveText('Critical priority');
});

test('observation text stops at three lines', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const t = tab.locator('#ph-observation .observation__text').first();
  const { h, lh } = await t.evaluate((el) => ({ h: el.clientHeight, lh: parseFloat(getComputedStyle(el).lineHeight) }));
  expect(Math.round(h / lh)).toBe(3);
});

test('at phone width the sheets open from the bottom and nothing scrolls sideways', async ({ page: tab }) => {
  await tab.setViewportSize({ width: WIDTHS.phone, height: 844 });
  await tab.goto(DOCS);
  await tab.locator('.ph-phone [data-dialog-open="ph-dlg-modules"]').click();
  const sheet = tab.locator('#ph-dlg-modules .dialog');
  await expect.poll(async () => { const b = await sheet.boundingBox(); return Math.round(b.y + b.height); }).toBe(844);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('a folded greeting cannot be reached with Tab', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const folded = tab.locator('#ph-head .home-head.is-folded');
  const bell = folded.locator('.greeting .icon-btn');
  await expect(bell).toBeHidden();
  await folded.locator('.home-head__mini a').focus();
  await tab.keyboard.press('Shift+Tab');
  expect(await bell.evaluate((b) => b === document.activeElement)).toBe(false);
});

test('the header, dock and sheets fit a narrow 320px phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 320, height: 700 });
  await tab.goto(DOCS);
  for (const sel of ['.ph-phone .home-head', '.ph-phone .quick-dock--home', '#ph-launcher', '#ph-groups']) {
    const fits = await tab.locator(sel).first().evaluate((el) => el.scrollWidth <= el.clientWidth + 1 && el.getBoundingClientRect().right <= window.innerWidth + 1);
    expect(fits, sel).toBe(true);
  }
});

test('Mobile home screen: the dock on phones, the rail from tablet up, sheets from the bottom', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-mobile-home.html'));
  const phone = tab.locator('[data-device="mobile"] .device__frame'), tablet = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(phone.locator('.quick-dock--home')).toBeVisible();
  await expect(phone.locator('.tabbar')).toBeHidden();
  await expect(tablet.locator('.quick-dock--home')).toBeHidden();
  await expect(tablet.locator('.tabbar')).toBeVisible();
  await tab.locator('.device-bar [data-view="mobile"]').click();
  await phone.locator('.quick-dock--home [aria-label="Modules"]').click();
  const sheet = phone.locator('.dialog-backdrop:not([hidden]) .dialog');
  await expect(sheet).toBeVisible();
  await expect.poll(async () => { const [s, f] = await Promise.all([sheet.boundingBox(), phone.boundingBox()]); return Math.abs((s.y + s.height) - (f.y + f.height)) < 2; }).toBe(true);
});
