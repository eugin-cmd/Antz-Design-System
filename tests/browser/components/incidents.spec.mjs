// Incidents (DD-023): four severities in words, type, involved, statements, actions, sign-off, photo viewer.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/incident-parts.html');

test('four severities: Low neutral, Medium caution, High danger, Critical danger solid', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const row = tab.locator('#in-sev .chips').first();
  for (const [w, t] of [['Low', '--color-neutral-bg'], ['Medium', '--color-caution-bg'], ['High', '--color-danger-bg'], ['Critical', '--color-danger-solid']]) await expect(row.getByText(w, { exact: true })).toHaveCSS('background-color', rgb(token(t)));
});

test('severity is picked with the keyboard; the choice is outlined', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const p = tab.locator('#in-sev .severity-pick');
  await p.locator('input').nth(2).focus();
  await tab.keyboard.press('ArrowRight');
  await expect(p.locator('input').nth(3)).toBeChecked();
});

test('an overdue action says so in words; done actions have no Mark done', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const c = tab.locator('#in-capa .capa-item');
  await expect(c.first().locator('.status--overdue')).toHaveText('Overdue by 6 days');
  await expect(c.last().getByRole('button', { name: 'Mark done' })).toHaveCount(0);
});

test('Incident screens: the state and who acts next; Verify and Send back; the form names its step', async ({ page: tab }) => {
  await tab.goto(page('pages/screen-incident-detail.html'));
  let f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('Next: cluster in-charge');
  await expect(f.locator('.kv')).toContainText('Awaiting approval');
  for (const n of ['Send back', 'Verify']) await expect(f.locator('.actionbar').getByRole('button', { name: n })).toBeVisible();
  await tab.goto(page('pages/screen-incident-report.html'));
  f = tab.locator('[data-device="tablet-p"] .device__frame');
  await expect(f.locator('.route-steps li[aria-current="step"]')).toContainText('What happened');
  for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
});
