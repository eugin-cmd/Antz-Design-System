import { RadarChart } from '@mui/x-charts/RadarChart';
import { ChartFrame } from './ChartFrame';
import { fmtNumber, inkOn, slotColor, unitSuffix, useChartPalette, useReducedMotion, type SeriesSlot } from './palette';
import { chartSx, tooltipSx } from './style';
import { linear, SvgPlot, useTip } from './svg';

const DAY = 86400000;
const toT = (s: string) => new Date(`${s}T00:00:00Z`).getTime();

/* ── Timeline and Gantt: spans and milestones over dates ────────────────── */
export interface TimelineItem { start: string; /** Leave out for a milestone (one day, a diamond). */ end?: string; label?: string; category: string }
export interface TimelineProps { title: string; description?: string; categories: { key: string; label: string; slot?: SeriesSlot }[]; rows: { label: string; items: TimelineItem[] }[]; /** ISO date; draws the today line. */ today?: string; locale?: string }

/** Timeline and Gantt: who or what is in which period, with milestones and a today line (DD-033). */
export function Timeline({ title, description, categories, rows, today, locale = 'en-IN' }: TimelineProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const tip = useTip();
  const cat = new Map(categories.map((c, i) => [c.key, { ...c, color: slotColor(p, c.slot ?? i) }]));
  const all = rows.flatMap((r) => r.items.flatMap((it) => [toT(it.start), toT(it.end ?? it.start)]));
  const t0 = Math.min(...all), t1 = Math.max(...all) + DAY;
  const day = (t: number) => new Date(t).toLocaleDateString(locale, { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const rowH = 36, top = 44, h = top + rows.length * rowH + 8, labelW = 140;
  const months: number[] = []; { const d = new Date(t0); d.setUTCDate(1); for (let m = d.getTime(); m <= t1; ) { months.push(Math.max(m, t0)); const n = new Date(m); n.setUTCMonth(n.getUTCMonth() + 1); m = n.getTime(); } }
  return (
    <ChartFrame title={title} description={description} legend={categories.map((c) => ({ label: c.label, color: cat.get(c.key)!.color }))}
      table={{ columns: ['Row', 'What', 'From', 'To'], rows: rows.flatMap((r) => r.items.map((it) => [r.label, it.label ?? cat.get(it.category)?.label ?? '', day(toT(it.start)), it.end ? day(toT(it.end)) : 'Milestone'])) }}>
      <SvgPlot height={h} label={`${title}: ${rows.length} rows from ${day(t0)} to ${day(t1 - DAY)}`}>{(w) => {
        const x = linear(t0, t1, labelW, w - 8);
        return (<>
          {months.map((m, i) => { const every = Math.max(1, Math.ceil(36 / Math.max(1, x(months[1] ?? t1) - x(months[0])))); return <g key={m} aria-hidden="true"><line x1={x(m)} x2={x(m)} y1={top - 6} y2={h - 8} stroke={p.grid} />{i % every === 0 && <text x={x(m) + 4} y={12} className="chart-svg__tick" fill={p.textSecondary}>{new Date(m).toLocaleDateString(locale, { month: 'short', timeZone: 'UTC' })}</text>}</g>; })}
          {rows.map((r, i) => { const y = top + i * rowH; return (
            <g key={r.label}>
              <text x={labelW - 12} y={y + rowH / 2} dy="0.32em" textAnchor="end" className="chart-svg__label" fill={p.text}>{r.label}</text>
              {r.items.map((it, j) => { const c = cat.get(it.category)!, a = x(toT(it.start)), b = x(toT(it.end ?? it.start) + DAY), cy = y + rowH / 2;
                const lines = [c.label, it.end ? `${day(toT(it.start))} to ${day(toT(it.end))}` : day(toT(it.start))];
                return it.end ? (
                  <g key={j} className="chart-svg__mark" {...tip.bind({ title: it.label ?? c.label, lines }, () => ({ x: (a + b) / 2, y: cy - 10 }))}>
                    <rect x={a} y={cy - 10} width={Math.max(4, b - a)} height={20} rx={5} fill={c.color} />
                    {it.label && b - a > it.label.length * 7 + 12 && <text x={a + 8} y={cy} dy="0.32em" className="chart-svg__value" fill={inkOn(c.color)}>{it.label}</text>}
                  </g>
                ) : (
                  <path key={j} className="chart-svg__mark" d={`M${a},${cy - 9} l9,9 l-9,9 l-9,-9 Z`} fill={c.color} stroke={p.surface} strokeWidth={2} {...tip.bind({ title: it.label ?? c.label, lines }, () => ({ x: a, y: cy - 10 }))} />
                ); })}
            </g>); })}
          {today && <g aria-hidden="true"><line x1={x(toT(today))} x2={x(toT(today))} y1={top - 6} y2={h - 8} stroke={p.text} strokeWidth={2} /><text x={x(toT(today))} y={top - 14} textAnchor="middle" className="chart-svg__value" fill={p.text}>Today</text></g>}
        </>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Punch card: a value for each weekday and hour ──────────────────────── */
export interface PunchCardProps { title: string; description?: string; rows: string[]; columns: string[]; /** values[row][column] */ values: number[][]; unit?: string; slot?: SeriesSlot; locale?: string }

/** Punch card: when things happen, one dot per row and column, dot area by value (DD-033). */
export function PunchCard({ title, description, rows, columns, values, unit, slot = '1', locale }: PunchCardProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const max = Math.max(1, ...values.flat()), L = 44, T = 4, B = 24, h = T + rows.length * 30 + B;
  return (
    <ChartFrame title={title} description={description} table={{ columns: ['', ...columns], rows: rows.map((r, i) => [r, ...values[i].map((v) => fmt(v))]) }}>
      <SvgPlot height={h} label={`${title}: busiest ${(() => { let bi = 0, bj = 0; values.forEach((row, i) => row.forEach((v, j) => { if (v > values[bi][bj]) { bi = i; bj = j; } })); return `${rows[bi]} ${columns[bj]}`; })()}`}>{(w) => {
        const cw = (w - L) / columns.length, rr = Math.min(cw, 30) / 2 - 2;
        return (<>
          {rows.map((r, i) => <text key={r} x={0} y={T + i * 30 + 15} dy="0.32em" className="chart-svg__tick" fill={p.textSecondary}>{r}</text>)}
          {columns.map((c, j) => (j % Math.ceil(columns.length / 12) === 0) && <text key={c} x={L + j * cw + cw / 2} y={h - 6} textAnchor="middle" className="chart-svg__tick" fill={p.textSecondary}>{c}</text>)}
          {rows.map((r, i) => columns.map((c, j) => { const v = values[i][j], cx = L + j * cw + cw / 2, cy = T + i * 30 + 15; return (
            <g key={`${i}-${j}`} className="chart-svg__mark" {...tip.bind({ title: `${r} ${c}`, lines: [`${fmt(v)}${sfx}`] }, () => ({ x: cx, y: cy - rr }))}>
              <circle cx={cx} cy={cy} r={rr} fill="transparent" />
              {v > 0 && <circle cx={cx} cy={cy} r={Math.max(1.5, Math.sqrt(v / max) * rr)} fill={slotColor(p, slot)} />}
            </g>); }))}
        </>);
      }}</SvgPlot>
      <p className="chart__note">Dot area shows the amount; the biggest dot is {fmt(max)}{sfx}.</p>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Radar: several measures on one shape ───────────────────────────────── */
export interface RadarProps { title: string; description?: string; /** The measures around the shape, all on the same scale. */ metrics: string[]; max: number; series: { label: string; data: number[]; slot?: SeriesSlot }[]; unit?: string; height?: number; locale?: string }

/** Radar chart: one profile across several measures on a shared scale, e.g. the five welfare domains. Three profiles at most (DD-033). */
export function Radar({ title, description, metrics, max, series, unit, height = 320, locale }: RadarProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit);
  const ss = series.slice(0, 3);
  return (
    <ChartFrame title={title} description={description} legend={ss.map((s, i) => ({ label: s.label, color: slotColor(p, s.slot ?? i) }))}
      table={{ columns: ['Measure', ...ss.map((s) => s.label)], rows: metrics.map((m, i) => [m, ...ss.map((s) => `${fmt(s.data[i])}${sfx}`)]) }}>
      <RadarChart skipAnimation={reduced} height={height} hideLegend radar={{ max, metrics }} margin={{ top: 24, bottom: 24, left: 40, right: 40 }}
        series={ss.map((s, i) => ({ label: s.label, data: s.data, color: slotColor(p, s.slot ?? i), fillArea: true, valueFormatter: (v: number | null) => (v == null ? '' : `${fmt(v)}${sfx}`) }))}
        sx={{ ...chartSx(p), '& .MuiRadarChart-gridStripe': { fill: 'none' }, '& .MuiRadarChart-gridRadial, & .MuiRadarChart-gridDivider': { stroke: p.axis, strokeOpacity: 0.6 }, '& .MuiRadarChart-seriesArea': { fillOpacity: 0.14, strokeWidth: 2 }, '& .MuiRadarChart-seriesMark': { stroke: p.surface, strokeWidth: 2 }, '& text': { fill: p.textSecondary, fontSize: 'var(--text-xs)', fontFamily: 'var(--font-body)' } }}
        slotProps={{ tooltip: { sx: tooltipSx(p) } as object }} />
    </ChartFrame>
  );
}

/* ── Small multiples: one small chart per item, all on one scale ────────── */
export interface SmallMultiplesProps { title: string; description?: string; /** Shared points along x. */ x: string[]; panels: { label: string; data: (number | null)[] }[]; unit?: string; slot?: SeriesSlot; locale?: string }

/** Small multiples: the same small line for many animals or sites, on one shared scale, so the shapes compare fairly (DD-033). */
export function SmallMultiples({ title, description, x, panels, unit, slot = '1', locale }: SmallMultiplesProps) {
  const p = useChartPalette(); const reduced = useReducedMotion(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit);
  const vals = panels.flatMap((q) => q.data.filter((v): v is number => v != null));
  const lo = Math.min(...vals), hi = Math.max(...vals), c = slotColor(p, slot);
  return (
    <ChartFrame title={title} description={description} table={{ columns: ['', ...x], rows: panels.map((q) => [q.label, ...q.data.map((v) => (v == null ? '' : `${fmt(v)}${sfx}`))]) }}>
      <div className="chart-multiples">
        {panels.map((q) => {
          const last = [...q.data].reverse().find((v) => v != null) ?? null;
          return (
            <figure key={q.label} className="chart-multiples__panel">
              <figcaption><b>{q.label}</b><span>{last == null ? '' : `${fmt(last)}${sfx}`}</span></figcaption>
              <SvgPlot height={84} label={`${q.label}: from ${fmt(q.data.find((v) => v != null) ?? null)} to ${fmt(last)}${sfx}`}>{(w) => {
                const X = linear(0, x.length - 1, 4, w - 4), Y = linear(lo, hi, 72, 6);
                const pts = q.data.map((v, i) => (v == null ? null : `${X(i)},${Y(v)}`)).filter(Boolean).join(' ');
                return (<>
                  <line x1={0} x2={w} y1={72} y2={72} stroke={p.axis} />
                  <polyline points={`${X(0)},72 ${pts} ${X(x.length - 1)},72`} fill={c} fillOpacity={0.12} stroke="none" />
                  <polyline points={pts} fill="none" stroke={c} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
                  <text x={0} y={84} className="chart-svg__tick" fill={p.textSecondary}>{x[0]}</text>
                  <text x={w} y={84} textAnchor="end" className="chart-svg__tick" fill={p.textSecondary}>{x[x.length - 1]}</text>
                </>);
              }}</SvgPlot>
            </figure>);
        })}
      </div>
      <p className="chart__note">Every panel uses the same scale, {fmt(lo)} to {fmt(hi)}{sfx}.</p>
    </ChartFrame>
  );
}
