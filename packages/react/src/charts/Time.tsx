import { BarChart as MuiBarChart } from '@mui/x-charts/BarChart';
import { ChartFrame } from './ChartFrame';
import { Lines } from './Lines';
import { fmtNumber, slotColor, unitSuffix, useChartPalette, useReducedMotion, type SeriesSlot } from './palette';
import { chartSx, tooltipSx } from './style';
import { linear, niceTicks, SvgPlot, useTip, XAxis, YAxis } from './svg';

/* ── Bubble: three measures per record ─────────────────────────────────── */
export interface BubblePoint { x: number; y: number; size: number; label: string }
export interface BubbleProps { title: string; description?: string; series: { label: string; data: BubblePoint[]; slot?: SeriesSlot }[]; xLabel: string; yLabel: string; sizeLabel: string; xUnit?: string; yUnit?: string; sizeUnit?: string; height?: number; locale?: string }

/** Bubble chart: x and y as in a scatter, and a third measure as the dot's area. Three series at most (DD-033). */
export function Bubble({ title, description, series, xLabel, yLabel, sizeLabel, xUnit, yUnit, sizeUnit, height = 320, locale }: BubbleProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const tip = useTip();
  const ss = series.slice(0, 3), pts = ss.flatMap((s) => s.data);
  const xt = niceTicks(Math.min(...pts.map((d) => d.x)), Math.max(...pts.map((d) => d.x)), 6), yt = niceTicks(Math.min(...pts.map((d) => d.y)), Math.max(...pts.map((d) => d.y)), 5);
  const smax = Math.max(...pts.map((d) => d.size)), L = 52, T = 12, B = 40;
  const r = (v: number) => 4 + Math.sqrt(v / (smax || 1)) * 22; // area, not radius, follows the value
  const [xs, ys, zs] = [unitSuffix(xUnit), unitSuffix(yUnit), unitSuffix(sizeUnit)];
  return (
    <ChartFrame title={title} description={description} legend={ss.map((s, i) => ({ label: s.label, color: slotColor(p, s.slot ?? i) }))}
      table={{ columns: ['Point', 'Series', xLabel, yLabel, sizeLabel], rows: ss.flatMap((s) => s.data.map((d) => [d.label, s.label, `${fmt(d.x)}${xs}`, `${fmt(d.y)}${ys}`, `${fmt(d.size)}${zs}`])) }}>
      <SvgPlot height={height} label={`${title}: ${pts.length} records`}>{(w) => {
        const x = linear(xt[0], xt[xt.length - 1], L, w - 16), y = linear(yt[0], yt[yt.length - 1], height - B, T);
        return (<>
          <YAxis ticks={yt} y={y} x0={L} x1={w - 16} p={p} fmt={fmt} />
          <XAxis ticks={xt} x={x} y0={T} y1={height - B} p={p} fmt={fmt} />
          <text x={(L + w - 16) / 2} y={height - 6} textAnchor="middle" className="chart-svg__tick" fill={p.textSecondary}>{xLabel}{xUnit ? ` (${xUnit})` : ''}</text>
          <text transform={`translate(12 ${(T + height - B) / 2}) rotate(-90)`} textAnchor="middle" className="chart-svg__tick" fill={p.textSecondary}>{yLabel}{yUnit ? ` (${yUnit})` : ''}</text>
          {ss.flatMap((s, i) => [...s.data].sort((a, b) => b.size - a.size).map((d) => (
            <circle key={`${i}-${d.label}`} className="chart-svg__mark" cx={x(d.x)} cy={y(d.y)} r={r(d.size)} fill={slotColor(p, s.slot ?? i)} fillOpacity={0.78} stroke={p.surface} strokeWidth={2}
              {...tip.bind({ title: d.label, lines: [s.label, `${xLabel} ${fmt(d.x)}${xs}`, `${yLabel} ${fmt(d.y)}${ys}`, `${sizeLabel} ${fmt(d.size)}${zs}`] }, () => ({ x: x(d.x), y: y(d.y) - r(d.size) }))} />
          )))}
        </>);
      }}</SvgPlot>
      <p className="chart__note">Dot area shows {sizeLabel.toLowerCase()}{sizeUnit ? ` (${sizeUnit})` : ''}.</p>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Calendar heatmap: one cell per day ────────────────────────────────── */
export interface CalendarHeatmapProps { title: string; description?: string; /** ISO dates (yyyy-mm-dd) with a value. Days not listed count as none. */ data: { date: string; value: number }[]; from: string; to: string; unit?: string; /** What a value counts, e.g. "treatments". */ countLabel?: string; locale?: string }

const DAY = 86400000;
const iso = (d: Date) => d.toISOString().slice(0, 10);

/** Calendar heatmap: a value per day, weeks across and weekdays down, darker for more (DD-033). */
export function CalendarHeatmap({ title, description, data, from, to, unit, countLabel = 'records', locale = 'en-IN' }: CalendarHeatmapProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const tip = useTip();
  const map = new Map(data.map((d) => [d.date, d.value]));
  const start = new Date(`${from}T00:00:00Z`), end = new Date(`${to}T00:00:00Z`);
  const lead = (start.getUTCDay() + 6) % 7; // Monday first
  const days: { d: Date; v: number }[] = [];
  for (let t = start.getTime(); t <= end.getTime(); t += DAY) { const d = new Date(t); days.push({ d, v: map.get(iso(d)) ?? 0 }); }
  const max = Math.max(1, ...days.map((x) => x.v)), weeks = Math.ceil((days.length + lead) / 7);
  const step = (v: number) => (v <= 0 ? -1 : Math.min(5, Math.floor((v / max) * 5.999))); // five steps of the ramp, plus none
  const fillOf = (v: number) => (step(v) < 0 ? 'var(--color-surface-sunken)' : p.seq[step(v) + 1]);
  const sfx = unit ? unitSuffix(unit) : ` ${countLabel}`;
  const dayName = (d: Date) => d.toLocaleDateString(locale, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  return (
    <ChartFrame title={title} description={description}
      table={{ columns: ['Date', `Value${unit ? ` (${unit})` : ''}`], rows: days.filter((x) => x.v > 0).map((x) => [dayName(x.d), x.v]) }}>
      <SvgPlot height={8 * 16 + 28} label={`${title}: ${days.filter((x) => x.v > 0).length} days with ${countLabel}, highest ${fmt(max)}${sfx} in a day`}>{(w) => {
        const L = 32, cell = Math.max(8, Math.min(16, Math.floor((w - L) / weeks) - 2)), pitch = cell + 2, T = 18;
        const months: { x: number; label: string }[] = [];
        days.forEach((x, i) => { if (x.d.getUTCDate() === 1 || i === 0) months.push({ x: L + Math.floor((i + lead) / 7) * pitch, label: x.d.toLocaleDateString(locale, { month: 'short', timeZone: 'UTC' }) }); });
        return (<>
          {months.map((m, i) => <text key={i} x={m.x} y={12} className="chart-svg__tick" fill={p.textSecondary}>{m.label}</text>)}
          {['Mon', 'Wed', 'Fri'].map((d, i) => <text key={d} x={0} y={T + (i * 2) * pitch + cell - 2} className="chart-svg__tick" fill={p.textSecondary}>{d}</text>)}
          {days.map((x, i) => { const col = Math.floor((i + lead) / 7), row = (i + lead) % 7; return (
            <rect key={i} className="chart-svg__mark" x={L + col * pitch} y={T + row * pitch} width={cell} height={cell} rx={2} style={{ fill: fillOf(x.v) }}
              {...tip.bind({ title: dayName(x.d), lines: [x.v ? `${fmt(x.v)}${sfx}` : `No ${countLabel}`] }, () => ({ x: L + col * pitch + cell / 2, y: T + row * pitch }))} />); })}
        </>);
      }}</SvgPlot>
      <div className="chart__scale" aria-hidden="true"><span>Less</span><i style={{ background: 'var(--color-surface-sunken)' }} />{[1, 2, 3, 4, 5, 6].map((s) => <i key={s} style={{ background: p.seq[s] }} />)}<span>More</span></div>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Population pyramid: age by sex ────────────────────────────────────── */
export interface PyramidProps { title: string; description?: string; /** Age bands, youngest first. */ ages: string[]; males: number[]; females: number[]; height?: number; locale?: string }

/** Population pyramid: animals by age band, males to the left and females to the right. The oldest band is at the top (DD-033). */
export function PopulationPyramid({ title, description, ages, males, females, height, locale }: PyramidProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale);
  const order = ages.map((_, i) => ages.length - 1 - i); // oldest at the top
  const max = Math.max(...males, ...females), ticks = niceTicks(0, max, 3), lim = ticks[ticks.length - 1];
  return (
    <ChartFrame title={title} description={description} legend={[{ label: 'Males', color: slotColor(p, '1') }, { label: 'Females', color: slotColor(p, '2') }]}
      table={{ columns: ['Age', 'Males', 'Females', 'Total'], rows: ages.map((a, i) => [a, males[i], females[i], males[i] + females[i]]) }}>
      <MuiBarChart skipAnimation={reduced} height={height ?? Math.max(220, ages.length * 30 + 40)} layout="horizontal" hideLegend borderRadius={3} grid={{ vertical: true }}
        yAxis={[{ scaleType: 'band', data: order.map((i) => ages[i]), width: 64, categoryGapRatio: 0.25 }]}
        xAxis={[{ min: -lim, max: lim, valueFormatter: (v: number | null) => fmt(Math.abs(v ?? 0)) }]}
        series={[
          { label: 'Males', data: order.map((i) => -males[i]), stack: 'pyramid', stackOffset: 'diverging', color: slotColor(p, '1'), valueFormatter: (v) => (v == null ? '' : fmt(Math.abs(v))) },
          { label: 'Females', data: order.map((i) => females[i]), stack: 'pyramid', stackOffset: 'diverging', color: slotColor(p, '2'), valueFormatter: (v) => (v == null ? '' : fmt(v)) },
        ]}
        margin={{ top: 8, right: 12, bottom: 4, left: 4 }}
        sx={{ ...chartSx(p), '& .MuiBarChart-element': { stroke: p.surface, strokeWidth: 1 } }}
        slotProps={{ tooltip: { sx: tooltipSx(p) } as object }} />
    </ChartFrame>
  );
}

/* ── Survivorship: share still alive over time ──────────────────────────── */
export interface SurvivorshipProps { title: string; description?: string; /** Ages or times, in order. */ x: number[]; xUnit: string; series: { label: string; data: (number | null)[]; slot?: SeriesSlot }[]; height?: number; locale?: string }

/** Survivorship curve: the share of animals still alive at each age, as steps, with the half-way line (DD-033). */
export function Survivorship({ title, description, x, xUnit, series, height = 280, locale }: SurvivorshipProps) {
  return <Lines title={title} description={description} x={x} formatX={(v) => `${v} ${xUnit}`} series={series} step unit="%" yMin={0} yMax={100} target={{ value: 50, label: 'Half still alive' }} height={height} locale={locale} />;
}
