// Status badge and workflow states. Spec draft: specs/components/status-badge.md; states: RFC-006.
import { test, expect } from '@playwright/test';
import { page, setMode, token, rgb, MODES } from '../helpers.mjs';

const STATES = ['draft', 'submitted', 'in-progress', 'on-hold', 'awaiting-review', 'approved', 'completed', 'overdue', 'rejected', 'cancelled', 'received', 'not-received', 'discrepancy', 'unverified'];

test('the live dot stops blinking under reduced motion', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const tab = await ctx.newPage();
  await tab.goto(page('pages/badges.html'));
  const name = await tab.locator('.status--live').first().evaluate((el) => getComputedStyle(el, '::before').animationName);
  expect(name).toBe('none');
  await ctx.close();
});

test('the live dot still blinks when motion is allowed', async ({ page: tab }) => {
  await tab.goto(page('pages/badges.html'));
  const name = await tab.locator('.status--live').first().evaluate((el) => getComputedStyle(el, '::before').animationName);
  expect(name).toBe('ds-blink');
});

for (const mode of Object.keys(MODES)) {
  test(`every workflow state uses its state tokens in ${mode}`, async ({ page: tab }) => {
    await tab.goto(page('pages/badges.html'));
    await setMode(tab, mode);
    for (const s of STATES) {
      const badge = tab.locator(`.status--icon.status--${s}`).first();
      await expect(badge).toHaveCSS('background-color', rgb(token(`--color-state-${s}-bg`, mode)));
      await expect(badge).toHaveCSS('color', rgb(token(`--color-state-${s}-text`, mode)));
    }
  });
}

test('the icon version shows the icon instead of the dot, and keeps its word', async ({ page: tab }) => {
  await tab.goto(page('pages/badges.html'));
  const badge = tab.locator('.status--icon.status--awaiting-review').first();
  expect(await badge.evaluate((el) => getComputedStyle(el, '::before').display)).toBe('none');
  await expect(badge.locator('svg.icon')).toBeVisible();
  await expect(badge).toHaveText('Awaiting review');
});

for (const mode of Object.keys(MODES)) {
  test(`solid sample states use their solid state tokens in ${mode} (RFC-007)`, async ({ page: tab }) => {
    await tab.goto(page('pages/badges.html'));
    await setMode(tab, mode);
    for (const s of ['received', 'in-progress', 'not-received', 'rejected']) {
      const badge = tab.locator(`.status--solid.status--${s}`).first();
      await expect(badge).toHaveCSS('background-color', rgb(token(`--color-state-${s}-solid`, mode)));
      await expect(badge).toHaveCSS('color', rgb(token(`--color-state-${s}-on-solid`, mode)));
    }
  });
}

test('in progress is amber and awaiting review is blue (RFC-007)', async ({ page: tab }) => {
  await tab.goto(page('pages/badges.html'));
  await expect(tab.locator('.status--in-progress:not(.status--solid)').first()).toHaveCSS('background-color', rgb(token('--color-caution-bg')));
  await expect(tab.locator('.status--awaiting-review').first()).toHaveCSS('background-color', rgb(token('--color-info-bg')));
});
