import type { ReactNode } from 'react';
import { Icon } from './Icon';


export interface FeedItem { item: string; prep: string; days: string; amount: number; unit?: string }
export interface FeedBandProps {
  time: string;
  items: FeedItem[];
  units?: string[];
  onAmount?(index: number, amount: number): void;
  onUnit?(index: number, unit: string): void;
  onRemove?(index: number): void;
  onAdd?(kind: 'Item' | 'Mix' | 'Recipe'): void;
  onTime?(): void;
}
/** One feeding time and its items, to edit (DD-024). */
export function FeedBand({ time, items, units = ['g', 'kg', 'pcs'], onAmount, onUnit, onRemove, onAdd, onTime }: FeedBandProps) {
  return (
    <section className="feed-band">
      <div className="feed-band__head">
        <button className="feed-band__time" type="button" aria-label={`Feeding time ${time}, change`} onClick={onTime}><Icon name="clock" />{time}<Icon name="chevron-down" /></button>
        <span className="feed-band__add">
          {(['Item', 'Mix', 'Recipe'] as const).map((k) => <button key={k} className="btn btn--text btn--sm" type="button" onClick={() => onAdd?.(k)}><Icon name="plus" />{k}</button>)}
          <button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`More for ${time}`}><Icon name="more-v" /></button>
        </span>
      </div>
      <div className="feed-band__rows">
        <table>
          <thead><tr><th scope="col">Item</th><th scope="col">Preparation</th><th scope="col">Days</th><th scope="col">Daily amount</th><th scope="col"><span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Remove</span></th></tr></thead>
          <tbody>{items.map((it, i) => (
            <tr key={it.item + i}>
              <td>{it.item}</td><td>{it.prep}</td><td>{it.days}</td>
              <td className="feed-band__amount"><div className="measure"><input className="input" type="number" inputMode="decimal" value={it.amount} aria-label={`${it.item}, daily amount`} onChange={(e) => onAmount?.(i, Number(e.target.value))} /><div className="select-wrap"><select className="select" aria-label={`${it.item}, daily amount, unit`} value={it.unit ?? units[0]} onChange={(e) => onUnit?.(i, e.target.value)}>{units.map((u) => <option key={u}>{u}</option>)}</select></div></div></td>
              <td><button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Remove ${it.item}`} onClick={() => onRemove?.(i)}><Icon name="trash" /></button></td>
            </tr>
          ))}</tbody>
        </table>
      </div>
    </section>
  );
}

export interface RationTableProps {
  label: string;
  /** "Daily amount by weight" */
  bandHeading: string;
  bands: string[];
  times: { time: string; rows: { item: string; prep?: string; note?: string; days: string; amounts: string[] }[] }[];
}
/** What an animal gets: feeding times as bands, a column per age, weight or sex band (DD-024). */
export function RationTable({ label, bandHeading, bands, times }: RationTableProps) {
  const span = bands.length + 2;
  return (
    <div className="ration" role="region" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr><th scope="col" rowSpan={2}>Item</th><th scope="col" rowSpan={2}>Days</th><th scope="colgroup" colSpan={bands.length}>{bandHeading}</th></tr>
          <tr>{bands.map((b) => <th key={b} scope="col">{b}</th>)}</tr>
        </thead>
        <tbody>{times.map((t) => [
          <tr key={t.time} className="ration__band"><th scope="rowgroup" colSpan={span}><Icon name="clock" />{t.time}</th></tr>,
          ...t.rows.map((r) => <tr key={t.time + r.item}><th scope="row"><b>{r.item}</b>{r.prep && <small>{r.prep}</small>}{r.note && <span className="ration__note"><Icon name="info" />{r.note}</span>}</th><td>{r.days}</td>{r.amounts.map((a, i) => <td key={i}>{a}</td>)}</tr>),
        ])}</tbody>
      </table>
    </div>
  );
}

export interface NutritionProps { energy: string; asFed: string; groups: { title: string; rows: [string, string][] }[] }
/** Energy per animal per day, then grouped figures (DD-024). */
export function Nutrition({ energy, asFed, groups }: NutritionProps) {
  return (
    <div className="nutrition">
      <div className="nutrition__energy"><b>{energy}</b><span>per animal per day · {asFed} of food as fed</span></div>
      <div className="nutrition__groups">{groups.map((g) => <section key={g.title}><h4>{g.title}</h4><dl className="kv">{g.rows.map(([a, b]) => [<dt key={a + 't'}>{a}</dt>, <dd key={a + 'd'}>{b}</dd>])}</dl></section>)}</div>
    </div>
  );
}

export interface ScopeLevel { rank: string; name: string; diet: string; count: ReactNode }
/** Which diet applies at each level, species-wide to one animal (DD-024). */
export function ScopeLadder({ levels, selected, onSelect }: { levels: ScopeLevel[]; selected?: number; onSelect?(i: number): void }) {
  return (
    <ul className="scope-ladder" aria-label="Where diets apply">
      {levels.map((l, i) => <li key={l.rank}><button type="button" aria-pressed={selected === i} style={{ ['--level' as string]: i }} onClick={() => onSelect?.(i)}><small>{l.rank}</small><span>{l.name}<small>{l.diet}</small></span><span className="status status--plain">{l.count}</span></button></li>)}
    </ul>
  );
}
