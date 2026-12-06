import { PieChart } from '@mui/x-charts/PieChart';
import { SparkLineChart } from '@mui/x-charts/SparkLineChart';
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';
import { ScatterChart } from '@mui/x-charts/ScatterChart';
import { ChartFrame } from './ChartFrame';
import { fmtNumber, MAX_SERIES, slotColor, unitSuffix, useChartPalette, useReducedMotion, type SeriesSlot } from './palette';
import { chartSx, tooltipSx } from './style';

/* ── Donut: part of a whole ─────────────────────────────────────────────── */
export interface DonutSlice { label: string; value: number; slot?: SeriesSlot }
export interface DonutProps { title: string; description?: string; data: DonutSlice[]; /** Word under the total, e.g. "deaths". */ totalLabel?: string; unit?: string; height?: number; locale?: string }

/** Donut chart: shares of one whole. Seven named slices at most; the rest fold into Other (DD-033). */
export function Donut({ title, description, data, totalLabel, unit, height = 240, locale }: DonutProps) {
  const p = useChartPalette(); const reduced = useReducedMotion();
  const fmt = fmtNumber(locale);
  const named = data.slice(0, MAX_SERIES);
  const rest = data.slice(MAX_SERIES);
  const slices = [...named.map((d, i) => ({ ...d, color: slotColor(p, d.slot ?? i) })), ...(rest.length ? [{ label: 'Other', value: rest.reduce((a, b) => a + b.value, 0), color: slotColor(p, 'other') }] : [])];
  const total = slices.reduce((a, b) => a + b.value, 0);
  const pct = (v: number) => (total ? `${Math.round((v / total) * 100)}%` : '0%');
  const suffix = unitSuffix(unit);
  return (
    <ChartFrame title={title} description={description}
      legend={slices.map((s) => ({ label: `${s.label} · ${fmt(s.value)} (${pct(s.value)})`, color: s.color }))}
      table={{ columns: ['Part', 'Value', 'Share'], rows: [...slices.map((s) => [s.label, `${fmt(s.value)}${suffix}`, pct(s.value)]), ['Total', `${fmt(total)}${suffix}`, '100%']] }}>
      <div className="chart__donut" style={{ height }}>
        <PieChart skipAnimation={reduced} height={height} hideLegend margin={{ top: 4, bottom: 4, left: 4, right: 4 }}
          series={[{ data: slices.map((s, i) => ({ id: i, value: s.value, label: s.label, color: s.color })), innerRadius: '62%', outerRadius: '96%', paddingAngle: 1, cornerRadius: 3, valueFormatter: (v) => `${fmt(v.value)}${suffix} (${pct(v.value)})` }]}
          sx={{ ...chartSx(p), '& .MuiPieChart-arc': { stroke: p.surface, strokeWidth: 2 } }}
          slotProps={{ tooltip: { sx: tooltipSx(p) } as object }} />
        <div className="chart__donut-total" aria-hidden="true"><b>{fmt(total)}</b>{totalLabel && <span>{totalLabel}</span>}</div>
      </div>
    </ChartFrame>
  );
}

/* ── Sparkline: a trend inside a figure tile ────────────────────────────── */
export interface SparklineProps { data: number[]; /** Read aloud: what the line shows, e.g. "Weight, last 30 days, rising". */ label: string; slot?: SeriesSlot; area?: boolean; height?: number; width?: number }

/** A small trend line with no axes, for figure tiles and table cells. Its label says the trend in words (DD-033). */
export function Sparkline({ data, label, slot = '1', area = true, height = 40, width }: SparklineProps) {
  const p = useChartPalette(); const reduced = useReducedMotion();
  return (
    <div className="chart-spark" role="img" aria-label={label} style={{ height, width }}>
      <SparkLineChart skipAnimation={reduced} data={data} height={height} width={width} area={area} curve="monotoneX" color={slotColor(p, slot)}
        sx={{ '& .MuiLineChart-area': { fillOpacity: 0.14, filter: 'none' }, '& .MuiLineChart-line': { strokeWidth: 2 } }} />
    </div>
  );
}

/* ── Gauge: one reading against its range ───────────────────────────────── */
export type GaugeStatus = 'success' | 'caution' | 'warning' | 'danger' | 'info';
export interface GaugeBand { upTo: number; status: GaugeStatus; label: string }
export interface GaugeProps { title: string; description?: string; value: number; min?: number; max: number; unit?: string; /** Ordered ranges; the reading's band sets the colour and the word. */ bands: GaugeBand[]; height?: number; locale?: string }

/** A single reading against its range: IoT sensors, compliance scores. The status is said in words beside the colour (DD-033). */
export function GaugeChart({ title, description, value, min = 0, max, unit, bands, height = 180, locale }: GaugeProps) {
  const p = useChartPalette(); const reduced = useReducedMotion();
  const fmt = fmtNumber(locale);
  const band = bands.find((b) => value <= b.upTo) ?? bands[bands.length - 1];
  const suffix = unitSuffix(unit);
  return (
    <ChartFrame title={title} description={description}
      table={{ columns: ['Range', 'Up to', 'Status'], rows: [['Reading', `${fmt(value)}${suffix}`, band.label], ...bands.map((b) => [b.label, `${fmt(b.upTo)}${suffix}`, b.status === band.status ? 'Current' : ''])] }}>
      <div className="chart__gauge">
        <Gauge skipAnimation={reduced} height={height} value={value} valueMin={min} valueMax={max} startAngle={-110} endAngle={110} innerRadius="74%" cornerRadius="50%"
          text={() => `${fmt(value)}${suffix}`}
          sx={{ [`& .${gaugeClasses.valueArc}`]: { fill: `var(--color-signal-${band.status})` }, [`& .${gaugeClasses.referenceArc}`]: { fill: p.grid }, [`& .${gaugeClasses.valueText} text, & .${gaugeClasses.valueText} tspan`]: { fill: p.text, fontSize: 'var(--text-2xl)', fontWeight: 'var(--weight-semibold)', fontFamily: 'var(--font-heading)' } }} />
        <span className={`status status--icon status--${band.status === 'success' ? 'completed' : band.status === 'danger' ? 'rejected' : band.status === 'warning' ? 'overdue' : band.status === 'caution' ? 'in-progress' : 'awaiting-review'}`}>{band.label}</span>
        <small className="chart__gauge-range">{fmt(min)}–{fmt(max)}{suffix}</small>
      </div>
    </ChartFrame>
  );
}

/* ── Scatter: relationship between two measures ─────────────────────────── */
export interface ScatterPoint { x: number; y: number; id?: string | number; label?: string }
export interface ScatterSeries { label: string; data: ScatterPoint[]; slot?: SeriesSlot }
export interface ScatterProps { title: string; description?: string; series: ScatterSeries[]; xLabel: string; yLabel: string; xUnit?: string; yUnit?: string; height?: number; locale?: string }

/** Scatter plot: how two measures move together. Three series at most (every pair stays tellable apart) (DD-033). */
export function Scatter({ title, description, series, xLabel, yLabel, xUnit, yUnit, height = 300, locale }: ScatterProps) {
  const p = useChartPalette(); const reduced = useReducedMotion();
  const fmt = fmtNumber(locale);
  const shown = series.slice(0, 3);
  const xs = unitSuffix(xUnit), ys = unitSuffix(yUnit);
  return (
    <ChartFrame title={title} description={description} legend={shown.map((s, i) => ({ label: s.label, color: slotColor(p, s.slot ?? i) }))}
      table={{ columns: ['Point', 'Series', xLabel, yLabel], rows: shown.flatMap((s) => s.data.map((d, j) => [d.label ?? String(d.id ?? j + 1), s.label, `${fmt(d.x)}${xs}`, `${fmt(d.y)}${ys}`])) }}>
      <ScatterChart skipAnimation={reduced} height={height} hideLegend grid={{ horizontal: true, vertical: true }}
        xAxis={[{ label: `${xLabel}${xUnit ? ` (${xUnit})` : ''}`, valueFormatter: (v: number | null) => fmt(v) }]}
        yAxis={[{ label: `${yLabel}${yUnit ? ` (${yUnit})` : ''}`, valueFormatter: (v: number | null) => fmt(v), width: 56 }]}
        series={shown.map((s, i) => ({ label: s.label, data: s.data.map((d, j) => ({ x: d.x, y: d.y, id: d.id ?? `${i}-${j}` })), color: slotColor(p, s.slot ?? i), markerSize: 5, valueFormatter: (v: { x: number; y: number } | null) => (v ? `${xLabel} ${fmt(v.x)}${xs}, ${yLabel} ${fmt(v.y)}${ys}` : '') }))}
        margin={{ top: 12, right: 16, bottom: 4, left: 4 }}
        sx={{ ...chartSx(p), '& .MuiScatterChart-marker': { stroke: p.surface, strokeWidth: 2 } }}
        slotProps={{ tooltip: { sx: tooltipSx(p) } as object }} />
    </ChartFrame>
  );
}
