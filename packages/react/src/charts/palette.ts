import { useEffect, useState } from 'react';

/** The seven categorical series in fixed order, then Other (DD-033). Never cycled: an eighth series folds into Other. */
export const SERIES_SLOTS = ['1', '2', '3', '4', '5', '6', '7'] as const;
export type SeriesSlot = (typeof SERIES_SLOTS)[number] | 'other';
export const MAX_SERIES = SERIES_SLOTS.length;

const VARS = {
  series: [...SERIES_SLOTS, 'other'].map((s) => `--color-chart-series-${s}`),
  seq: ['1', '2', '3', '4', '5', '6', '7'].map((s) => `--color-chart-seq-${s}`),
  div: ['low-3', 'low-2', 'low-1', 'mid', 'high-1', 'high-2', 'high-3'].map((s) => `--color-chart-div-${s}`),
  ink: ['--color-text', '--color-text-secondary', '--color-text-muted', '--color-border-subtle', '--color-border-strong', '--color-surface'],
};

export interface ChartPalette {
  /** series[0..6] are slots 1–7; series[7] is Other. */
  series: string[];
  /** Amounts, low to high. Heatmaps use all seven; ordered steps (stages, tiers) use seq[2..6]. */
  seq: string[];
  /** Below a norm (0–2), the norm (3), above it (4–6). */
  div: string[];
  text: string; textSecondary: string; textMuted: string; grid: string; axis: string; surface: string;
  mode: 'light' | 'dark';
}

// Light-mode values, for server rendering and tests outside a browser; the browser always reads the live tokens.
const FALLBACK: ChartPalette = {
  series: ['#00A295', '#F65F3E', '#6B4FD8', '#99273B', '#BB872C', '#00829F', '#13A74B', '#6B7A78'],
  seq: ['#B3FFF3', '#18DECC', '#00C0B0', '#00A295', '#00867A', '#006A61', '#00443D'],
  div: ['#004E60', '#00829F', '#51D5FE', '#D6E6E3', '#FFB4A4', '#F65F3E', '#A02104'],
  text: '#0E1512', textSecondary: '#44544A', textMuted: '#7A8684', grid: '#EDF2EF', axis: '#A3AFA9', surface: '#FFFFFF', mode: 'light',
};

/** Reads the chart tokens from the page, so charts follow light, dark and high contrast. */
export function readChartPalette(el: Element = document.documentElement): ChartPalette {
  const cs = getComputedStyle(el);
  const get = (v: string, fb: string) => cs.getPropertyValue(v).trim() || fb;
  const [text, textSecondary, textMuted, grid, axis, surface] = VARS.ink.map((v, i) => get(v, [FALLBACK.text, FALLBACK.textSecondary, FALLBACK.textMuted, FALLBACK.grid, FALLBACK.axis, FALLBACK.surface][i]));
  const lum = luminance(surface);
  return {
    series: VARS.series.map((v, i) => get(v, FALLBACK.series[i])),
    seq: VARS.seq.map((v, i) => get(v, FALLBACK.seq[i])),
    div: VARS.div.map((v, i) => get(v, FALLBACK.div[i])),
    text, textSecondary, textMuted, grid, axis, surface, mode: lum < 0.4 ? 'dark' : 'light',
  };
}

function luminance(hex: string): number {
  const m = hex.replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i);
  if (!m) return 1;
  const [r, g, b] = m.slice(1).map((h) => parseInt(h, 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The live chart palette; re-read when the theme, contrast or OS colour scheme changes. */
export function useChartPalette(): ChartPalette {
  const [p, setP] = useState<ChartPalette>(() => (typeof document === 'undefined' ? FALLBACK : readChartPalette()));
  useEffect(() => {
    const update = () => setP(readChartPalette());
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-contrast', 'data-brand', 'class', 'style'] });
    const mqs = ['(prefers-color-scheme: dark)', '(prefers-contrast: more)'].map((q) => window.matchMedia(q));
    mqs.forEach((m) => m.addEventListener('change', update));
    return () => { mo.disconnect(); mqs.forEach((m) => m.removeEventListener('change', update)); };
  }, []);
  return p;
}

/** True when the viewer asked for reduced motion: charts then skip their entrance and hover animations. */
export function useReducedMotion(): boolean {
  const q = '(prefers-reduced-motion: reduce)';
  const [r, setR] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
  useEffect(() => { const m = window.matchMedia(q); const on = () => setR(m.matches); on(); m.addEventListener('change', on); return () => m.removeEventListener('change', on); }, []);
  return r;
}

/** Colour for a series: by its fixed slot, never by rank, so filtering never repaints the survivors. */
export function slotColor(p: ChartPalette, slot: SeriesSlot | number): string {
  if (slot === 'other') return p.series[7];
  const i = typeof slot === 'number' ? slot : Number(slot) - 1;
  return i >= 0 && i < MAX_SERIES ? p.series[i] : p.series[7];
}

/** Label ink for text drawn on a fill: dark text ink or white, whichever contrasts more with that fill. */
export function inkOn(fill: string, dark = '#0E1512', light = '#FFFFFF'): string {
  const lin = (h: string) => { const m = h.replace('#', '').match(/^([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})/i); if (!m) return 1; const [r, g, b] = m.slice(1).map((x) => { const c = parseInt(x, 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const ratio = (a: number, b: number) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const f = lin(fill); return ratio(f, lin(dark)) >= ratio(f, lin(light)) ? dark : light;
}

/** ' kg', ' °C' and so on; '%' sits right after the number. */
export const unitSuffix = (unit?: string) => (!unit ? '' : unit === '%' ? '%' : ` ${unit}`);

export const fmtNumber = (locale = 'en-IN') => {
  const nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  return (v: number | null | undefined) => (v == null || Number.isNaN(v) ? '' : nf.format(v));
};
