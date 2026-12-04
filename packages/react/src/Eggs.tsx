import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from './Icon';
import { cx } from './cx';

export type EggConditionKind = 'intact' | 'thin' | 'cracked' | 'broken' | 'rotten' | 'infertile' | 'bloodring';
const COND: Record<EggConditionKind, [string, string]> = { intact: ['success', 'Intact'], thin: ['info', 'Thin shelled'], cracked: ['caution', 'Cracked'], broken: ['danger', 'Broken'], rotten: ['danger', 'Rotten'], infertile: ['plain', 'Infertile'], bloodring: ['plain', 'Blood ring'] };
/** An egg's condition on the signal tones, always in words (DD-021). */
export function EggCondition({ kind }: { kind: EggConditionKind }) { const [t, w] = COND[kind]; return <span className={`status status--${t}`}>{w}</span>; }

export type EggStageKind = 'nest' | 'transfer' | 'incubation' | 'fertile' | 'hatched' | 'todiscard' | 'discarded';
const STAGE: Record<EggStageKind, [string, string]> = { nest: ['draft', 'In nest'], transfer: ['submitted', 'Transfer requested'], incubation: ['in-progress', 'Incubation'], fertile: ['approved', 'Fertile'], hatched: ['completed', 'Hatched'], todiscard: ['awaiting-review', 'To be discarded'], discarded: ['cancelled status--ended', 'Discarded'] };
/** An egg's stage on the workflow states (DD-021). */
export function EggStage({ kind }: { kind: EggStageKind }) { const [t, w] = STAGE[kind]; return <span className={`status status--${t}`}>{w}</span>; }

const EggMark = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c-3.5 0-6 5.6-6 10.2a6 6 0 0 0 12 0C18 8.6 15.5 3 12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;

export interface EggCardProps extends Omit<HTMLAttributes<HTMLElement>, 'id' | 'onSelect'> {
  id: string;
  species?: string;
  image?: string;
  condition: EggConditionKind;
  warmth: 'Warm' | 'Cold';
  facts: ReactNode[];
  stage?: EggStageKind;
  href?: string;
  /** Picking eggs: show a check. */
  selected?: boolean;
  onSelect?(selected: boolean): void;
  /** Hatched: animal IDs, or [] to offer Create animal ID. */
  animalIds?: string[];
  onCreateId?(): void;
}
/** One egg: disc, condition and warmth in words, then its facts (DD-021). */
export function EggCard({ id, species, image, condition, warmth, facts, stage, href, selected, onSelect, animalIds, onCreateId, className, ...rest }: EggCardProps) {
  const inner = (<>
    <span className="egg-card__media">
      <span className="egg-card__disc">{image ? <img src={image} alt="" /> : <span />}<span><EggMark /></span></span>
      <EggCondition kind={condition} />
      <span className="egg-card__warmth"><Icon name={warmth === 'Warm' ? 'sun' : 'pause'} />{warmth}</span>
    </span>
    <span className="egg-card__body">
      {species && <b>{species}</b>}<span className="egg-card__id">{id}</span>
      {facts.map((f, i) => <span key={i}>{f}</span>)}
      {stage && <span><EggStage kind={stage} /></span>}
      {animalIds && <span className="egg-card__ids">{animalIds.length ? animalIds.map((a) => <a key={a} className="chip chip--pill" href="#">{a}</a>) : <button className="btn btn--outline btn--sm" type="button" onClick={onCreateId}><Icon name="plus" />Create animal ID</button>}</span>}
    </span>
    {onSelect ? <label className="check"><input type="checkbox" checked={!!selected} aria-label={`Pick ${id}`} onChange={(e) => onSelect(e.target.checked)} /></label> : <span />}
  </>);
  return href && !onSelect && !animalIds
    ? <a className={cx('egg-card', className)} href={href} {...(rest as HTMLAttributes<HTMLAnchorElement>)}>{inner}</a>
    : <div className={cx('egg-card', className)} {...(rest as HTMLAttributes<HTMLDivElement>)}>{inner}</div>;
}

export interface CountGridProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'onSubmit'> {
  rows: string[];
  columns: string[];
  values: Record<string, Record<string, number>>;
  onChange(row: string, column: string, value: number): void;
  onSubmit?(total: number): void;
}
/** How many per condition and column; the total feeds the button (DD-021). */
export function CountGrid({ rows, columns, values, onChange, onSubmit, className, ...rest }: CountGridProps) {
  const total = rows.reduce((t, r) => t + columns.reduce((s, c) => s + (values[r]?.[c] ?? 0), 0), 0);
  return (
    <>
      <div className={cx('count-grid', className)} {...rest}>
        <table>
          <thead><tr><th scope="col">Condition</th>{columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r}><th scope="row">{r}</th>{columns.map((c) => <td key={c}><input type="number" inputMode="numeric" min={0} placeholder="0" value={values[r]?.[c] || ''} aria-label={`${r}, ${c.toLowerCase()}`} onChange={(e) => onChange(r, c, Number(e.target.value) || 0)} /></td>)}</tr>)}</tbody>
          <tfoot><tr><th scope="row">Total eggs</th><td colSpan={columns.length}><output>{total}</output></td></tr></tfoot>
        </table>
      </div>
      <button className="btn btn--primary btn--block" type="button" disabled={!total} onClick={() => onSubmit?.(total)}>Add {total} {total === 1 ? 'egg' : 'eggs'}</button>
    </>
  );
}

export interface ShareSplitProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSubmit'> {
  who: string;
  parents: { id: string; detail: string; sex?: 'M' | 'F' }[];
  onSubmit?(shares: number[]): void;
}
/** Each probable parent's chance; together 100% before saving; starts evenly split (DD-021). */
export function ShareSplit({ who, parents, onSubmit, className, ...rest }: ShareSplitProps) {
  const even = Math.floor(100 / parents.length);
  const [shares, setShares] = useState(parents.map((_, i) => (i === 0 ? 100 - even * (parents.length - 1) : even)));
  const total = shares.reduce((a, b) => a + b, 0), left = 100 - total;
  return (
    <div className={cx('share-split', total !== 100 && 'is-off', className)} {...rest}>
      <p className="t-small t-muted" style={{ margin: 0 }}>The chance that each is the {who}; together 100%.</p>
      {parents.map((p, i) => (
        <label key={p.id} className="share-split__row">
          <span><b>{p.id} {p.sex && <span className="sex-tag" title="Sex">{p.sex}</span>}</b>{p.detail}</span>
          <span className="share-split__pct"><input className="input" type="number" min={0} max={100} value={shares[i]} aria-label={`Chance ${p.id} is the ${who}, per cent`} onChange={(e) => setShares(shares.map((s, j) => (j === i ? Number(e.target.value) || 0 : s)))} /><span aria-hidden="true">%</span></span>
        </label>
      ))}
      <div className="share-split__total"><output>Total {total}%{left > 0 ? `, ${left}% left` : left < 0 ? `, ${-left}% too many` : ''}</output><button className="btn btn--primary" type="button" disabled={total !== 100} onClick={() => onSubmit?.(shares)}>Save</button></div>
    </div>
  );
}

export interface ParentSlotProps extends HTMLAttributes<HTMLDivElement> {
  role: 'Mother' | 'Father';
  /** Confirmed, or the number of probable candidates. */
  probable?: number;
  animal?: { id: string; species: string; image: string };
  onMore?(): void;
}
/** Mother or Father: Confirmed, or Probable with its candidates (DD-021). */
export function ParentSlot({ role, probable, animal, onMore, className, ...rest }: ParentSlotProps) {
  return (
    <div className={cx('parent-slot', className)} {...rest}>
      <div className="parent-slot__head"><span>{role}</span>{probable ? <span className="status status--icon status--caution"><Icon name="help" />Probable ({probable})</span> : <span className="status status--icon status--approved"><Icon name="check" />Confirmed</span>}</div>
      {animal && <span className="parent-slot__animal"><img src={animal.image} alt="" /><span><b>{animal.id}</b><small>{animal.species}</small></span></span>}
      {probable && probable > 1 && <button className="btn btn--text btn--sm" type="button" style={{ alignSelf: 'flex-start' }} onClick={onMore}>+{probable - 1} more</button>}
    </div>
  );
}

export interface LineChartProps extends HTMLAttributes<HTMLElement> {
  label: string;
  actual: number[];
  ideal?: number[];
  /** Half-width of the ideal band, in the data's unit. */
  band?: number;
  scale: [number, number];
  ticks: string[];
  legend?: [string, string];
  /** Up to two more series, each named in the legend (DD-026). */
  extra?: { label: string; values: number[] }[];
}
/** An actual value against its ideal over time, the ideal range shaded (DD-021). */
export function LineChart({ label, actual, ideal, band = 0, scale, ticks, legend = ['Actual', 'Ideal'], extra = [], className, ...rest }: LineChartProps) {
  const [lo, hi] = scale; const n = Math.max(1, actual.length - 1);
  const y = (v: number) => 60 - ((v - lo) / (hi - lo || 1)) * 56 - 2;
  const pts = (vs: number[]) => vs.map((v, i) => `${((i * 100) / n).toFixed(0)},${y(v).toFixed(1)}`).join(' ');
  const bandPts = ideal && band ? [...ideal.map((v, i) => `${((i * 100) / n).toFixed(0)},${y(v + band).toFixed(1)}`), ...ideal.map((v, i) => `${((i * 100) / n).toFixed(0)},${y(v - band).toFixed(1)}`).reverse()].join(' ') : '';
  return (
    <figure className={cx('linechart', className)} style={{ margin: 0 }} {...rest}>
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" role="img" aria-label={label}>
        {bandPts && <polygon className="linechart__band" points={bandPts} />}
        {ideal && <polyline className="linechart__ideal" points={pts(ideal)} />}
        <polyline className="linechart__actual" points={pts(actual)} />
        {extra.slice(0, 2).map((e, i) => <polyline key={e.label} className={`linechart__s${i + 2}`} points={pts(e.values)} />)}
      </svg>
      <div className="linechart__axis">{ticks.map((t) => <span key={t}>{t}</span>)}</div>
      <figcaption className="linechart__legend"><span><i />{legend[0]}</span>{extra.slice(0, 2).map((e, i) => <span key={e.label}><i className={`is-s${i + 2}`} />{e.label}</span>)}{ideal && <span><i className="is-ideal" />{legend[1]}</span>}{bandPts && <span>Shaded: ideal range</span>}</figcaption>
    </figure>
  );
}

export type EggStateKind = 'fresh' | 'fertile' | 'discard' | 'hatched';
const STATE: Record<EggStateKind, [string, string]> = { fresh: ['draft', 'Fresh'], fertile: ['approved', 'Fertile'], discard: ['awaiting-review', 'Discard'], hatched: ['completed', 'Hatched'] };
/** An egg's state on workflow tokens (DD-021 amendment). */
export function EggState({ kind }: { kind: EggStateKind }) { const [t, w] = STATE[kind]; return <span className={`status status--${t}`}>{w}</span>; }

export interface ClutchCardProps extends HTMLAttributes<HTMLDetailsElement> {
  id: string;
  species: string;
  enclosure: string;
  laid: string;
  /** Count per condition, said in words. */
  counts: [string, number][];
  open?: boolean;
  children: ReactNode;
}
/** A clutch that opens to compact egg rows (DD-021 amendment). */
export function ClutchCard({ id, species, enclosure, laid, counts, open, children, className, ...rest }: ClutchCardProps) {
  const n = counts.reduce((t, [, c]) => t + c, 0);
  return (
    <details className={cx('clutch-card', className)} open={open} {...rest}>
      <summary><span className="clutch-card__head"><b>Clutch {id} · {n} eggs</b><span>{species} · {enclosure}</span><span>Laid {laid}</span><span className="clutch-card__counts">{counts.map(([w, c]) => <span key={w} className="status status--plain">{w} {c}</span>)}</span></span><Icon name="chevron-down" /></summary>
      <div className="clutch-card__body">{children}</div>
    </details>
  );
}
