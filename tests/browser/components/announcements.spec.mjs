// Comments and announcements (DD-013): thread, composer, place, audience, picker group, acknowledgement, carousel, split filter.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const DOCS = page('pages/announcements-parts.html');

test('the acknowledgement only closes from its button', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await tab.getByRole('button', { name: 'Show it as people see it' }).click();
  const d = tab.locator('#an-ack-live');
  await expect(d).toBeVisible();
  await tab.keyboard.press('Escape');
  await expect(d).toBeVisible();
  await d.click({ position: { x: 5, y: 5 } });
  await expect(d).toBeVisible();
  await d.getByRole('button', { name: 'Acknowledge' }).click();
  await expect(d).toBeHidden();
});

test('the acknowledge button is the main button, never red', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#an-ack .ack .btn').first()).toHaveClass(/btn--primary/);
});

test('Select all ticks every site, a second press clears them, and the summary counts', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const g = tab.locator('#an-audience .pick-group').first();
  await expect(g.locator('summary small')).toHaveText('2 selected');
  await g.getByRole('button', { name: 'Select all' }).click();
  await expect(g.locator('summary small')).toHaveText('4 selected');
  await g.getByRole('button', { name: 'Select all' }).click();
  await expect(g.locator('summary small')).toHaveText('');
  await g.locator('input[type="checkbox"]').first().check();
  await expect(g.locator('summary small')).toHaveText('1 selected');
});

test('the carousel counter and dots follow the slides, and the arrows move one slide', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#an-carousel .carousel').first();
  await c.scrollIntoViewIfNeeded(); await c.hover();
  await expect(c.locator('.carousel__count')).toHaveText('1 / 3');
  await c.getByRole('button', { name: 'Next photo' }).click();
  await expect(c.locator('.carousel__count')).toHaveText('2 / 3');
  await expect(c.locator('.dots i').nth(1)).toHaveClass(/is-on/);
});

test('every comment has Reply and a named menu; the composer has named buttons', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const comments = tab.locator('#an-comments .comment');
  await expect(comments).toHaveCount(4);
  for (const c of await comments.all()) { await expect(c.getByRole('button', { name: 'Reply' })).toBeVisible(); await expect(c.getByRole('button', { name: /^More for / })).toBeVisible(); }
  const composer = tab.locator('#an-comments .composer');
  for (const n of ['Attach', 'Send', 'Remove photo 1']) await expect(composer.getByRole('button', { name: n })).toBeVisible();
});

test('Attach opens the attach sheet from the composer', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await tab.locator('#an-comments .composer').getByRole('button', { name: 'Attach' }).click();
  await expect(tab.locator('#an-attach')).toBeVisible();
  for (const n of ['Camera', 'Gallery', 'Document', 'Audio', 'Location']) await expect(tab.locator('#an-attach').getByRole('button', { name: n })).toBeVisible();
});

test('nothing on the page scrolls sideways on a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  await tab.goto(DOCS);
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test('Pop-up announcement screen: open on load, Escape does not close it, Acknowledge does', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-announcement-popup.html'));
  await tab.locator('.device-bar [data-view="mobile"]').click();
  const d = tab.locator('[data-device="mobile"] .dialog-backdrop');
  await expect(d).toBeVisible();
  await tab.keyboard.press('Escape');
  await expect(d).toBeVisible();
  await d.getByRole('button', { name: 'Acknowledge' }).click();
  await expect(d).toBeHidden();
});

test('New announcement and Announcement screens fit a phone and keep their actions at the foot', async ({ page: tab }) => {
  for (const s of ['screen-announcement-create', 'screen-announcement-details']) {
    await tab.goto(page(`pages/${s}.html`));
    const f = tab.locator('[data-device="mobile"] .device__frame');
    expect(await f.evaluate((x) => x.scrollWidth <= x.clientWidth + 1), s).toBe(true);
  }
  await tab.goto(page('pages/screen-announcement-details.html'));
  await expect(tab.locator('[data-device="mobile"] .composer').getByRole('button', { name: 'Send' })).toBeVisible();
});

test('a contain carousel keeps a 4:3 frame and shows photos whole', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const t = tab.locator('#an-carousel .carousel--contain .carousel__track');
  const r = await t.evaluate((e) => e.clientWidth / e.clientHeight);
  expect(Math.abs(r - 4 / 3)).toBeLessThan(0.02);
  await expect(t.locator('img').first()).toHaveCSS('object-fit', 'contain');
});

test('carousel counter and dots sit on the photo, over the fade', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#an-carousel .carousel').first();
  const [track, dots] = await Promise.all([c.locator('.carousel__track').boundingBox(), c.locator('.dots').boundingBox()]);
  expect(dots.y + dots.height).toBeLessThanOrEqual(track.y + track.height);
  expect(await c.evaluate((e) => getComputedStyle(e, '::after').backgroundImage)).toContain('gradient');
});

test('the audience summary reads as one link with its counts', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#an-audience .audience-summary')).toHaveText(/Announcement sent to\s*Sites 4\s*Roles 4\s*Users 256/);
});

test('a large photo never makes a carousel wider than its container', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 320, height: 700 });
  await tab.goto(DOCS);
  for (const c of await tab.locator('#an-carousel .carousel').all()) {
    expect(await c.evaluate((e) => e.getBoundingClientRect().right <= window.innerWidth + 1)).toBe(true);
  }
  expect(await tab.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
