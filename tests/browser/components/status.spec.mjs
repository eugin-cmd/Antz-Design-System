// Status badge. Spec draft: specs/components/status-badge.md
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

test('KNOWN ISSUE: the live dot stops blinking under reduced motion', async ({ browser }) => {
  // --duration-pulse is not reset by tokens.css under prefers-reduced-motion, so the dot keeps blinking.
  // Marked as expected to fail until fixed.
  test.fail();
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const tab = await ctx.newPage();
  await tab.goto(page('pages/badges.html'));
  const dot = tab.locator('.status--live').first();
  const running = await dot.evaluate((el) => getComputedStyle(el, '::before').animationName !== 'none' && parseFloat(getComputedStyle(el, '::before').animationDuration) > 0);
  expect(running).toBe(false);
  await ctx.close();
});
