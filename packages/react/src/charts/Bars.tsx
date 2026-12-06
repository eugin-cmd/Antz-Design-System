import { BarChart as MuiBarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { ChartFrame, type LegendItem } from './ChartFrame';
import { fmtNumber, MAX_SERIES, slotColor, unitSuffix, useChartPalette, useReducedMotion, type SeriesSlot } from './palette';
import { bandLabels, chartSx, tooltipSx } from './style';

export interface ChartSeries { label: string; data: (number | null)[]; /** Fixed colour slot; defaults to the series' position. */ slot?: SeriesSlot }

export interface BarsProps {
  title: string;
  description?: string;
  categories: string[];
  series: ChartSeries[];
  /** columns (vertical, default) or bars (horizontal: long labels, rankings). */
  orientation?: 'columns' | 'bars';
  /** grouped side by side, stacked, or stacked to 100%. */
  layout?: 'grouped' | 'stacked' | 'percent';
  /** A target or norm, drawn as a dashed line with its label. */
  target?: { value: number; label: string };
  unit?: string;
  height?: number;
  /** Values on the bars: off by default; for few bars only. */
  showValues?: boolean;
  locale?: string;
}

/** Column and bar charts: compare amounts across categories (DD-033). */
export function Bars({ title, description, categories, series, orientation = 'columns', layout = 'grouped', target, unit, height = 280, showValues, locale }: BarsProps) {
  const p = useChartPalette(); const reduced = useReducedMotion();
  const fmt = fmtNumber(locale);
  const shown = series.slice(0, MAX_SERIES);
  const stack = layout === 'grouped' ? undefined : 'total';
  const horizontal = orientation === 'bars';
  const suffix = layout === 'percent' ? '%' : unitSuffix(unit);
  const valueFormatter = (v: number | null) => (v == null ? '' : `${fmt(v)}${suffix}`);
  const legend: LegendItem[] = shown.map((s, i) => ({ label: s.label, color: slotColor(p, s.slot ?? i) }));
  const band = { scaleType: 'band' as const, data: categories, categoryGapRatio: shown.length > 1 ? 0.3 : 0.4, barGapRatio: 0.15 };
  const value = { valueFormatter: (v: number | null) => (v == null ? '' : layout === 'percent' ? `${Math.round(v * 100)}%` : fmt(v)), ...(layout === 'percent' ? { min: 0, max: 1 } : {}) };
  return (
    <ChartFrame title={title} description={description} legend={legend}
      table={{ columns: ['Category', ...shown.map((s) => s.label)], rows: categories.map((c, i) => [c, ...shown.map((s) => valueFormatter(s.data[i] ?? null))]) }}>
      <MuiBarChart skipAnimation={reduced}
        height={height}
        layout={horizontal ? 'horizontal' : 'vertical'}
        xAxis={[horizontal ? value : { ...band, ...bandLabels(categories) }]}
        yAxis={[horizontal ? { ...band, width: 128 } : { ...value, width: 48 }]}
        series={shown.map((s, i) => ({ label: s.label, data: s.data, color: slotColor(p, s.slot ?? i), stack, stackOffset: layout === 'percent' ? 'expand' : undefined, valueFormatter, ...(showValues && layout === 'grouped' ? { barLabel: 'value' as const } : {}) }))}
        borderRadius={4}
        grid={horizontal ? { vertical: true } : { horizontal: true }}
        hideLegend
        margin={{ top: 12, right: 12, bottom: 4, left: 4 }}
        sx={{ ...chartSx(p), '& .MuiBarChart-element': { stroke: p.surface, strokeWidth: layout === 'grouped' ? 0 : 2 } }}
        slotProps={{ tooltip: { sx: tooltipSx(p) } as object }}
      >
        {target && <ChartsReferenceLine {...(horizontal ? { x: target.value } : { y: target.value })} label={target.label} labelAlign="end" />}
      </MuiBarChart>
    </ChartFrame>
  );
}
