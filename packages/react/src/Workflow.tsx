import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type AntzIconName } from './Icon';
import { cx } from './cx';

export type StepState = 'done' | 'current' | 'returned' | 'upcoming';
export interface RouteStep { name: string; state?: StepState; note?: string; count?: number | string }
export interface RouteStepsProps extends HTMLAttributes<HTMLOListElement> {
  steps: RouteStep[];
  label: string;
  /** Wizard steps: labels only; stays horizontal on phones. */
  compact?: boolean;
  vertical?: boolean;
}
/** One stage tracker for routes, approvals, sign-off, authorisation levels, pipelines and wizards (DD-022). */
export function RouteSteps({ steps, label, compact, vertical, className, ...rest }: RouteStepsProps) {
  return (
    <ol className={cx('route-steps', compact && 'route-steps--compact', vertical && 'route-steps--vertical', className)} aria-label={label} {...rest}>
      {steps.map((s, i) => (
        <li key={s.name} className={s.state && s.state !== 'upcoming' ? `is-${s.state}` : undefined} aria-current={s.state === 'current' ? 'step' : undefined}>
          <span className="route-steps__mark">{s.state === 'done' ? <Icon name="check" /> : s.state === 'returned' ? <Icon name="x" /> : i + 1}</span>
          {s.count !== undefined && <span className="route-steps__count">{s.count}</span>}
          <b>{s.name}</b>
          {s.note && <span className="route-steps__note">{s.note}</span>}
        </li>
      ))}
    </ol>
  );
}

export type ChangeKind = 'added' | 'removed' | 'stopped';
const KIND: Record<ChangeKind, [AntzIconName, string]> = { added: ['plus', 'Added'], removed: ['minus', 'Removed'], stopped: ['pause', 'Stopped'] };
export interface ChangeRow { what: string; sub?: string; was?: string; now?: string; kind?: ChangeKind }
/** What a request or edit changes: Was → Now; added, removed and stopped said in words (DD-022). */
export function ChangeDiff({ rows, label = 'What changes' }: { rows: ChangeRow[]; label?: string }) {
  return (
    <ul className="change-diff" aria-label={label}>
      {rows.map((r) => (
        <li key={r.what + (r.sub ?? '')}>
          <span className="change-diff__what">{r.what}{r.sub && <small>{r.sub}</small>}</span>
          <span className="change-diff__values">
            {r.kind ? <><span className="change-diff__kind"><Icon name={KIND[r.kind][0]} />{KIND[r.kind][1]}</span>{r.now ? <ins>{r.now}</ins> : r.was && <del>{r.was}</del>}</>
              : <><del>{r.was}</del><Icon name="arrow-right" /><ins>{r.now}</ins></>}
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface OrderLineProps extends HTMLAttributes<HTMLDivElement> {
  icon: AntzIconName;
  name: string;
  details: string;
  who: string;
  time: string;
  logistics?: string;
  onEdit?(): void;
  onDuplicate?(): void;
  onRemove?(): void;
}
/** One item of a request with several: lab, imaging, pharmacy (DD-022). */
export function OrderLine({ icon, name, details, who, time, logistics, onEdit, onDuplicate, onRemove, className, ...rest }: OrderLineProps) {
  return (
    <div className={cx('order-line', className)} {...rest}>
      <span className="tile-icon"><Icon name={icon} /></span>
      <span className="order-line__body"><b>{name}</b>{details} · {who}
        <span className="order-line__chips"><span className="status status--plain"><Icon name="clock" />{time}</span>{logistics && <span className="status status--plain">{logistics}</span>}</span>
      </span>
      <span className="order-line__actions">
        <button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Edit ${name}`} onClick={onEdit}><Icon name="pencil" /></button>
        <button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Duplicate ${name}`} onClick={onDuplicate}><Icon name="clipboard" /></button>
        <button className="icon-btn icon-btn--ghost icon-btn--sm" type="button" aria-label={`Remove ${name}`} onClick={onRemove}><Icon name="trash" /></button>
      </span>
    </div>
  );
}
/** Request lines with "This will create N requests". */
export function OrderLines({ children }: { children: ReactNode }) {
  const n = Array.isArray(children) ? children.length : 1;
  return <div className="order-lines"><p className="order-lines__note"><Icon name="info" />This will create {n} {n === 1 ? 'request' : 'requests'}.</p>{children}</div>;
}

export interface LocationLevel { rank: string; name: string }
export interface LocationPickerProps {
  chosen: LocationLevel[];
  options: { name: string; meta?: string }[];
  /** "Pick an enclosure, or stop here." */
  hint?: string;
  actionLabel?: string;
  onPick?(name: string): void;
  onClear?(rank: string): void;
  onDone?(): void;
}
/** Site › Section › Enclosure › Animal, stopping at any level (DD-022). */
export function LocationPicker({ chosen, options, hint, actionLabel = 'Map', onPick, onClear, onDone }: LocationPickerProps) {
  return (
    <div className="loc-picker">
      <label className="search"><Icon name="search" /><input type="search" placeholder="Search sites, sections, enclosures" aria-label="Search places" /></label>
      <ul className="loc-picker__chosen" aria-label="Chosen place">{chosen.map((c) => <li key={c.rank}><small>{c.rank}</small><b>{c.name}</b><button className="btn btn--text btn--sm" type="button" onClick={() => onClear?.(c.rank)}>Clear</button></li>)}</ul>
      {hint && <p className="t-small t-muted" style={{ margin: 0 }}>{hint}</p>}
      <ul className="loc-picker__options" aria-label="Options">{options.map((o) => <li key={o.name}><button type="button" onClick={() => onPick?.(o.name)}><span>{o.name}{o.meta && <small>{o.meta}</small>}</span><Icon name="chevron-right" /></button></li>)}</ul>
      <div className="loc-picker__foot"><span>{actionLabel} to <b>{chosen.map((c) => c.name).join(' › ')}</b></span><button className="btn btn--primary" type="button" onClick={onDone}>{actionLabel}</button></div>
    </div>
  );
}

/** A list grouped by day. */
export const DayDivider = ({ children }: { children: ReactNode }) => <div className="day-divider">{children}</div>;

export interface RatingProps { name: string; label: string; value?: number; onChange?(value: number): void }
/** One to five stars to enter: a radio group (DD-022). */
export function Rating({ name, label, value, onChange }: RatingProps) {
  return (
    <fieldset className="rating"><legend>{label}</legend>
      {[5, 4, 3, 2, 1].map((n) => (
        <span key={n} style={{ display: 'contents' }}>
          <input type="radio" id={`${name}-${n}`} name={name} value={n} checked={value === n} onChange={() => onChange?.(n)} />
          <label htmlFor={`${name}-${n}`} title={`${n} of 5`}><span aria-hidden="true">★</span><span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{n} of 5</span></label>
        </span>
      ))}
    </fieldset>
  );
}
/** A rating to show; always says the number, or "Not rated". */
export function RatingShow({ label, value }: { label: string; value?: number }) {
  if (!value) return <span className="rating-show">{label}: <b>Not rated</b></span>;
  return <span className="rating-show" aria-label={`${label}, ${value} of 5`}>{label} <span className="rating-show__stars" aria-hidden="true"><b>{'★'.repeat(value)}</b>{'★'.repeat(5 - value)}</span>{value}/5</span>;
}

export interface SliderProps { label: string; unit?: string; min: number; max: number; step?: number; value: number | [number, number]; onChange?(value: number | [number, number]): void }
/** A value, or a range, on a track (DD-022). */
export function Slider({ label, unit = '', min, max, step = 1, value, onChange }: SliderProps) {
  const [v, setV] = useState(value);
  const range = Array.isArray(v);
  const lo = range ? v[0] : min, hi = range ? v[1] : (v as number), span = max - min || 1;
  const set = (nv: number | [number, number]) => { setV(nv); onChange?.(nv); };
  return (
    <div className="slider" style={{ ['--lo' as string]: `${((lo - min) / span) * 100}%`, ['--hi' as string]: `${((hi - min) / span) * 100}%` }}>
      <span className="field__label">{label}</span>
      <output className="slider__value">{range ? `${lo} – ${hi}` : hi}{unit && ` ${unit}`}</output>
      <div className="slider__track">
        {range && <input type="range" min={min} max={max} step={step} value={lo} aria-label={`${label}, lowest`} onChange={(e) => set([Math.min(Number(e.target.value), hi), hi])} />}
        <input type="range" min={min} max={max} step={step} value={hi} aria-label={range ? `${label}, highest` : label} onChange={(e) => set(range ? [lo, Math.max(Number(e.target.value), lo)] : Number(e.target.value))} />
      </div>
      <div className="slider__ends"><span>{min}{unit && ` ${unit}`}</span><span>{max}{unit && ` ${unit}`}</span></div>
    </div>
  );
}
