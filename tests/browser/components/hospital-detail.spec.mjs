// Hospital detail (DD-019): section tabs, monitoring card, time grid, note editor, prognosis words.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/hospital-detail-parts.html');

test('section tabs scroll inside their strip and never widen the page on a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 360, height: 800 });
  await tab.goto(DOCS);
  const strip = tab.locator('#hd-tabs .segmented--scroll');
  expect(await strip.evaluate((e) => e.scrollWidth > e.clientWidth)).toBe(true);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('an overdue monitoring card says Overdue in words, in the overdue colour', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const s = tab.locator('#hd-monitor .monitor--overdue .monitor__schedule');
  await expect(s).toContainText('Overdue');
  await expect(s).toHaveCSS('color', rgb(token('--color-state-overdue-text')));
});

test('monitoring cards: a text parameter shows its note; a new one shows an empty state', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#hd-monitor .monitor__note')).toContainText('Alert and calm');
  await expect(tab.locator('#hd-monitor .empty')).toContainText('No readings yet');
});

test('time grid: the first column stays put; dose states carry a word and their colour', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 800 });
  await tab.goto(DOCS);
  const g = tab.locator('#hd-grid .time-grid').first();
  const th = g.locator('tbody th').first();
  const x0 = (await th.boundingBox()).x;
  await g.evaluate((e) => { e.scrollLeft = 200; });
  expect(Math.abs((await th.boundingBox()).x - x0)).toBeLessThan(1);
  await expect(g.locator('.slot--missed').first()).toHaveText('Missed');
  await expect(g.locator('.slot--missed').first()).toHaveCSS('background-color', rgb(token('--color-state-overdue-bg')));
});

test('note editor: Bold applies to the selected text and shows as pressed', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const ed = tab.locator('#hd-note .note-editor');
  const body = ed.locator('.note-editor__body');
  await body.evaluate((e) => { e.innerHTML = '<p>plain words</p>'; });
  await body.click();
  await tab.keyboard.press('ControlOrMeta+a');
  await ed.getByRole('button', { name: 'Bold' }).click();
  await expect(body.locator('b, strong')).toHaveCount(1);
  await expect(ed.getByRole('button', { name: 'Bold' })).toHaveAttribute('aria-pressed', 'true');
});

test('prognosis is a word, never a colour; resolved rows are not struck through', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const w = tab.locator('#hd-findings .finding__word').first();
  await expect(w).toHaveText(/^Prognosis (favourable|guarded|doubtful|poor|grave)$/);
  await expect(w).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const r = tab.locator('#hd-findings .finding--resolved .finding__text');
  expect(await r.evaluate((e) => getComputedStyle(e).textDecorationLine)).toBe('none');
});

test('Patient monitoring screen: the Monitoring tab is chosen; Add note opens the editor', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-hospital-monitoring.html'));
  const f = tab.locator('[data-device="tablet-l"] .device__frame');
  await expect(f.getByRole('tab', { name: 'Monitoring', selected: true })).toBeVisible();
  await f.getByRole('button', { name: 'Add note' }).click();
  await expect(f.locator('.note-editor')).toBeVisible();
  const m = tab.locator('[data-device="mobile"] .device__frame');
  expect(await m.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
