import { ChartFrame } from './ChartFrame';
import { fmtNumber, slotColor, unitSuffix, useChartPalette, type SeriesSlot } from './palette';
import { linear, niceTicks, SvgPlot, useTip, XAxis } from './svg';

/* ── Lollipop: a ranking with a light touch ─────────────────────────────── */
export interface LollipopProps { title: string; description?: string; data: { label: string; value: number }[]; unit?: string; target?: { value: number; label: string }; /** Biggest first (default). */ sort?: boolean; slot?: SeriesSlot; locale?: string }

/** Lollipop chart: a ranking where bars would be heavy. One dot per item on a thin stem (DD-033). */
export function Lollipop({ title, description, data, unit, target, sort = true, slot = '1', locale }: LollipopProps) {
  const p = useChartPalette(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const rows = sort ? [...data].sort((a, b) => b.value - a.value) : data;
  const max = Math.max(...rows.map((r) => r.value), target?.value ?? 0);
  const ticks = niceTicks(0, max, 5), top = 8, rowH = 32, labelW = 136, h = top + rows.length * rowH + 28;
  const color = slotColor(p, slot);
  return (
    <ChartFrame title={title} description={description} table={{ columns: ['Item', 'Value'], rows: rows.map((r) => [r.label, `${fmt(r.value)}${sfx}`]) }}>
      <SvgPlot height={h} label={`${title}: ${rows.map((r) => `${r.label} ${fmt(r.value)}${sfx}`).join(', ')}`}>{(w) => {
        const x = linear(0, ticks[ticks.length - 1], labelW, w - 40);
        return (<>
          <XAxis ticks={ticks} x={x} y0={top} y1={h - 28} p={p} fmt={fmt} />
          {rows.map((r, i) => { const cy = top + i * rowH + rowH / 2; return (
            <g key={r.label} className="chart-svg__mark" {...tip.bind({ title: r.label, lines: [`${fmt(r.value)}${sfx}`] }, () => ({ x: x(r.value), y: cy - 12 }))}>
              <text x={labelW - 10} y={cy} dy="0.32em" textAnchor="end" className="chart-svg__label" fill={p.text}>{r.label}</text>
              <line x1={x(0)} x2={x(r.value)} y1={cy} y2={cy} stroke={color} strokeWidth={2} />
              <circle cx={x(r.value)} cy={cy} r={6} fill={color} stroke={p.surface} strokeWidth={2} />
              <text x={x(r.value) + 12} y={cy} dy="0.32em" className="chart-svg__value" fill={p.text}>{fmt(r.value)}</text>
            </g>); })}
          {target && <g aria-hidden="true"><line x1={x(target.value)} x2={x(target.value)} y1={top} y2={h - 28} stroke={p.textSecondary} strokeWidth={2} strokeDasharray="6 4" /><text x={x(target.value) + 4} y={top + 10} className="chart-svg__value" fill={p.text}>{target.label}</text></g>}
        </>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Bullet: actual against target, inside qualitative ranges ──────────── */
export interface BulletItem { label: string; value: number; target: number; /** Upper bounds of the poor and fair ranges, then the scale end. */ ranges: [number, number, number]; unit?: string }
export interface BulletProps { title: string; description?: string; items: BulletItem[]; /** Words for the three ranges, low to high. */ rangeLabels?: [string, string, string]; locale?: string }

/** Bullet chart: one measure against its target, with poor, fair and good ranges in quiet greys (DD-033). */
export function Bullet({ title, description, items, rangeLabels = ['Poor', 'Fair', 'Good'], locale }: BulletProps) {
  const p = useChartPalette(); const fmt = fmtNumber(locale); const tip = useTip();
  const top = 4, rowH = 48, labelW = 152, h = top + items.length * rowH + 4;
  const greys = ['var(--color-border-strong)', 'var(--color-border)', 'var(--color-surface-sunken)']; // poor, fair, good: darker is worse
  return (
    <ChartFrame title={title} description={description}
      legend={[{ label: 'Actual', color: slotColor(p, '1') }, { label: 'Target', color: p.text, kind: 'line' }, ...rangeLabels.map((l, i) => ({ label: l, color: greys[i] }))]}
      table={{ columns: ['Measure', 'Actual', 'Target', `${rangeLabels[0]} up to`, `${rangeLabels[1]} up to`, 'Scale end'], rows: items.map((it) => [it.label, `${fmt(it.value)}${unitSuffix(it.unit)}`, `${fmt(it.target)}${unitSuffix(it.unit)}`, fmt(it.ranges[0]), fmt(it.ranges[1]), fmt(it.ranges[2])]) }}>
      <SvgPlot height={h} label={`${title}: ${items.map((it) => `${it.label} ${fmt(it.value)} against a target of ${fmt(it.target)}`).join('; ')}`}>{(w) => (<>
        {items.map((it, i) => {
          const y = top + i * rowH, x = linear(0, it.ranges[2], labelW, w - 56), sfx = unitSuffix(it.unit);
          const bands = [0, it.ranges[0], it.ranges[1], it.ranges[2]];
          return (
            <g key={it.label} className="chart-svg__mark" {...tip.bind({ title: it.label, lines: [`Actual ${fmt(it.value)}${sfx}`, `Target ${fmt(it.target)}${sfx}`] }, () => ({ x: x(it.value), y: y + 4 }))}>
              <text x={labelW - 12} y={y + 18} textAnchor="end" className="chart-svg__label" fill={p.text}>{it.label}</text>
              {it.unit && <text x={labelW - 12} y={y + 34} textAnchor="end" className="chart-svg__tick" fill={p.textSecondary}>{it.unit}</text>}
              {bands.slice(0, 3).map((b, j) => <rect key={j} x={x(b)} y={y + 6} width={Math.max(0, x(bands[j + 1]) - x(b))} height={28} style={{ fill: greys[j] }} rx={j === 0 ? 4 : 0} />)}
              <rect x={x(0)} y={y + 15} width={Math.max(2, x(it.value) - x(0))} height={10} rx={3} fill={slotColor(p, '1')} />
              <line x1={x(it.target)} x2={x(it.target)} y1={y + 4} y2={y + 36} stroke={p.text} strokeWidth={3} />
              <text x={w - 50} y={y + 25} className="chart-svg__value" fill={p.text}>{fmt(it.value)}</text>
            </g>);
        })}
      </>)}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}
