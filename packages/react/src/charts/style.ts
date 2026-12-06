import type { ChartPalette } from './palette';

/** Axis, grid and text styling shared by every chart: recessive chrome, text in text inks, never in series colours (DD-033). */
export function chartSx(p: ChartPalette) {
  return {
    fontFamily: 'var(--font-body)',
    '& .MuiChartsAxis-line, & .MuiChartsAxis-tick': { stroke: p.axis, strokeWidth: 1 },
    '& .MuiChartsAxis-tickLabel, & .MuiChartsAxis-tickLabel tspan': { fill: p.textSecondary, fontSize: 'var(--text-xs)', fontFamily: 'var(--font-body)', fontVariantNumeric: 'tabular-nums' },
    '& .MuiChartsAxis-label, & .MuiChartsAxis-label tspan': { fill: p.textSecondary, fontSize: 'var(--text-xs)', fontFamily: 'var(--font-body)' },
    '& .MuiChartsGrid-line': { stroke: p.grid, strokeWidth: 1 },
    '& .MuiChartsReferenceLine-line': { stroke: p.textSecondary, strokeWidth: 2, strokeDasharray: '6 4' },
    '& .MuiChartsReferenceLine-label': { fill: p.text, fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)' },
    '& .MuiBarLabel-root': { fill: p.text, fontSize: 'var(--text-xs)', fontWeight: 'var(--weight-semibold)' },
    '& .MuiLineChart-line': { strokeWidth: 2 },
    '& .MuiLineChart-area': { filter: 'none' }, // the library brightens areas by 20%; series colours stay exact
    '& .MuiMarkElement-root, & .MuiLineChart-mark': { strokeWidth: 2, fill: p.surface },
    '& .MuiChartsAxisHighlight-root': { stroke: p.axis, strokeDasharray: 'none' },
  } as const;
}

/** Category axis labels: every label shown; long labels are angled so none is hidden or overlaps. */
export function bandLabels(categories: string[]) {
  const long = categories.length > 4 && categories.some((c) => c.length > 9);
  return long ? { tickLabelInterval: () => true, tickLabelStyle: { angle: -30, textAnchor: 'end' as const }, height: 104 } : { tickLabelInterval: () => true };
}

/** Tooltip paper in the system surface and text, for apps that do not set an Antz MUI theme. */
export function tooltipSx(p: ChartPalette) {
  return {
    '& .MuiChartsTooltip-paper, & .MuiChartsTooltip-root': { background: 'var(--color-surface-raised)', color: p.text, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)', fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)' },
    '& .MuiChartsTooltip-labelCell, & .MuiChartsTooltip-valueCell, & .MuiChartsTooltip-cell': { color: p.text, fontFamily: 'var(--font-body)' },
  } as const;
}
