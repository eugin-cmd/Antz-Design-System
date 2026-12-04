// Questionnaires (DD-027): outcomes in words, inline fix, answer rules, score band, schedules, permissions.
import { test, expect } from '@playwright/test';
import { page, token, rgb } from '../helpers.mjs';

const DOCS = page('pages/questionnaire-parts.html');

test('the chosen answer says its outcome; Fix uses the rejected colours and opens the fix task', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const q = tab.locator('#gr-question .question').first();
  const no = q.getByRole('radio', { name: 'No · Fix' });
  await expect(no).toHaveText('No · Fix');
  await expect(no).toHaveCSS('background-color', rgb(token('--color-state-rejected-bg')));
  await expect(q.locator('.question__fix')).toContainText('Fix task');
  await expect(q.locator('.question__error')).toHaveText('Photo required');
});

test('answers are a radio group: picking one unpicks the others', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const q = tab.locator('#gr-question .question').nth(2);
  await q.getByRole('radio', { name: 'Clean', exact: true }).click();
  await expect(q.getByRole('radio', { name: 'Clean', exact: true })).toHaveAttribute('aria-checked', 'true');
  await expect(q.getByRole('radio', { name: 'Needs cleaning · Flag' })).toHaveAttribute('aria-checked', 'false');
});

test('the score band is a word; the ring takes the band colour', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#gr-score .score--caution')).toContainText('Needs attention');
  await expect(tab.locator('#gr-score .score--caution .ring')).toHaveAttribute('aria-label', '75%, Needs attention');
});

test('a paused schedule says Paused; permissions name every switch; phones get cards', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await expect(tab.locator('#gr-schedule .schedule-row.is-paused')).toContainText('Paused');
  await expect(tab.getByRole('checkbox', { name: 'Vets: Build' })).toBeChecked();
  await tab.goto(page('pages/screen-audit-run.html'));
  const f = tab.locator('[data-device="mobile"] .device__frame');
  expect(await f.evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
  await tab.goto(page('pages/screen-audit-result.html'));
  await expect(tab.locator('[data-device="tablet-p"] .device__frame .score')).toContainText('Needs attention');
});
