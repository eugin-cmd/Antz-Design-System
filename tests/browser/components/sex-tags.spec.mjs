// Sex tags (DD-035): female pink and male blue with dark letters; mortality stays deep red with a white letter in every mode.
import { test, expect } from '@playwright/test';
import { page, token, setMode } from '../helpers.mjs';

const rgb = (hex) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;
const css = (loc, prop) => loc.evaluate((el, p) => getComputedStyle(el)[p], prop);
const CARD = '.animal-card[data-state="compact"]';
const MALE = `${CARD} .sex-tag:not([class*="sex-tag--"])`;

for (const mode of ['light', 'dark', 'high-contrast']) {
  test(`on the animal card, female is pink and male is blue with dark letters · ${mode}`, async ({ page: tab }) => {
    await tab.goto(page('pages/animal-card.html'));
    await setMode(tab, mode);
    const f = tab.locator(`${CARD} .sex-tag--f`).first(), m = tab.locator(MALE).first();
    expect(await css(f, 'backgroundColor')).toBe(rgb(token('--color-sex-female-solid', mode)));
    expect(await css(f, 'color')).toBe(rgb(token('--color-sex-female-on-solid', mode)));
    expect(await css(m, 'backgroundColor')).toBe(rgb(token('--color-sex-male-solid', mode)));
    expect(await css(m, 'color')).toBe(rgb(token('--color-sex-male-on-solid', mode)));
  });

  test(`the mortality tag is deep red with a white letter, never pink · ${mode}`, async ({ page: tab }) => {
    await tab.goto(page('pages/animal-card.html'));
    await setMode(tab, mode);
    const dead = tab.locator('.animal-card .sex-tag--mortality').first();
    expect(await css(dead, 'backgroundColor')).toBe('rgb(189, 5, 56)');
    expect(await css(dead, 'color')).toBe('rgb(255, 255, 255)');
    expect(await css(dead, 'backgroundColor')).not.toBe(await css(tab.locator(`${CARD} .sex-tag--f`).first(), 'backgroundColor'));
  });
}

test('the pink and blue are the same in light and dark (they sit on photos), and the other tags keep their colours', async ({ page: tab }) => {
  expect(token('--color-sex-female-solid', 'light')).toBe('#F99196');
  expect(token('--color-sex-female-solid', 'dark')).toBe('#F99196');
  expect(token('--color-sex-male-solid', 'light')).toBe('#8DD1E8');
  expect(token('--color-sex-male-solid', 'dark')).toBe('#8DD1E8');
  await tab.goto(page('pages/animal-card.html'));
  const g = tab.locator('.sex-tag--g').first(); // the small tag in lists: the letter in the hue on its soft fill
  expect(await css(g, 'color')).toBe(rgb(token('--hue-navy-ink')));
  expect(await css(g, 'backgroundColor')).toBe(rgb(token('--hue-navy-soft')));
  const f = tab.locator('.sex-tag--f:not(.animal-card .sex-tag)').first();
  expect(await css(f, 'color')).toBe(rgb(token('--color-sex-female-text')));
  expect(await css(f, 'backgroundColor')).toBe(rgb(token('--color-sex-female-soft')));
});
