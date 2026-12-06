// Antz charts (TD-006, DD-033): import from '@eugin-cmd/antz-react/charts' (imported as '@antz/react/charts').
// Needs @mui/x-charts (MIT), @mui/material and @emotion in the app; the main package stays dependency-free.
export { ChartFrame, type ChartFrameProps, type ChartTable, type LegendItem } from './ChartFrame';
export { Bars, type BarsProps, type ChartSeries } from './Bars';
export { Lines, type LinesProps } from './Lines';
export { Donut, Sparkline, GaugeChart, Scatter, type DonutProps, type DonutSlice, type SparklineProps, type GaugeProps, type GaugeBand, type GaugeStatus, type ScatterProps, type ScatterSeries, type ScatterPoint } from './Parts';
export { useChartPalette, readChartPalette, slotColor, fmtNumber, SERIES_SLOTS, MAX_SERIES, type ChartPalette, type SeriesSlot } from './palette';
