import { LineChart as MuiLineChart } from '@mui/x-charts/LineChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { ChartFrame, type LegendItem } from './ChartFrame';
import { fmtNumber, MAX_SERIES, slotColor, unitSuffix, useChartPalette, useReducedMotion } from './palette';
import { chartSx, tooltipSx } from './style';
import type { ChartSeries } from './Bars';

export interface LinesProps {
  title: string;
  description?: string;
  /** Points along the x axis: dates, days or categories, in order. */
  x: (string | number | Date)[];
  series: ChartSeries[];
  /** line (default), area under each line, or areas stacked to a total. */
  fill?: 'line' | 'area' | 'stacked';
  /** Stepped lines for values that hold until they change (stock, headcount). */
  step?: boolean;
  /** A normal or safe range, shaded behind the lines and named in the legend. */
  band?: { low: number; high: number; label: string };
  target?: { value: number; label: string };
  unit?: string;
  height?: number;
  /** Format for date points; defaults to day and month. */
  formatX?: (v: string | number | Date) => string;
  locale?: string;
  /** Fix the y axis range when zero is not meaningful (weight, temperature). */
  yMin?: number; yMax?: number;
}

const defaultX = (locale: string) => (v: string | number | Date) => (v instanceof Date ? v.toLocaleDateString(locale, { day: 'numeric', month: 'short' }) : String(v));

/** Line and area charts: change over time (DD-033). */
export function Lines({ title, description, x, series, fill = 'line', step, band, target, unit, height = 280, formatX, locale = 'en-IN', yMin, yMax }: LinesProps) {
  const p = useChartPalette(); const reduced = useReducedMotion();
  const fmt = fmtNumber(locale);
  const fx = formatX ?? defaultX(locale);
  const shown = series.slice(0, MAX_SERIES);
  const suffix = unitSuffix(unit);
  const valueFormatter = (v: number | null) => (v == null ? '' : `${fmt(v)}${suffix}`);
  const isDate = x.length > 0 && x[0] instanceof Date;
  const legend: LegendItem[] = [...shown.map((s, i) => ({ label: s.label, color: slotColor(p, s.slot ?? i), kind: 'line' as const })), ...(band ? [{ label: band.label, color: p.seq[0], kind: 'band' as const }] : [])];
  const bandSeries = band ? [
    { id: 'band-low', data: x.map(() => band.low), stack: 'band', area: true, showMark: false, color: 'transparent', valueFormatter: () => null, disableHighlight: true },
    { id: 'band-high', data: x.map(() => band.high - band.low), stack: 'band', area: true, showMark: false, color: p.seq[0], valueFormatter: () => null, disableHighlight: true },
  ] : [];
  return (
    <ChartFrame title={title} description={description} legend={legend.length > 1 ? legend : undefined}
      table={{ columns: ['', ...shown.map((s) => s.label), ...(band ? [`${band.label} (low – high)`] : [])].map((c, i) => (i === 0 ? (isDate ? 'Date' : 'Point') : c)),
        rows: x.map((xv, i) => [fx(xv), ...shown.map((s) => valueFormatter(s.data[i] ?? null)), ...(band ? [`${fmt(band.low)} – ${fmt(band.high)}${suffix}`] : [])]) }}>
      <MuiLineChart skipAnimation={reduced}
        height={height}
        xAxis={[{ data: x, scaleType: isDate ? 'time' : 'point', valueFormatter: (v: string | number | Date) => fx(v) }]}
        yAxis={[{ valueFormatter: (v: number | null) => fmt(v), width: 48, min: fill === 'line' ? yMin : yMin ?? 0, max: yMax }]}
        series={[
          ...(bandSeries as object[]),
          ...shown.map((s, i) => ({ label: s.label, data: s.data, color: slotColor(p, s.slot ?? i), area: fill !== 'line', stack: fill === 'stacked' ? 'total' : undefined, curve: step ? ('stepAfter' as const) : ('monotoneX' as const), showMark: false, connectNulls: false, valueFormatter })),
        ] as never}
        grid={{ horizontal: true }}
        hideLegend
        margin={{ top: 12, right: 16, bottom: 4, left: 4 }}
        sx={{ ...chartSx(p), '& .MuiLineChart-area': { fillOpacity: fill === 'stacked' ? 1 : 0.14, filter: 'none' }, ...(fill === 'stacked' ? { '& .MuiLineChart-line:not([data-series^="band"])': { stroke: p.surface } } : {}), '& .MuiLineChart-area[data-series="band-high"]': { fillOpacity: 0.55 }, '& .MuiLineChart-line[data-series^="band"]': { display: 'none' } }}
        slotProps={{ tooltip: { trigger: 'axis', sx: tooltipSx(p) } as object }}
      >
        {target && <ChartsReferenceLine y={target.value} label={target.label} labelAlign="end" />}
      </MuiLineChart>
    </ChartFrame>
  );
}
