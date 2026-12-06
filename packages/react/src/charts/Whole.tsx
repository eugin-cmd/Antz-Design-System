import { ChartFrame } from './ChartFrame';
import { fmtNumber, inkOn, MAX_SERIES, slotColor, unitSuffix, useChartPalette } from './palette';
import { SvgPlot, useTip } from './svg';

interface Part { label: string; value: number }
const foldOther = (parts: Part[]) => {
  const sorted = [...parts].sort((a, b) => b.value - a.value);
  const named = sorted.slice(0, MAX_SERIES), rest = sorted.slice(MAX_SERIES);
  return rest.length ? [...named, { label: 'Other', value: rest.reduce((a, b) => a + b.value, 0), other: true }] : named;
};

/* ── Treemap: parts of a whole as nested rectangles ─────────────────────── */
type Rect = { x: number; y: number; w: number; h: number };
function squarify(values: number[], r: Rect): Rect[] {
  const out: Rect[] = new Array(values.length);
  const total = values.reduce((a, b) => a + b, 0) || 1;
  const areas = values.map((v) => (v / total) * r.w * r.h);
  let i = 0, box = { ...r };
  const worst = (row: number[], side: number) => { const s = row.reduce((a, b) => a + b, 0); return Math.max(...row.map((a) => Math.max((side * side * a) / (s * s), (s * s) / (side * side * a)))); };
  while (i < areas.length) {
    const side = Math.min(box.w, box.h), row = [areas[i]]; let j = i + 1;
    while (j < areas.length && worst([...row, areas[j]], side) <= worst(row, side)) { row.push(areas[j]); j++; }
    const s = row.reduce((a, b) => a + b, 0);
    if (box.w >= box.h) { const cw = s / box.h; let y = box.y; row.forEach((a, k) => { const hh = a / cw; out[i + k] = { x: box.x, y, w: cw, h: hh }; y += hh; }); box = { x: box.x + cw, y: box.y, w: box.w - cw, h: box.h }; }
    else { const ch = s / box.w; let x = box.x; row.forEach((a, k) => { const ww = a / ch; out[i + k] = { x, y: box.y, w: ww, h: ch }; x += ww; }); box = { x: box.x, y: box.y + ch, w: box.w, h: box.h - ch }; }
    i = j;
  }
  return out;
}

export interface TreemapProps { title: string; description?: string; data: Part[]; unit?: string; height?: number; locale?: string }

/** Treemap: shares of a whole as rectangles sized by value, biggest first; seven named parts, then Other (DD-033). */
export function Treemap({ title, description, data, unit, height = 300, locale }: TreemapProps) {
  const p = useChartPalette(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const parts = foldOther(data), total = parts.reduce((a, b) => a + b.value, 0);
  const pct = (v: number) => `${Math.round((v / (total || 1)) * 100)}%`;
  const color = (i: number) => slotColor(p, (parts[i] as { other?: boolean }).other ? 'other' : i);
  return (
    <ChartFrame title={title} description={description} legend={parts.map((d, i) => ({ label: `${d.label} · ${pct(d.value)}`, color: color(i) }))}
      table={{ columns: ['Part', 'Value', 'Share'], rows: [...parts.map((d) => [d.label, `${fmt(d.value)}${sfx}`, pct(d.value)]), ['Total', `${fmt(total)}${sfx}`, '100%']] }}>
      <SvgPlot height={height} label={`${title}: ${parts.map((d) => `${d.label} ${pct(d.value)}`).join(', ')}`}>{(w) => {
        const rects = squarify(parts.map((d) => d.value), { x: 0, y: 0, w, h: height });
        return (<>{rects.map((r, i) => { const d = parts[i], fits = r.w > 72 && r.h > 40; return (
          <g key={d.label} className="chart-svg__mark" {...tip.bind({ title: d.label, lines: [`${fmt(d.value)}${sfx}`, `${pct(d.value)} of the total`] }, () => ({ x: r.x + r.w / 2, y: r.y + 8 }))}>
            <rect x={r.x + 1} y={r.y + 1} width={Math.max(0, r.w - 2)} height={Math.max(0, r.h - 2)} rx={4} fill={color(i)} />
            {fits && <text x={r.x + 10} y={r.y + 22} className="chart-svg__label" fill={inkOn(color(i))}>{d.label}</text>}
            {fits && <text x={r.x + 10} y={r.y + 40} className="chart-svg__value" fill={inkOn(color(i))}>{pct(d.value)}</text>}
          </g>); })}</>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}

/* ── Waffle: a whole as a hundred squares ───────────────────────────────── */
export interface WaffleProps { title: string; description?: string; data: Part[]; unit?: string; locale?: string }

/** Waffle chart: a hundred squares, one per percent; easier to count than a donut for a few parts (DD-033). */
export function Waffle({ title, description, data, unit, locale }: WaffleProps) {
  const p = useChartPalette(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const parts = foldOther(data), total = parts.reduce((a, b) => a + b.value, 0) || 1;
  // Largest remainder, so the squares add up to exactly 100.
  const raw = parts.map((d) => (d.value / total) * 100), cells = raw.map(Math.floor);
  raw.map((v, i) => [v - Math.floor(v), i] as const).sort((a, b) => b[0] - a[0]).slice(0, 100 - cells.reduce((a, b) => a + b, 0)).forEach(([, i]) => { cells[i]++; });
  const owner: number[] = cells.flatMap((n, i) => Array(n).fill(i));
  const color = (i: number) => slotColor(p, (parts[i] as { other?: boolean }).other ? 'other' : i);
  return (
    <ChartFrame title={title} description={description} legend={parts.map((d, i) => ({ label: `${d.label} · ${cells[i]}%`, color: color(i) }))}
      table={{ columns: ['Part', 'Value', 'Squares (of 100)'], rows: parts.map((d, i) => [d.label, `${fmt(d.value)}${sfx}`, cells[i]]) }}>
      <SvgPlot height={240} label={`${title}: ${parts.map((d, i) => `${d.label} ${cells[i]} in 100`).join(', ')}`}>{(w) => {
        const size = Math.min(22, Math.floor((Math.min(w, 300) - 18) / 10)), pitch = size + 2;
        return (<>{owner.map((o, k) => { const col = k % 10, row = Math.floor(k / 10); return (
          <rect key={k} className="chart-svg__mark" x={col * pitch} y={row * pitch} width={size} height={size} rx={3} fill={color(o)}
            {...tip.bind({ title: parts[o].label, lines: [`${cells[o]} in 100`, `${fmt(parts[o].value)}${sfx}`] }, () => ({ x: col * pitch + size / 2, y: row * pitch }))} />); })}</>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}
