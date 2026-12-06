// Docs site: renders every <div data-chart='{"type": ..., ...props}'> with the real Antz chart components.
// Built by scripts/charts-docs.mjs into assets/charts.js; the docs pages load it with a plain <script>.
import { createRoot } from 'react-dom/client';
import { Bars, Lines, Donut, Sparkline, GaugeChart, Scatter, Lollipop, Bullet, Histogram, BoxPlot, Funnel, Waterfall, Bubble, CalendarHeatmap, PopulationPyramid, Survivorship, Treemap, Waffle, Sankey, Timeline, PunchCard, Radar, SmallMultiples } from '../src/charts';

const TYPES: Record<string, (props: never) => JSX.Element> = { bars: Bars, lines: Lines, donut: Donut, sparkline: Sparkline, gauge: GaugeChart, scatter: Scatter, lollipop: Lollipop, bullet: Bullet, histogram: Histogram, boxplot: BoxPlot, funnel: Funnel, waterfall: Waterfall, bubble: Bubble, calendar: CalendarHeatmap, pyramid: PopulationPyramid, survivorship: Survivorship, treemap: Treemap, waffle: Waffle, sankey: Sankey, timeline: Timeline, punchcard: PunchCard, radar: Radar, multiples: SmallMultiples } as never;

function mount(el: HTMLElement) {
  if (el.dataset.chartMounted) return;
  try {
    const { type, ...props } = JSON.parse(el.dataset.chart || '{}');
    if (props.xDates && Array.isArray(props.x)) props.x = props.x.map((d: string) => new Date(d));
    const C = TYPES[type];
    if (!C) throw new Error(`Unknown chart type "${type}"`);
    el.dataset.chartMounted = 'true';
    createRoot(el).render(<C {...(props as never)} />);
  } catch (e) {
    el.textContent = `Chart failed to render: ${(e as Error).message}`;
    el.setAttribute('role', 'alert');
  }
}
const run = () => document.querySelectorAll<HTMLElement>('[data-chart]').forEach(mount);
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
