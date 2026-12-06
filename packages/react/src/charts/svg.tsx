import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { ChartPalette } from './palette';

/** Width of the chart's container, kept up to date (custom SVG charts draw at their real width). */
export function useWidth<T extends HTMLElement>(fallback = 640) {
  const ref = useRef<T>(null);
  const [w, setW] = useState(fallback);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setW(Math.max(160, Math.floor(e.contentRect.width))));
    ro.observe(el); setW(Math.max(160, Math.floor(el.getBoundingClientRect().width) || fallback));
    return () => ro.disconnect();
  }, [fallback]);
  return [ref, w] as const;
}

/** A linear scale: domain to pixel range. */
export const linear = (d0: number, d1: number, r0: number, r1: number) => (v: number) => (d1 === d0 ? (r0 + r1) / 2 : r0 + ((v - d0) / (d1 - d0)) * (r1 - r0));

/** Round tick values covering [min, max], about `count` of them. */
export function niceTicks(min: number, max: number, count = 5): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0];
  if (min === max) { max = min + 1; }
  const span = max - min, step0 = span / Math.max(1, count);
  const mag = 10 ** Math.floor(Math.log10(step0)), err = step0 / mag;
  const step = (err >= 7.5 ? 10 : err >= 3.5 ? 5 : err >= 1.5 ? 2 : 1) * mag;
  const out: number[] = [];
  for (let v = Math.floor(min / step) * step; v <= max + step * 1e-9; v += step) out.push(+v.toFixed(10));
  if (out[out.length - 1] < max) out.push(+(out[out.length - 1] + step).toFixed(10));
  return out;
}

export interface Tip { x: number; y: number; title: string; lines: string[] }

/** Shared hover and focus tooltip for custom SVG charts: the same look as the library's tooltip. */
export function useTip() {
  const [tip, setTip] = useState<Tip | null>(null);
  const bind = (t: Omit<Tip, 'x' | 'y'>, at: () => { x: number; y: number }) => ({
    tabIndex: 0,
    onPointerEnter: () => setTip({ ...t, ...at() }), onPointerLeave: () => setTip(null),
    onFocus: () => setTip({ ...t, ...at() }), onBlur: () => setTip(null),
  });
  const node = tip ? (
    <div className="chart-tip" role="status" style={{ left: tip.x, top: tip.y }}>
      <b>{tip.title}</b>{tip.lines.map((l, i) => <span key={i}>{l}</span>)}
    </div>
  ) : null;
  return { bind, node };
}

/** Horizontal gridlines and value labels on the left. */
export function YAxis({ ticks, y, x0, x1, p, fmt }: { ticks: number[]; y: (v: number) => number; x0: number; x1: number; p: ChartPalette; fmt: (v: number) => string }) {
  return (
    <g aria-hidden="true">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x0} x2={x1} y1={y(t)} y2={y(t)} stroke={p.grid} />
          <text x={x0 - 8} y={y(t)} dy="0.32em" textAnchor="end" className="chart-svg__tick" fill={p.textSecondary}>{fmt(t)}</text>
        </g>
      ))}
    </g>
  );
}

/** Vertical gridlines and value labels along the bottom. */
export function XAxis({ ticks, x, y0, y1, p, fmt }: { ticks: number[]; x: (v: number) => number; y0: number; y1: number; p: ChartPalette; fmt: (v: number) => string }) {
  return (
    <g aria-hidden="true">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={y0} y2={y1} stroke={p.grid} />
          <text x={x(t)} y={y1 + 16} textAnchor="middle" className="chart-svg__tick" fill={p.textSecondary}>{fmt(t)}</text>
        </g>
      ))}
    </g>
  );
}

/** The plot area: measures its width, draws children at that width, hosts the tooltip. */
export function SvgPlot({ height, label, children }: { height: number; label: string; children: (w: number) => ReactNode }) {
  const [ref, w] = useWidth<HTMLDivElement>();
  return (
    <div ref={ref} className="chart-svg">
      <svg width={w} height={height} viewBox={`0 0 ${w} ${height}`} role="img" aria-label={label}>{children(w)}</svg>
    </div>
  );
}

/** Quartiles by linear interpolation (the method most spreadsheets use). */
export function quantile(sorted: number[], q: number): number {
  if (!sorted.length) return NaN;
  const pos = (sorted.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}
