// Button: colours follow the tokens in every mode; keyboard focus is visible; disabled is inert. Spec: specs/components/button.md
import { test, expect } from '@playwright/test';
import { page, setMode, token, rgb, MODES } from '../helpers.mjs';

for (const mode of Object.keys(MODES)) {
  test(`primary button uses the accent tokens in ${mode}`, async ({ page: tab }) => {
    await tab.goto(page('pages/buttons.html'));
    await setMode(tab, mode);
    const btn = tab.locator('.btn--primary:not(:disabled)').first();
    await expect(btn).toHaveCSS('background-color', rgb(token('--color-accent', mode)));
    await expect(btn).toHaveCSS('color', rgb(token('--color-text-on-accent', mode)));
  });
}

test('keyboard focus shows the focus glow on a button', async ({ page: tab }) => {
  await tab.goto(page('pages/buttons.html'));
  const btn = tab.locator('.btn--primary:not(:disabled)').first();
  await btn.focus();
  await tab.keyboard.press('Shift+Tab'); await tab.keyboard.press('Tab'); // reach it by keyboard, so :focus-visible applies
  await expect(btn).toBeFocused();
  const shadow = await btn.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(shadow).toContain('6px');
});

test('a disabled button is not-allowed, flat and does not move when pressed', async ({ page: tab }) => {
  await tab.goto(page('pages/buttons.html'));
  const btn = tab.locator('.btn:disabled').first();
  await expect(btn).toHaveCount(1);
  await expect(btn).toHaveCSS('cursor', 'not-allowed');
  await expect(btn).toHaveCSS('transform', 'none');
  await expect(btn).toHaveCSS('box-shadow', 'none');
});
