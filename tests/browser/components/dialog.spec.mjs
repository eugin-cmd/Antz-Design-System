// Modal dialog (components.js): opens from its trigger, keeps Tab inside, closes on Escape and returns focus.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

test('quick add dialog traps focus and returns it on Escape', async ({ page: tab }) => {
  await tab.goto(page('pages/quick-add.html'));
  const trigger = tab.locator('[data-dialog-open="doc-quick-add"]').first();
  const dialog = tab.locator('#doc-quick-add');
  await trigger.focus();
  await tab.keyboard.press('Enter');
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 25; i++) {
    await tab.keyboard.press('Tab');
    expect(await dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
  }
  await tab.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});
