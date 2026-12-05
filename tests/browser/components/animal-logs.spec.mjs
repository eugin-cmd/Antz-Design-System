// Animal logs (DD-030): session card, reading summary, reading log, average line and range columns.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const DOCS = page('pages/animal-logs.html');

test('session ratings read as numbers and an unrated session says Not rated', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const cards = tab.locator('#lg-session .session-card');
  await expect(cards.first().locator('.rating-show').first()).toHaveAttribute('aria-label', 'Session, 4 of 5');
  await expect(cards.nth(1).locator('.rating-show').first()).toContainText('Not rated');
});

test('the reading summary says its change in words and lists previous, average, lowest, highest', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const s = tab.locator('#lg-summary .reading-summary').first();
  await expect(s.locator('.delta')).toHaveText('↑ 0.4 kg since last');
  await expect(s.locator('.stat-group small')).toHaveText(['previous', 'average', 'lowest', 'highest']);
});

test('the reading log shows each date once and its note opens', async ({ page: tab }) => {
  await tab.goto(DOCS);
  const log = tab.locator('#lg-log .activity--log');
  await expect(log.locator('.activity__date')).toHaveCount(3);
  const note = log.locator('details').first();
  await note.locator('summary').click();
  await expect(note.locator('p')).toBeVisible();
});

test('the average line sits at the average and range columns float off the baseline', async ({ page: tab }) => {
  await tab.goto(DOCS);
  await tab.locator('#lg-charts').scrollIntoViewIfNeeded();
  await expect(tab.locator('#lg-charts .chart-legend')).toContainText('7-day average');
  const lifted = await tab.locator('#lg-charts .colchart--range .colchart__plot i').first().evaluate((i) => {
    const p = i.parentElement.getBoundingClientRect(), r = i.getBoundingClientRect();
    return p.bottom - r.bottom;
  });
  expect(lifted).toBeGreaterThan(10);
});

test('Training and Assessment history screens: nothing widens a phone', async ({ page: tab }) => {
  for (const s of ['screen-training', 'screen-animal-assessment']) {
    await tab.goto(page(`pages/${s}.html`));
    for (const d of ['mobile', 'tablet-p']) expect(await tab.locator(`[data-device="${d}"] .device__frame`).evaluate((x) => x.scrollWidth <= x.clientWidth + 1)).toBe(true);
  }
  await expect(tab.locator('[data-device="tablet-p"] .device__frame .reading-summary .delta')).toHaveText('↑ 0.4 kg since last');
});
