// Charts (DD-033, TD-006): the real React chart components on the docs pages. Colours come from the chart tokens,
// every chart has a Table view, legends only for two or more series, Other after seven, statuses in words.
import { test, expect } from '@playwright/test';
import { page } from '../helpers.mjs';

const PAGES = ['charts', 'chart-bars', 'chart-lines', 'chart-parts', 'chart-scatter', 'chart-distribution', 'chart-flow', 'chart-calendar', 'chart-populations', 'chart-whole', 'chart-profiles'];
const ready = async (tab, slug) => {
  await tab.goto(page(`pages/${slug}.html`));
  await expect.poll(() => tab.evaluate(() => [...document.querySelectorAll('[data-chart]')].every((c) => c.querySelector('svg')))).toBe(true);
};
const token = (tab, name) => tab.evaluate((n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim().toUpperCase(), name);
const fill = (loc) => loc.evaluate((el) => (el.getAttribute('fill') || getComputedStyle(el).fill).toUpperCase());

for (const slug of PAGES) {
  test(`${slug}: every chart renders, none fails, nothing widens a phone`, async ({ page: tab }) => {
    await tab.setViewportSize({ width: 390, height: 844 });
    await ready(tab, slug);
    await expect(tab.locator('[data-chart][role=alert]')).toHaveCount(0);
    expect(await tab.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  });
}

test('series colours come from the chart tokens, and switch to the dark steps in dark mode', async ({ page: tab }) => {
  await ready(tab, 'chart-bars');
  const grouped = tab.locator('#cb-group [data-chart]');
  const bars = grouped.locator('rect.MuiBarChart-element');
  expect(await fill(bars.first())).toBe(await token(tab, '--color-chart-series-1'));
  expect(await fill(bars.last())).toBe(await token(tab, '--color-chart-series-2'));
  await tab.evaluate(() => document.documentElement.setAttribute('data-theme', 'dark'));
  await expect.poll(async () => fill(grouped.locator('rect.MuiBarChart-element').last())).toBe(await token(tab, '--color-chart-series-2'));
  expect(await token(tab, '--color-chart-series-2')).not.toBe('#F65F3E'); // dark coral is a different step
});

test('the Table view shows the same numbers and hides the plot', async ({ page: tab }) => {
  await ready(tab, 'chart-bars');
  const c = tab.locator('#cb-group [data-chart]');
  await c.getByRole('button', { name: 'Table' }).click();
  const table = c.getByRole('region', { name: 'Feed prepared and eaten: table' });
  await expect(table.locator('thead th')).toHaveText(['Category', 'Prepared', 'Eaten']);
  await expect(table.locator('tbody tr').first()).toContainText('412 kg');
  await expect(c.locator('.chart__body')).toBeHidden();
  await c.getByRole('button', { name: 'Chart' }).click();
  await expect(c.locator('.chart__body')).toBeVisible();
});

test('a legend appears for two or more series, not for one', async ({ page: tab }) => {
  await ready(tab, 'chart-bars');
  await expect(tab.locator('#cb-col .chart__legend')).toHaveCount(0);
  await expect(tab.locator('#cb-group .chart__legend li')).toHaveText(['Prepared', 'Eaten']);
});

test('the donut names seven parts and folds the rest into Other', async ({ page: tab }) => {
  await ready(tab, 'chart-parts');
  const items = tab.locator('#cp-donut .chart__legend li');
  await expect(items).toHaveCount(8);
  await expect(items.last()).toHaveText(/^Other · 3/);
  await expect(tab.locator('#cp-donut .chart__donut-total')).toContainText('140');
});

test('the gauge says its status in words beside the colour', async ({ page: tab }) => {
  await ready(tab, 'chart-parts');
  const g = tab.locator('#cp-gauge [data-chart]').first();
  await expect(g.locator('.status')).toHaveText('Watch');
  expect(await g.locator('.MuiGauge-valueArc').evaluate((el) => getComputedStyle(el).fill)).toBe(await g.locator('.MuiGauge-valueArc').evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--color-signal-caution').trim()).then((hex) => `rgb(${parseInt(hex.slice(1, 3), 16)}, ${parseInt(hex.slice(3, 5), 16)}, ${parseInt(hex.slice(5, 7), 16)})`));
});

test('sparklines say their trend in words; line legends show the series colour', async ({ page: tab }) => {
  await ready(tab, 'chart-parts');
  await expect(tab.getByRole('img', { name: 'Admissions, last six months, rising' })).toBeVisible();
  await ready(tab, 'chart-lines');
  const swatch = tab.locator('#cl-multi .chart__legend li i').first();
  expect(await swatch.evaluate((el) => getComputedStyle(el).borderTopColor)).not.toBe(await swatch.evaluate((el) => getComputedStyle(el.closest('.chart')).color));
});

test('stacked areas paint the exact series colours (no brightening)', async ({ page: tab }) => {
  await ready(tab, 'chart-lines');
  const areas = tab.locator('#cl-area path.MuiLineChart-area');
  await expect(areas).toHaveCount(3);
  for (const a of await areas.all()) expect(await a.evaluate((el) => getComputedStyle(el).filter)).toBe('none');
});

// ── Batch 2: lollipop, bullet, histogram, box plot, bubble, funnel, waterfall, calendar, pyramid, survivorship ──
const tableOf = async (tab, sel) => { const c = tab.locator(sel); await c.getByRole('button', { name: 'Table' }).click(); return c.locator('.chart__table'); };

test('lollipop ranks biggest first; bullet draws a target per measure', async ({ page: tab }) => {
  await ready(tab, 'chart-bars');
  const t = await tableOf(tab, '#cb-lolli [data-chart]');
  await expect(t.locator('tbody th').first()).toHaveText('Prabhas (leopard)');
  await expect(t.locator('tbody td').first()).toHaveText('24 sessions');
  const bullet = await tableOf(tab, '#cb-bullet [data-chart]');
  await expect(bullet.locator('tbody tr')).toHaveCount(4);
  await expect(bullet.locator('tbody tr').first()).toContainText('92%');
});

test('custom chart marks take keyboard focus and show their values', async ({ page: tab }) => {
  await ready(tab, 'chart-bars');
  await tab.locator('#cb-lolli .chart-svg__mark').first().focus();
  await expect(tab.locator('#cb-lolli .chart-tip')).toContainText('Prabhas (leopard)');
  await expect(tab.locator('#cb-lolli .chart-tip')).toContainText('24 sessions');
});

test('histogram counts every record; box plot shows quartiles and outliers', async ({ page: tab }) => {
  await ready(tab, 'chart-distribution');
  await expect(tab.locator('#cd-hist .chart__note')).toHaveText(/^180 animals; each column is 0.5 wide/);
  const h = await tableOf(tab, '#cd-hist [data-chart]');
  const counts = await h.locator('tbody td').allTextContents();
  expect(counts.reduce((a, b) => a + Number(b), 0)).toBe(180);
  await expect(tab.locator('#cd-box circle')).not.toHaveCount(0); // outliers
  const b = await tableOf(tab, '#cd-box [data-chart]');
  await expect(b.locator('thead th')).toHaveText(['Group', 'Count', 'Lowest', 'Lower quarter', 'Median', 'Upper quarter', 'Highest']);
});

test('funnel says the share carried on; waterfall shows every step and ends on the total', async ({ page: tab }) => {
  await ready(tab, 'chart-flow');
  await expect(tab.locator('#cf-funnel svg')).toContainText('86% carried on');
  await expect(tab.locator('#cf-water .MuiChartsAxis-tickLabel')).toContainText(['Budget', 'Meat price rise', 'New tiger', 'Produce from farm', 'Fewer browse days', 'Spend']);
  const w = await tableOf(tab, '#cf-water [data-chart]');
  await expect(w.locator('tbody tr').last()).toHaveText(/Spend.*4\.7 lakh/);
  await expect(w.locator('tbody tr').nth(3)).toContainText('−0.5 lakh');
});

test('calendar heatmap has a cell per day, a less-to-more scale, and day values on focus', async ({ page: tab }) => {
  await ready(tab, 'chart-calendar');
  await expect(tab.locator('#cc-heat rect.chart-svg__mark')).toHaveCount(183);
  await expect(tab.locator('#cc-heat .chart__scale')).toContainText('Less');
  await tab.locator('#cc-heat rect.chart-svg__mark').first().focus();
  await expect(tab.locator('#cc-heat .chart-tip')).toContainText(/1 Jun,? 2026/);
});

test('population pyramid puts the oldest band on top; survivorship marks the half-way line', async ({ page: tab }) => {
  await ready(tab, 'chart-populations');
  const labels = await tab.locator('#ca-pyramid .MuiChartsAxis-directionY .MuiChartsAxis-tickLabel').allTextContents();
  expect(labels[0]).toBe('17+');
  const t = await tableOf(tab, '#ca-pyramid [data-chart]');
  await expect(t.locator('tbody tr').first()).toHaveText(/0–1\s*9\s*10\s*19/);
  await expect(tab.locator('#ca-surv svg')).toContainText('Half still alive');
});

test('bubble sizes the dot area by the third measure and lists every record', async ({ page: tab }) => {
  await ready(tab, 'chart-scatter');
  await expect(tab.locator('#cs-bubble circle.chart-svg__mark')).toHaveCount(8);
  const t = await tableOf(tab, '#cs-bubble [data-chart]');
  await expect(t.locator('tbody tr')).toHaveCount(8);
  await expect(tab.locator('#cs-bubble .chart__note')).toHaveText('Dot area shows visitors a day.');
});

// ── Batch 3: treemap, waffle, Sankey, timeline, punch card, radar, small multiples ──
test('treemap folds past seven into Other and picks a readable label ink per tile', async ({ page: tab }) => {
  await ready(tab, 'chart-whole');
  await expect(tab.locator('#cw-tree .chart__legend li').last()).toHaveText('Other · 3%');
  for (const t of await tab.locator('#cw-tree text.chart-svg__label').all()) {
    const [ink, fill] = await t.evaluate((el) => [el.getAttribute('fill'), el.parentElement.querySelector('rect').getAttribute('fill')]);
    expect(['#0E1512', '#FFFFFF']).toContain(ink);
    expect(fill).toBeTruthy();
  }
});

test('waffle has exactly a hundred squares that match the shares', async ({ page: tab }) => {
  await ready(tab, 'chart-whole');
  await expect(tab.locator('#cw-waffle rect.chart-svg__mark')).toHaveCount(100);
  const t = await tableOf(tab, '#cw-waffle [data-chart]');
  const squares = (await t.locator('tbody tr td:last-child').allTextContents()).map(Number);
  expect(squares.reduce((a, b) => a + b, 0)).toBe(100);
});

test('Sankey colours only flows leaving a coloured node, and lists every flow', async ({ page: tab }) => {
  await ready(tab, 'chart-flow');
  const links = tab.locator('#cf-sankey path.chart-sankey__link');
  await expect(links).toHaveCount(9);
  const slots = await links.evaluateAll((ls) => ls.map((l) => l.getAttribute('data-slot')));
  expect(slots.filter((s) => s === 'other')).toHaveLength(4); // the four flows out of quarantine and hospital
  const t = await tableOf(tab, '#cf-sankey [data-chart]');
  await expect(t.locator('tbody tr')).toHaveCount(9);
});

test('timeline draws spans, milestones and today; punch card notes its biggest dot', async ({ page: tab }) => {
  await ready(tab, 'chart-calendar');
  await expect(tab.locator('#cc-timeline svg')).toContainText('Today');
  const t = await tableOf(tab, '#cc-timeline [data-chart]');
  await expect(t.locator('tbody tr').filter({ hasText: 'Milestone' })).toHaveCount(2);
  await expect(tab.locator('#cc-punch .chart__note')).toContainText('the biggest dot is 95 hundred');
});

test('radar shows each profile with a legend; small multiples share one scale', async ({ page: tab }) => {
  await ready(tab, 'chart-profiles');
  await expect(tab.locator('#cr-radar .chart__legend li')).toHaveText(['October', 'November']);
  await expect(tab.locator('#cr-radar .MuiRadarChart-gridStripe').first()).toHaveCSS('fill', 'none');
  await expect(tab.locator('#cr-multiples .chart-multiples__panel')).toHaveCount(6);
  await expect(tab.locator('#cr-multiples .chart__note')).toHaveText('Every panel uses the same scale, 66 to 88 kg.');
});

test('under reduced motion, chart parts do not animate', async ({ page: tab }) => {
  await tab.emulateMedia({ reducedMotion: 'reduce' });
  await ready(tab, 'chart-bars');
  const t = await tab.locator('#cb-col rect.MuiBarChart-element').first().evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(t.split(',').every((d) => parseFloat(d) === 0)).toBe(true);
});
