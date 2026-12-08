// React components (packages/react): behaviour, accessibility and parity with the CSS components.
// Uses the bundled playground; rebuild it with: cd packages/react && npm run playground
import { test, expect } from '@playwright/test';
import { page, setMode, token, rgb } from '../helpers.mjs';

const PG = page('packages/react/playground/index.html');
test.beforeEach(async ({ page: tab }) => { await tab.goto(PG); await expect(tab.locator('#button')).toBeVisible(); });

test('button: clicks, primary colours, disabled and loading', async ({ page: tab }) => {
  const approve = tab.getByRole('button', { name: 'Approve' });
  await approve.click(); await approve.click();
  await expect(tab.getByTestId('clicks')).toHaveText('2');
  await tab.mouse.move(0, 0); // off the button, so the resting colour is read, not the hover colour
  await expect(approve).toHaveCSS('background-color', rgb(token('--color-accent')));
  await expect(tab.getByRole('button', { name: 'Disabled' })).toBeDisabled();
  const save = tab.getByTestId('save');
  await save.click();
  await expect(save).toHaveAttribute('aria-busy', 'true');
  await expect(save).toHaveClass(/is-loading/);
});

test('icon button: every one has an accessible name; the dot is announced in the name', async ({ page: tab }) => {
  const names = await tab.locator('#icon-button button').evaluateAll((bs) => bs.map((b) => b.getAttribute('aria-label')));
  expect(names.every(Boolean)).toBe(true);
  await expect(tab.getByRole('button', { name: 'Notifications, 3 new' }).locator('.icon-btn__dot')).toHaveCount(1);
});

test('text field: label, required mark, hint, and an error that is linked and announced', async ({ page: tab }) => {
  const weight = tab.getByLabel('Weight (kg)');
  await expect(weight).toHaveAttribute('required', '');
  await expect(weight).toHaveAttribute('aria-describedby', /hint/);
  await weight.fill('abc');
  await expect(weight).toHaveAttribute('aria-invalid', 'true');
  const errId = await weight.getAttribute('aria-describedby');
  await expect(tab.locator(`[id="${errId}"]`)).toHaveText(/Enter a weight in kg/);
  await weight.fill('42.5');
  await expect(weight).not.toHaveAttribute('aria-invalid', 'true');
  await expect(tab.getByRole('button', { name: 'Scan a tag' })).toBeVisible();
});

test('search field: typing, clearing with the button, focus returns to the field', async ({ page: tab }) => {
  const s = tab.getByRole('searchbox', { name: 'Search animals' });
  await s.fill('Sita');
  await expect(tab.getByTestId('search-value')).toHaveText('Sita');
  await tab.getByRole('button', { name: 'Clear search' }).first().click();
  await expect(tab.getByTestId('search-value')).toHaveText('(empty)');
  await expect(s).toBeFocused();
});

test('segmented control: tabs move with arrow keys, Home and End; buttons use aria-pressed', async ({ page: tab }) => {
  const list = tab.getByRole('tablist', { name: 'Requests' });
  await list.getByRole('tab', { name: /Pending/ }).focus();
  await tab.keyboard.press('ArrowRight');
  await expect(tab.getByTestId('tab-value')).toHaveText('shipped');
  await expect(list.getByRole('tab', { name: 'Shipped' })).toBeFocused();
  await expect(list.getByRole('tab', { name: 'Shipped' })).toHaveAttribute('aria-selected', 'true');
  await tab.keyboard.press('End');
  await expect(tab.getByTestId('tab-value')).toHaveText('disputes');
  await tab.keyboard.press('ArrowRight');
  await expect(tab.getByTestId('tab-value')).toHaveText('pending');
  const period = tab.getByRole('group', { name: 'Period' });
  await period.getByRole('button', { name: '30D' }).click();
  await expect(period.getByRole('button', { name: '30D' })).toHaveAttribute('aria-pressed', 'true');
  await expect(tab.getByTestId('period-value')).toHaveText('30d');
});

for (const mode of ['light', 'dark', 'high-contrast']) {
  test(`status badge: every workflow state uses its tokens in ${mode}`, async ({ page: tab }) => {
    await setMode(tab, mode);
    for (const s of ['draft', 'submitted', 'in-progress', 'on-hold', 'awaiting-review', 'approved', 'completed', 'overdue', 'rejected', 'cancelled', 'received', 'not-received', 'discrepancy', 'unverified']) {
      const b = tab.locator(`#status .status--icon.status--${s}`).first();
      await expect(b).toHaveCSS('background-color', rgb(token(`--color-state-${s}-bg`, mode)));
      await expect(b).toHaveCSS('color', rgb(token(`--color-state-${s}-text`, mode)));
    }
  });
}

test('chip: toggles aria-pressed', async ({ page: tab }) => {
  const lab = tab.locator('#chip').getByRole('button', { name: 'Lab' });
  await expect(lab).toHaveAttribute('aria-pressed', 'false');
  await lab.click();
  await expect(lab).toHaveAttribute('aria-pressed', 'true');
});

test('tag chip: priority and privacy are in the accessible name', async ({ page: tab }) => {
  // Chrome joins the screen-reader-only text with a space ("Quarantine , critical priority"), exactly as for the CSS version.
  await expect(tab.getByRole('button', { name: /^Quarantine\s*, critical priority$/ })).toBeVisible();
  await expect(tab.getByRole('button', { name: /^Check weight\s*, private tag, critical priority$/ })).toBeVisible();
});

// Parity: the React component draws exactly what the CSS component draws on the docs page.
const PARITY = [
  ['buttons', '.btn.btn--primary:not(:disabled)', '#button .btn.btn--primary'],
  ['badges', '.status.status--icon.status--awaiting-review', '#status .status--icon.status--awaiting-review'],
  ['tag-chips', '.tag-chip.tag-chip--high', '#tag-chip .tag-chip--high'],
  ['chips-and-tabs', '.chip[aria-pressed="true"]', '#chip .chip[aria-pressed="true"]'],
];
const PROPS = ['background-color', 'color', 'border-radius', 'height', 'font-size', 'font-weight', 'padding-left', 'padding-right', 'box-shadow'];
for (const [docs, docsSel, reactSel] of PARITY) {
  test(`parity with the CSS component: ${reactSel}`, async ({ page: tab, browser }) => {
    const styles = (loc) => loc.evaluate((el, props) => { const s = getComputedStyle(el); return Object.fromEntries(props.map((p) => [p, s.getPropertyValue(p)])); }, PROPS);
    const reactStyles = await styles(tab.locator(reactSel).first());
    const other = await browser.newPage(); await other.goto(page(`pages/${docs}.html`));
    const docsStyles = await styles(other.locator(docsSel).first());
    await other.close();
    expect(reactStyles).toEqual(docsStyles);
  });
}

test('the playground never scrolls sideways on a phone', async ({ page: tab }) => {
  await tab.setViewportSize({ width: 390, height: 844 });
  expect(await tab.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
});

test('React solid badges match the CSS solid badges (RFC-007)', async ({ page: tab, browser }) => {
  await tab.goto(page('packages/react/playground/index.html'));
  const other = await browser.newPage(); await other.goto(page('pages/badges.html'));
  for (const s of ['received', 'in-progress', 'not-received', 'rejected']) {
    const mine = tab.locator(`[data-status="solid"] .status--${s}`);
    const theirs = other.locator(`.status--solid.status--${s}`).first();
    await expect(mine).toHaveClass(/status--solid/);
    for (const prop of ['background-color', 'color']) expect(await mine.evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop)).toBe(await theirs.evaluate((e, p) => getComputedStyle(e).getPropertyValue(p), prop));
  }
  await other.close();
});

test('side nav: the current page is marked by the component and matches the CSS side nav; it follows navigation', async ({ page: tab }) => {
  const nav = tab.getByRole('navigation', { name: 'Main', exact: true });
  const current = nav.locator('.sidenav__item[aria-current="page"]');
  await expect(current).toHaveCount(1);
  await expect(current).toHaveText('Dashboard');
  await expect(current).toHaveCSS('background-color', rgb(token('--color-accent-soft')));
  await expect(current).toHaveCSS('color', rgb(token('--color-accent-text')));
  await expect(nav.locator('.count--danger')).toHaveText('1');
  await expect(nav.locator('.sidenav__sep')).toHaveCount(1);
  await nav.getByRole('link', { name: 'Species management' }).click();
  await expect(tab.getByTestId('nav-value')).toHaveText('#species');
  await expect(nav.locator('[aria-current="page"]')).toHaveText('Species management');
  // the same markup as the documented CSS component
  const html = await nav.evaluate((el) => [el.className, ...[...el.children].map((c) => c.tagName + '.' + c.className)].join(' '));
  expect(html).toBe('sidenav A.sidenav__item A.sidenav__item A.sidenav__item DIV.sidenav__sep A.sidenav__item');
  const deep = tab.getByRole('navigation', { name: 'Main, deep green' });
  await expect(deep).toHaveClass(/sidenav--deep/);
  await expect(deep.locator('.sidenav__brand')).toHaveText('ANTZ');
});
