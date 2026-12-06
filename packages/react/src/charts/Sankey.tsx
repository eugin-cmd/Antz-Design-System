import { ChartFrame } from './ChartFrame';
import { fmtNumber, slotColor, unitSuffix, useChartPalette, type SeriesSlot } from './palette';
import { SvgPlot, useTip } from './svg';

export interface SankeyNode { id: string; label: string; /** Give the nodes whose flows should be coloured (usually the first column) a slot. */ slot?: SeriesSlot }
export interface SankeyLink { source: string; target: string; value: number }
export interface SankeyProps { title: string; description?: string; nodes: SankeyNode[]; links: SankeyLink[]; unit?: string; height?: number; locale?: string }

/** Sankey diagram: how amounts flow from one set of things to the next, band widths by value (DD-033). */
export function Sankey({ title, description, nodes, links, unit, height = 340, locale }: SankeyProps) {
  const p = useChartPalette(); const fmt = fmtNumber(locale); const sfx = unitSuffix(unit); const tip = useTip();
  const byId = new Map(nodes.map((n) => [n.id, n]));
  // Column = longest path from a source.
  const col = new Map<string, number>(nodes.map((n) => [n.id, 0]));
  for (let pass = 0; pass < nodes.length; pass++) for (const l of links) col.set(l.target, Math.max(col.get(l.target) ?? 0, (col.get(l.source) ?? 0) + 1));
  const cols = Math.max(...col.values()) + 1;
  const inOf = (id: string) => links.filter((l) => l.target === id).reduce((a, b) => a + b.value, 0);
  const outOf = (id: string) => links.filter((l) => l.source === id).reduce((a, b) => a + b.value, 0);
  const val = (id: string) => Math.max(inOf(id), outOf(id));
  // A flow takes the colour of the node it leaves, when that node has one; otherwise Other (neutral).
  const rootSlot = (id: string, seen = new Set<string>()): SeriesSlot | undefined => {
    void seen; return byId.get(id)?.slot; // only flows leaving a coloured node are coloured; mixed flows further on stay neutral
  };
  const nodeColor = (id: string) => (byId.get(id)?.slot ? slotColor(p, byId.get(id)!.slot!) : 'var(--color-text-muted)');
  return (
    <ChartFrame title={title} description={description}
      legend={nodes.filter((n) => n.slot).map((n) => ({ label: n.label, color: slotColor(p, n.slot!) }))}
      table={{ columns: ['From', 'To', 'Amount'], rows: links.map((l) => [byId.get(l.source)?.label ?? l.source, byId.get(l.target)?.label ?? l.target, `${fmt(l.value)}${sfx}`]) }}>
      <SvgPlot height={height} label={`${title}: ${links.length} flows between ${nodes.length} groups`}>{(w) => {
        const nodeW = 12, pad = 14, labelW = Math.min(150, w * 0.22);
        const x0 = labelW, x1 = w - labelW - nodeW, colX = (c: number) => (cols === 1 ? x0 : x0 + ((x1 - x0) * c) / (cols - 1));
        const perCol = Array.from({ length: cols }, (_, c) => nodes.filter((n) => col.get(n.id) === c));
        const k = Math.min(...perCol.map((ns) => (height - pad * (ns.length - 1)) / (ns.reduce((a, n) => a + val(n.id), 0) || 1)));
        const pos = new Map<string, { x: number; y: number; h: number }>();
        perCol.forEach((ns, c) => { const used = ns.reduce((a, n) => a + val(n.id) * k, 0) + pad * (ns.length - 1); let y = (height - used) / 2; ns.forEach((n) => { const h = Math.max(2, val(n.id) * k); pos.set(n.id, { x: colX(c), y, h }); y += h + pad; }); });
        const outOff = new Map<string, number>(), inOff = new Map<string, number>();
        const ordered = [...links].sort((a, b) => (pos.get(a.source)!.y - pos.get(b.source)!.y) || (pos.get(a.target)!.y - pos.get(b.target)!.y));
        return (<>
          {ordered.map((l, i) => {
            const s = pos.get(l.source)!, t = pos.get(l.target)!, bw = l.value * k;
            const sy = s.y + (outOff.get(l.source) ?? 0), ty = t.y + (inOff.get(l.target) ?? 0);
            outOff.set(l.source, (outOff.get(l.source) ?? 0) + bw); inOff.set(l.target, (inOff.get(l.target) ?? 0) + bw);
            const ax = s.x + nodeW, bx = t.x, mx = (ax + bx) / 2, slot = rootSlot(l.source);
            const d = `M${ax},${sy} C${mx},${sy} ${mx},${ty} ${bx},${ty} L${bx},${ty + bw} C${mx},${ty + bw} ${mx},${sy + bw} ${ax},${sy + bw} Z`;
            return <path key={i} className="chart-svg__mark chart-sankey__link" d={d} fill={slotColor(p, slot ?? 'other')} data-slot={slot ?? 'other'}
              {...tip.bind({ title: `${byId.get(l.source)?.label} → ${byId.get(l.target)?.label}`, lines: [`${fmt(l.value)}${sfx}`] }, () => ({ x: mx, y: (sy + ty) / 2 }))} />;
          })}
          {nodes.map((n) => { const q = pos.get(n.id)!, last = col.get(n.id) === cols - 1; return (
            <g key={n.id} className="chart-svg__mark" {...tip.bind({ title: n.label, lines: [`${fmt(val(n.id))}${sfx}`] }, () => ({ x: q.x + nodeW / 2, y: q.y }))}>
              <rect x={q.x} y={q.y} width={nodeW} height={q.h} rx={3} style={{ fill: nodeColor(n.id) }} />
              <text x={last ? q.x + nodeW + 8 : q.x - 8} y={q.y + q.h / 2} dy="0.32em" textAnchor={last ? 'start' : 'end'} className="chart-svg__label chart-svg__halo" fill={p.text}>{n.label}</text>
              <text x={last ? q.x + nodeW + 8 : q.x - 8} y={q.y + q.h / 2 + 16} dy="0.32em" textAnchor={last ? 'start' : 'end'} className="chart-svg__tick chart-svg__halo" fill={p.textSecondary}>{fmt(val(n.id))}</text>
            </g>); })}
        </>);
      }}</SvgPlot>
      {tip.node}
    </ChartFrame>
  );
}
