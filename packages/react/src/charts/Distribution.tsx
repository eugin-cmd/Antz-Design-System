import { BarChart as MuiBarChart } from '@mui/x-charts/BarChart';
import { ChartFrame } from './ChartFrame';
import { fmtNumber, MAX_SERIES, slotColor, unitSuffix, useChartPalette, useReducedMotion, type SeriesSlot } from './palette';
import { chartSx, tooltipSx } from './style';
import { linear, niceTicks, quantile, SvgPlot, useTip, YAxis } from './svg';

/* ── Histogram: how values spread ───────────────────────────────────────── */
export interface HistogramProps { title: string; description?: string; values: number[]; /** Width of each bin, in the values' unit. */ binWidth: number; /** Start of the first bin; defaults to the lowest value rounded down. */ start?: number; unit?: string; /** What is counted, e.g. "animals". */ countLabel?: string; height?: number; slot?: SeriesSlot; locale?: string }

/** Histogram: how many records fall in each range of a measure (DD-033). */
export function Histogram({ title, description, values, binWidth, start, unit, countLabel = 'records', height = 260, slot = '1', locale }: HistogramProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit);
  const lo = start ?? Math.floor(Math.min(...values) / binWidth) * binWidth;
  const n = Math.max(1, Math.ceil((Math.max(...values) - lo + 1e-9) / binWidth));
  const counts = Array.from({ length: n }, () => 0);
  for (const v of values) counts[Math.min(n - 1, Math.floor((v - lo) / binWidth))]++;
  const labels = counts.map((_, i) => `${fmt(lo + i * binWidth)}–${fmt(lo + (i + 1) * binWidth)}`);
  return (
    <ChartFrame title={title} description={description} table={{ columns: [`Range${unit ? ` (${unit})` : ''}`, `Number of ${countLabel}`], rows: labels.map((l, i) => [l, counts[i]]) }}>
      <MuiBarChart skipAnimation={reduced} height={height} hideLegend borderRadius={2} grid={{ horizontal: true }}
        xAxis={[{ scaleType: 'band', data: labels, categoryGapRatio: 0.04, label: unit ? `${unit}` : undefined }]}
        yAxis={[{ width: 40, valueFormatter: (v: number | null) => fmt(v) }]}
        series={[{ data: counts, label: countLabel, color: slotColor(p, slot), valueFormatter: (v) => (v == null ? '' : `${v} ${countLabel}`) }]}
        margin={{ top: 12, right: 12, bottom: 4, left: 4 }}
        sx={{ ...chartSx(p), '& .MuiBarChart-element': { stroke: p.surface, strokeWidth: 1 } }}
        slotProps={{ tooltip: { sx: tooltipSx(p) } as object }} />
      <p className="chart__note">{values.length} {countLabel}; each column is {fmt(binWidth)}{sfx} wide.</p>
    </ChartFrame>
  );
}

/* ── Box plot: spread and middle of several groups ──────────────────────── */
export interface BoxStats { min: number; q1: number; median: number; q3: number; max: number; n?: number }
export interface BoxGroup { label: string; /** Raw values (quartiles are worked out) or the five numbers. */ values?: number[]; stats?: BoxStats; slot?: SeriesSlot }
export interface BoxPlotProps { title: string; description?: string; groups: BoxGroup[]; unit?: string; /** A reference range (e.g. the lab's normal range), shaded and named. */ band?: { low: number; high: number; label: string }; height?: number; locale?: string }

const statsOf = (g: BoxGroup): BoxStats & { outliers: number[] } => {
  if (g.stats) return { ...g.stats, outliers: [] };
  const s = [...(g.values ?? [])].sort((a, b) => a - b);
  const q1 = quantile(s, 0.25), q3 = quantile(s, 0.75), iqr = q3 - q1;
  const inside = s.filter((v) => v >= q1 - 1.5 * iqr && v <= q3 + 1.5 * iqr);
  return { min: inside[0], q1, median: quantile(s, 0.5), q3, max: inside[inside.length - 1], n: s.length, outliers: s.filter((v) => v < q1 - 1.5 * iqr || v > q3 + 1.5 * iqr) };
};

/** Box plot: the middle half of each group as a box, the median as a line, the usual range as whiskers, outliers as dots (DD-033). */
export function BoxPlot({ title, description, groups, unit, band, height = 300, locale }: BoxPlotProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const gs = groups.slice(0, MAX_SERIES).map((g) => ({ ...g, st: statsOf(g) }));
  const all = gs.flatMap((g) => [g.st.min, g.st.max, ...g.st.outliers]).concat(band ? [band.low, band.high] : []);
  const ticks = niceTicks(Math.min(...all), Math.max(...all), 5);
  const L = 48, T = 8, B = 28;
  return (
    <ChartFrame title={title} description={description} legend={band ? [{ label: 'Middle half (box), median (line)', color: slotColor(p, '1') }, { label: band.label, color: p.seq[0], kind: 'band' }] : undefined}
      table={{ columns: ['Group', 'Count', 'Lowest', 'Lower quarter', 'Median', 'Upper quarter', 'Highest'], rows: gs.map((g) => [g.label, g.st.n ?? '', ...[g.st.min, g.st.q1, g.st.median, g.st.q3, g.st.max].map((v) => `${fmt(v)}${sfx}`)]) }}>
      <SvgPlot height={height} label={`${title}: ${gs.map((g) => `${g.label} median ${fmt(g.st.median)}${sfx}`).join(', ')}`}>{(w) => {
        const y = linear(ticks[0], ticks[ticks.length - 1], height - B, T);
        const bw = (w - L - 8) / gs.length, box = Math.min(56, bw * 0.5);
        return (<>
          {band && <rect x={L} width={w - L - 8} y={y(band.high)} height={y(band.low) - y(band.high)} fill={p.seq[0]} opacity={0.55} aria-hidden="true" />}
          <YAxis ticks={ticks} y={y} x0={L} x1={w - 8} p={p} fmt={fmt} />
          {gs.map((g, i) => {
            const cx = L + bw * i + bw / 2, c = slotColor(p, g.slot ?? '1'), s = g.st;
            return (
              <g key={g.label} className="chart-svg__mark" {...tip.bind({ title: g.label, lines: [`Median ${fmt(s.median)}${sfx}`, `Middle half ${fmt(s.q1)}–${fmt(s.q3)}${sfx}`, `Range ${fmt(s.min)}–${fmt(s.max)}${sfx}`] }, () => ({ x: cx, y: y(s.max) - 8 }))}>
                <line x1={cx} x2={cx} y1={y(s.max)} y2={y(s.q3)} stroke={p.textSecondary} strokeWidth={1.5} />
                <line x1={cx} x2={cx} y1={y(s.q1)} y2={y(s.min)} stroke={p.textSecondary} strokeWidth={1.5} />
                <line x1={cx - box / 4} x2={cx + box / 4} y1={y(s.max)} y2={y(s.max)} stroke={p.textSecondary} strokeWidth={1.5} />
                <line x1={cx - box / 4} x2={cx + box / 4} y1={y(s.min)} y2={y(s.min)} stroke={p.textSecondary} strokeWidth={1.5} />
                <rect x={cx - box / 2} y={y(s.q3)} width={box} height={Math.max(2, y(s.q1) - y(s.q3))} rx={4} fill={c} fillOpacity={0.22} stroke={c} strokeWidth={2} />
                <line x1={cx - box / 2} x2={cx + box / 2} y1={y(s.median)} y2={y(s.median)} stroke={p.text} strokeWidth={2.5} />
                {s.outliers.map((o, j) => <circle key={j} cx={cx} cy={y(o)} r={3.5} fill={p.surface} stroke={c} strokeWidth={2} />)}
                <text x={cx} y={height - B + 18} textAnchor="middle" className="chart-svg__tick" fill={p.textSecondary}>{g.label}</text>
              </g>);
          })}
        </>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}
