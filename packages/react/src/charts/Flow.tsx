import { BarChart as MuiBarChart } from '@mui/x-charts/BarChart';
import { ChartFrame } from './ChartFrame';
import { fmtNumber, slotColor, unitSuffix, useChartPalette, useReducedMotion, type SeriesSlot } from './palette';
import { bandLabels, chartSx, tooltipSx } from './style';
import { SvgPlot, useTip } from './svg';

/* ── Funnel: how many carry on at each stage ───────────────────────────── */
export interface FunnelProps { title: string; description?: string; stages: { label: string; value: number }[]; unit?: string; slot?: SeriesSlot; locale?: string }

/** Funnel: a process where each stage keeps part of the last. Share carried on is said in words between stages (DD-033). */
export function Funnel({ title, description, stages, unit, slot = '1', locale }: FunnelProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const first = stages[0]?.value || 1, rowH = 40, gap = 22, labelW = 150, h = stages.length * rowH + (stages.length - 1) * gap + 8;
  const pct = (a: number, b: number) => `${Math.round((a / (b || 1)) * 100)}%`;
  return (
    <ChartFrame title={title} description={description}
      table={{ columns: ['Stage', 'Count', 'Of the first', 'Of the stage before'], rows: stages.map((s, i) => [s.label, `${fmt(s.value)}${sfx}`, pct(s.value, first), i ? pct(s.value, stages[i - 1].value) : '']) }}>
      <SvgPlot height={h} label={`${title}: ${stages.map((s) => `${s.label} ${fmt(s.value)}`).join(', ')}`}>{(w) => {
        const max = w - labelW - 72;
        return (<>{stages.map((s, i) => {
          const y = 4 + i * (rowH + gap), bw = Math.max(6, (s.value / first) * max), x = labelW + (max - bw) / 2;
          return (
            <g key={s.label} className="chart-svg__mark" {...tip.bind({ title: s.label, lines: [`${fmt(s.value)}${sfx}`, `${pct(s.value, first)} of ${stages[0].label.toLowerCase()}`] }, () => ({ x: labelW + max / 2, y }))}>
              <text x={labelW - 12} y={y + rowH / 2} dy="0.32em" textAnchor="end" className="chart-svg__label" fill={p.text}>{s.label}</text>
              <rect x={x} y={y} width={bw} height={rowH} rx={6} fill={slotColor(p, slot)} />
              <text x={labelW + max + 12} y={y + rowH / 2} dy="0.32em" className="chart-svg__value" fill={p.text}>{fmt(s.value)}</text>
              {i > 0 && <text x={labelW + max / 2} y={y - gap / 2} dy="0.32em" textAnchor="middle" className="chart-svg__tick" fill={p.textSecondary}>↓ {pct(s.value, stages[i - 1].value)} carried on</text>}
            </g>);
        })}</>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Waterfall: how a total is built up and taken down ─────────────────── */
export interface WaterfallStep { label: string; /** The change; ignored for a total. */ value?: number; /** Draw the running total here. */ total?: boolean }
export interface WaterfallProps { title: string; description?: string; start: { label: string; value: number }; steps: WaterfallStep[]; unit?: string; height?: number; locale?: string }

/** Waterfall: from a starting total through each increase and decrease to the result (DD-033). */
export function Waterfall({ title, description, start, steps, unit, height = 300, locale }: WaterfallProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit);
  const labels = [start.label], base: (number | null)[] = [0], up: (number | null)[] = [null], down: (number | null)[] = [null], tot: (number | null)[] = [start.value];
  const rows: (string | number)[][] = [[start.label, '', `${fmt(start.value)}${sfx}`]];
  let run = start.value;
  for (const s of steps) {
    labels.push(s.label);
    if (s.total) { base.push(0); up.push(null); down.push(null); tot.push(run); rows.push([s.label, '', `${fmt(run)}${sfx}`]); continue; }
    const v = s.value ?? 0, next = run + v;
    base.push(Math.min(run, next)); up.push(v > 0 ? v : null); down.push(v < 0 ? -v : null); tot.push(null);
    rows.push([s.label, `${v > 0 ? '+' : '−'}${fmt(Math.abs(v))}${sfx}`, `${fmt(next)}${sfx}`]);
    run = next;
  }
  const inc = p.div[5], dec = p.div[1], total = slotColor(p, 'other');
  const vf = (prefix: string) => (v: number | null) => (v == null ? null : `${prefix}${fmt(v)}${sfx}`);
  return (
    <ChartFrame title={title} description={description} legend={[{ label: 'Increase', color: inc }, { label: 'Decrease', color: dec }, { label: 'Total', color: total }]}
      table={{ columns: ['Step', 'Change', 'Running total'], rows }}>
      <MuiBarChart skipAnimation={reduced} height={height} hideLegend borderRadius={3} grid={{ horizontal: true }}
        xAxis={[{ scaleType: 'band', data: labels, categoryGapRatio: 0.35, ...bandLabels(labels) }]}
        yAxis={[{ width: 52, valueFormatter: (v: number | null) => fmt(v), min: 0 }]}
        series={[
          { id: 'base', data: base, stack: 'w', color: 'transparent', valueFormatter: () => null },
          { id: 'up', data: up, stack: 'w', color: inc, label: 'Increase', valueFormatter: vf('+') },
          { id: 'down', data: down, stack: 'w', color: dec, label: 'Decrease', valueFormatter: vf('−') },
          { id: 'total', data: tot, stack: 'w', color: total, label: 'Total', valueFormatter: vf('') },
        ]}
        margin={{ top: 12, right: 12, bottom: 4, left: 4 }}
        sx={{ ...chartSx(p), '& .MuiBarChart-element[data-series="base"]': { display: 'none' } }}
        slotProps={{ tooltip: { trigger: 'item', sx: tooltipSx(p) } as object }} />
    </ChartFrame>
  );
}
