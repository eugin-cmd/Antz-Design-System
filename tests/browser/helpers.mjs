// Shared helpers for the Antz browser tests (TD-004).
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const page = (p) => pathToFileURL(path.join(ROOT, p)).href;

// The four widths the system designs for (tokens/src/base/layout.json): phone, tablet portrait, tablet landscape, desktop.
export const WIDTHS = { phone: 390, tablet: 768, 'tablet-landscape': 1024, desktop: 1280 };

// Colour modes, as the docs site and products set them: data-theme and data-contrast on <html>.
export const MODES = {
  light: { theme: 'light', contrast: 'standard' },
  dark: { theme: 'dark', contrast: 'standard' },
  'high-contrast': { theme: 'light', contrast: 'high' },
};
export async function setMode(tab, mode) {
  const m = MODES[mode];
  await tab.evaluate(({ theme, contrast }) => { document.documentElement.dataset.theme = theme; document.documentElement.dataset.contrast = contrast; }, m);
}

// Token values per mode, from the generated index (so tests follow the build, never hard-code colours).
const INDEX = JSON.parse(fs.readFileSync(path.join(ROOT, 'dist/tokens/token-index.json'), 'utf8')).tokens;
const KEY = { light: 'light', dark: 'dark', 'high-contrast': 'light-hc' };
export function token(css, mode = 'light') {
  const t = INDEX.find((x) => x.css === css);
  if (!t) throw new Error(`unknown token ${css}`);
  return t[KEY[mode]];
}
export function rgb(hex) {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
}
